import type { CSSProperties } from 'react';
import { Asset } from '../components/Asset';
import { Eyebrow, pad, rise } from '../components/Bits';
import { TILE_COLOURS } from '../components/Brand';
import { ArrowRight, Check, CityIcon, FriendIcon, ReadIcon, TrustIcon } from '../components/Icons';
import { Rich } from '../components/Rich';
import type { AssumptionsSlide, NeedsSlide, SolvingSlide } from '../types';
import type { LayoutProps } from './shared';

const ICONS = { read: ReadIcon, trust: TrustIcon, city: CityIcon, friend: FriendIcon };

export function Solving({ slide }: LayoutProps<SolvingSlide>) {
  return (
    <div className="solving" data-answers={slide.answers ?? 'shown'}>
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline rise" style={rise(0)}>
        <Rich text={slide.headline} />
      </h1>
      <ol className="solving__rows">
        {slide.rows.map((r, i) => {
          const Icon = ICONS[r.icon];
          return (
            <li
              className="solving__row rise"
              style={{ ...rise(1 + i), ['--n' as string]: i } as CSSProperties}
              key={r.problem}
            >
              <span className="num">{pad(i + 1)}</span>
              <Icon className="solving__icon" size={52} />
              <span className="solving__problem">{r.problem}</span>
              <ArrowRight className="solving__arrow" size={52} />
              <span className="solving__answer" aria-hidden={slide.answers === 'blurred'}>
                {r.answer}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="pill pill--outline rise" style={rise(4)}>
        <Rich text={slide.support} />
      </p>
    </div>
  );
}

export function Assumptions({ slide }: LayoutProps<AssumptionsSlide>) {
  return (
    <div className="assumptions">
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline rise" style={rise(0)}>
        <Rich text={slide.headline} />
      </h1>
      <div className="assumptions__cols">
        <section className="assumptions__col rise" style={rise(1)}>
          <h2 className="label label--leaf">{slide.supported.label}</h2>
          <ul className="chips">
            {slide.supported.items.map((t) => (
              <li className="chip chip--leaf" key={t}>
                <Check size={30} />
                {t}
              </li>
            ))}
          </ul>
        </section>
        <section className="assumptions__col rise" style={rise(2)}>
          <h2 className="label label--accent">{slide.toTest.label}</h2>
          <ul className="chips">
            {slide.toTest.items.map((t) => (
              <li className="chip chip--outline" key={t}>
                {t}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export function Needs({ slide }: LayoutProps<NeedsSlide>) {
  // Each person keeps the colour of their tile on the Who slide, in order of first appearance.
  const people = [...new Set(slide.cards.map((c) => c.who))];
  return (
    <div className="needs">
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline rise" style={rise(1)}>
        <Rich text={slide.headline} />
      </h1>
      <div className="needs__grid">
        {slide.cards.map((c, i) => (
          <figure className="need rise" style={rise(2 + i)} key={c.text}>
            <figcaption className="need__who">
              <Asset
                src={c.image}
                alt={c.who}
                shape="circle"
                fit="cover"
                className="need__avatar"
                style={{ background: TILE_COLOURS[people.indexOf(c.who) % TILE_COLOURS.length] }}
              />
              <span className="label">{c.who}</span>
            </figcaption>
            <blockquote className="need__text">
              <p>
                <Rich text={`“${c.text}”`} />
              </p>
            </blockquote>
          </figure>
        ))}
      </div>
    </div>
  );
}
