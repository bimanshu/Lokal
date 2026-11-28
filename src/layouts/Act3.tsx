import { Asset } from '../components/Asset';
import { Bi, Build, Eyebrow, rise } from '../components/Bits';
import { PhoneFrame } from '../components/PhoneFrame';
import { PlayButton } from '../components/PlayButton';
import { keepHyphens } from '../lib/typo';
import type {
  ApproachSlide,
  CloseSlide,
  FlowSlide,
  FlowStep,
  MetricsSlide,
  Screen,
  ScreensSlide,
} from '../types';
import type { LayoutProps } from './shared';

export function Approach({ slide, mode }: LayoutProps<ApproachSlide>) {
  return (
    <div className="approach">
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline rise" style={rise(1)}>
        {slide.headline.split(/(?<=[.!?])\s+/).map((line) => (
          <span className="line" key={line}>
            {line}
          </span>
        ))}
      </h1>
      <div className="approach__guides">
        {slide.guides.map((g, i) => (
          <figure className={`guide guide--${g.color} rise`} style={rise(2 + i)} key={g.name}>
            <Asset src={g.image} alt={`${g.name}, illustrated guide`} className="guide__art" />
            <figcaption className="guide__caption">
              <PlayButton
                src={g.audio}
                label={`${g.name} saying hello`}
                disabled={mode === 'static'}
                className={`play--${g.color}`}
              />
              <span className="guide__label">
                <span className="guide__name">{g.name}</span>
                <span className="guide__role">{g.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <ul className="chips chips--row rise" style={rise(4)}>
        {slide.chips.map((c) => (
          <li className="chip chip--soft" key={c}>
            {c}
          </li>
        ))}
      </ul>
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
  const { employer, seeker, link } = slide;
  const linkColumn = link.fromSeeker + 1;
  return (
    <div className="flow" data-linked={linked}>
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline rise" style={rise(1)}>
        {slide.headline}
      </h1>
      <div className="lanes">
        <section className="lane lane--employer rise" style={rise(2)}>
          <h2 className="lane__label">{employer.label}</h2>
          <ol className="lane__steps">
            {employer.steps.map((s, i) => {
              const next = employer.steps[i + 1];
              return (
                <li
                  key={s.title}
                  style={{ gridColumn: s.column }}
                  data-arrow={Boolean(next && next.column === s.column + 1)}
                >
                  <Node step={s} className={i === link.toEmployer ? 'node--lead' : ''} />
                </li>
              );
            })}
          </ol>
        </section>

        <div className="lanes__link" aria-hidden>
          <Build step={step} at={1} className="link" style={{ gridColumn: linkColumn }}>
            <svg viewBox="0 0 40 120" preserveAspectRatio="none">
              <path className="link__line" d="M20 116V14" />
              <path className="link__head" d="M8 26L20 12l12 14" />
            </svg>
          </Build>
        </div>

        <section className="lane lane--seeker rise" style={rise(3)}>
          <h2 className="lane__label">{seeker.label}</h2>
          <ol className="lane__steps">
            {seeker.steps.map((s, i) => (
              <li key={s.title} data-arrow={i < seeker.steps.length - 1}>
                <Node step={s} className={i === link.fromSeeker ? 'node--haan' : ''} />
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
        <h1 className="headline rise" style={rise(1)}>
          {slide.headline}
        </h1>
      </div>
      <ol className="screens__frames">
        {slide.screens.map((s, i) => (
          <li
            className="frame rise"
            style={rise(2 + (many ? i * 0.5 : i))}
            data-highlight={highlight.includes(i + 1)}
            key={s.file}
          >
            <div className="frame__lift">
              <PhoneFrame width={many ? 164 : 290}>
                {s.avatarGrid ? (
                  <AvatarGrid avatars={s.avatarGrid} />
                ) : (
                  <Asset src={s.file} alt={s.caption} fit="cover" shape="screen" />
                )}
              </PhoneFrame>
            </div>
            <p className="frame__caption">{s.caption}</p>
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
      <h1 className="headline rise" style={rise(1)}>
        {slide.headline}
      </h1>
      <div className="metrics__cols">
        {slide.columns.map((c, i) => (
          <section
            className={`card metric ${c.tone === 'guard' ? 'metric--guard' : ''} rise`}
            style={rise(2 + i)}
            key={c.label}
          >
            <h2 className="metric__label">{c.label}</h2>
            <ul className="metric__items">
              {c.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="pill rise" style={rise(5)}>
        {slide.support}
      </p>
    </div>
  );
}

export function Close({ slide }: LayoutProps<CloseSlide>) {
  return (
    <div className="close">
      <div className="close__text">
        <h1 className="close__thanks rise" style={rise(0)} lang="hi">
          {slide.thanks.hi}
        </h1>
        <p className="close__en rise" style={rise(1)}>
          {slide.thanks.en}
        </p>
        <p className="close__contact rise" style={rise(2)}>
          {slide.contact.map((c, i) => (
            <span key={c}>
              {i > 0 && <span className="dot"> · </span>}
              {c}
            </span>
          ))}
        </p>
      </div>
      <div className="close__guides">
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
    </div>
  );
}
