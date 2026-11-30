import { Asset } from '../components/Asset';
import { Steps } from '../components/Brand';
import { Bi, Build, Eyebrow, pad, Rows, rise } from '../components/Bits';
import { PhoneFrame } from '../components/PhoneFrame';
import { PlayButton } from '../components/PlayButton';
import { Rich } from '../components/Rich';
import { keepHyphens } from '../lib/typo';
import type {
  ApproachSlide,
  CloseSlide,
  FlowSlide,
  FlowStep,
  IterationsSlide,
  MetricsSlide,
  Screen,
  ScreensSlide,
} from '../types';
import type { LayoutProps } from './shared';

export function Approach({ slide, mode }: LayoutProps<ApproachSlide>) {
  // one sentence per line
  const lines = slide.headline.split(/(?<=[.!?]\*?)\s+/);
  return (
    <div className="approach">
      <div className="approach__text">
        {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
        <h1 className="headline rise" style={rise(0)}>
          {lines.map((line) => (
            <span className="line" key={line}>
              <Rich text={line} />
            </span>
          ))}
        </h1>
        <ul className="pills rise" style={rise(1)}>
          {slide.chips.map((c) => (
            <li className="pill pill--outline" key={c}>
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div className="approach__guides">
        {slide.guides.map((g, i) => (
          <figure className={`guide guide--${g.color} rise`} style={rise(2 + i)} key={g.name}>
            <div className="tile guide__tile" style={{ background: `var(--${g.color})` }}>
              <Asset src={g.image} alt={`${g.name}, illustrated guide`} className="guide__art" />
            </div>
            <figcaption className="guide__caption">
              <PlayButton
                src={g.audio}
                label={`${g.name} saying hello`}
                disabled={mode === 'static'}
                className={`play--${g.color}`}
              />
              <span className="guide__label">
                <span className="guide__name">{g.name}</span>
                <span className="label">{g.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function Node({ step, className = '' }: { step: FlowStep; className?: string }) {
  return (
    <div className={`node ${className}`}>
      {step.hi ? (
        <Bi text={step.hi} className="node__bi" />
      ) : (
        <span className="node__title">{keepHyphens(step.title)}</span>
      )}
      {step.sub && <span className="node__sub">{step.sub}</span>}
    </div>
  );
}

export function Flow({ slide, step }: LayoutProps<FlowSlide>) {
  const linked = step >= 1;
  const { employer, seeker, links } = slide;
  const leadColumn = links.find((l) => l.key)?.column;
  return (
    <div className="flow" data-linked={linked}>
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline rise" style={rise(0)}>
        <Rich text={slide.headline} />
      </h1>
      <div className="lanes">
        <section className="lane rise" style={rise(1)}>
          <h2 className="label">{employer.label}</h2>
          <ol className="lane__steps">
            {employer.steps.map((s, i) => {
              const next = employer.steps[i + 1];
              return (
                <li
                  key={s.title}
                  style={{ gridColumn: s.column }}
                  data-arrow={Boolean(next && next.column === s.column + 1)}
                >
                  <Node step={s} className={s.column === leadColumn ? 'node--lead' : ''} />
                </li>
              );
            })}
          </ol>
        </section>

        <div className="lanes__link" aria-hidden>
          {links.map((l) => (
            <Build
              step={step}
              at={l.key ? 1 : 0}
              className={`link link--${l.direction}${l.key ? ' link--key' : ''}`}
              style={{ gridColumn: l.column }}
              key={l.column}
            >
              <svg viewBox="0 0 40 120" preserveAspectRatio="none">
                {l.direction === 'up' ? (
                  <>
                    <path className="link__line" d="M20 116V14" />
                    <path className="link__head" d="M8 26L20 12l12 14" />
                  </>
                ) : (
                  <>
                    <path className="link__line" d="M20 4V106" />
                    <path className="link__head" d="M8 94l12 14 12-14" />
                  </>
                )}
              </svg>
            </Build>
          ))}
        </div>

        <section className="lane rise" style={rise(2)}>
          <h2 className="label">{seeker.label}</h2>
          <ol className="lane__steps">
            {seeker.steps.map((s, i) => (
              <li key={s.title} data-arrow={i < seeker.steps.length - 1}>
                <Node step={s} className={s.accent ? 'node--haan' : ''} />
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}

function AvatarGrid({ avatars }: { avatars: NonNullable<Screen['avatarGrid']> }) {
  return (
    <div className="avatars">
      {avatars.map((a) => (
        <div className="avatars__item" data-selected={Boolean(a.selected)} key={a.name}>
          <Asset src={a.image} alt={a.name} shape="circle" className="avatars__face" />
          <span className="avatars__name">{a.name}</span>
        </div>
      ))}
    </div>
  );
}

export function Screens({ slide, step }: LayoutProps<ScreensSlide>) {
  const many = slide.screens.length > 4;
  const focus = step >= 1;
  const highlight = slide.highlight ?? [];
  return (
    <div className={`screens ${many ? 'screens--grid' : 'screens--row'}`} data-focus={focus}>
      <div className="screens__head">
        {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
        <h1 className="headline rise" style={rise(0)}>
          <Rich text={slide.headline} />
        </h1>
      </div>
      <ol className="screens__frames">
        {slide.screens.map((s, i) => (
          <li
            className="frame rise"
            style={rise(1 + (many ? i * 0.4 : i))}
            data-highlight={highlight.includes(i + 1)}
            key={s.file}
          >
            <div className="frame__lift">
              <PhoneFrame width={many ? 158 : 300}>
                {s.avatarGrid ? (
                  <AvatarGrid avatars={s.avatarGrid} />
                ) : (
                  <Asset src={s.file} alt={s.caption} fit="cover" shape="screen" />
                )}
              </PhoneFrame>
            </div>
            <p className="frame__caption">
              <span className="num">{pad(i + 1)}</span>
              {s.caption}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** What changed after building it: each change as a before → after pair of phones. */
export function Iterations({ slide }: LayoutProps<IterationsSlide>) {
  return (
    <div className="iterations">
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline rise" style={rise(0)}>
        <Rich text={slide.headline} />
      </h1>
      <ol className="iterations__items">
        {slide.items.map((it, i) => (
          <li className="iteration rise" style={rise(1 + i * 0.6)} key={it.num}>
            <p className="iteration__title">
              <span className="num">{it.num}</span>
              {it.title}
            </p>
            <div className="iteration__pair">
              <figure className="iteration__shot">
                <PhoneFrame width={180}>
                  <Asset src={it.before} alt={`${it.title}: before`} fit="cover" shape="screen" />
                </PhoneFrame>
                <figcaption className="label">Before</figcaption>
              </figure>
              <span className="iteration__arrow" aria-hidden>
                →
              </span>
              <figure className="iteration__shot">
                <PhoneFrame width={180}>
                  <Asset src={it.after} alt={`${it.title}: after`} fit="cover" shape="screen" />
                </PhoneFrame>
                <figcaption className="label iteration__after">After</figcaption>
              </figure>
            </div>
            <p className="iteration__why">
              <Rich text={it.why} />
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Metrics({ slide }: LayoutProps<MetricsSlide>) {
  return (
    <div className="metrics">
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline rise" style={rise(0)}>
        <Rich text={slide.headline} />
      </h1>
      <div className="metrics__cols">
        {slide.columns.map((c, i) => (
          <section
            className={`metric ${c.tone === 'guard' ? 'metric--guard' : ''} rise`}
            style={rise(1 + i)}
            key={c.label}
          >
            <h2 className="label">{c.label}</h2>
            <ul className="list">
              {c.items.map((t) => (
                <li key={t}>
                  <Rich text={t} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="pill pill--outline rise" style={rise(4)}>
        <Rich text={slide.support} />
      </p>
    </div>
  );
}

export function Close({ slide }: LayoutProps<CloseSlide>) {
  return (
    <div className="close">
      <p className="pill pill--outline close__disclaimer rise" style={rise(0)}>
        {slide.disclaimer}
      </p>
      <div className="close__title">
        <h1 className="display rise" style={rise(0)} lang="hi">
          {slide.thanks.hi}
        </h1>
        <p className="display rise" style={rise(1)}>
          <Rich text={`*${slide.thanks.en}*`} />
        </p>
      </div>
      <Rows rows={slide.contact} className="close__rows rise" style={rise(2)} />
      <Steps className="close__steps rise" />
      {slide.guides.map((g, i) => (
        <Asset
          key={g.name}
          src={g.image}
          alt={`${g.name} waving`}
          className={`close__guide close__guide--${i} rise`}
          style={rise(3 + i)}
        />
      ))}
    </div>
  );
}
