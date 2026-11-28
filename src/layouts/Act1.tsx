import { Asset } from '../components/Asset';
import { Bi, Build, Eyebrow, rise, Source } from '../components/Bits';
import type { CoverSlide, PersonasSlide, ProofSlide, StatementSlide } from '../types';
import type { LayoutProps } from './shared';

export function Cover({ slide }: LayoutProps<CoverSlide>) {
  return (
    <div className="cover">
      <h1 className="headline cover__title rise" style={rise(0)}>
        {slide.headline}
      </h1>
      <div className="cover__bubble rise" style={rise(1)}>
        <Bi text={slide.tagline} />
      </div>
      <p className="cover__line rise" style={rise(2)}>
        {slide.line}
      </p>
      <div className="cover__meta rise" style={rise(3)}>
        <p>{slide.byline}</p>
        <p className="cover__disclaimer">{slide.disclaimer}</p>
      </div>
    </div>
  );
}

export function Statement({ slide }: LayoutProps<StatementSlide>) {
  return (
    <div className="statement">
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline headline--xl rise" style={rise(1)}>
        {slide.headline}
      </h1>
      <p className="support rise" style={rise(2)}>
        {slide.support}
      </p>
    </div>
  );
}

export function Personas({ slide }: LayoutProps<PersonasSlide>) {
  return (
    <div className="personas">
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline rise" style={rise(1)}>
        {slide.headline}
      </h1>
      <div className="personas__cards">
        {slide.people.map((p, i) => (
          <article className="card persona rise" style={rise(2 + i)} key={p.name}>
            <Asset src={p.image} alt={p.name} className="persona__art" />
            <div className="persona__text">
              <h2 className="persona__name">{p.name}</h2>
              <ul className="persona__tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function Proof({ slide, step }: LayoutProps<ProofSlide>) {
  return (
    <div className="proof">
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <div className="proof__grid">
        {slide.stats.map((s, i) => (
          <Build step={step} at={i} className="stat" key={s.figure}>
            <p className="stat__figure">{s.figure}</p>
            <p className="stat__caption">{s.caption}</p>
            <Source>{s.source}</Source>
          </Build>
        ))}
      </div>
      <Build step={step} at={slide.stats.length} className="proof__kicker">
        <h2 className="headline">{slide.headline}</h2>
      </Build>
    </div>
  );
}
