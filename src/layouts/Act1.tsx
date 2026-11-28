import { Asset } from '../components/Asset';
import { Build, Rows, rise, Source } from '../components/Bits';
import { Mark } from '../components/Icons';
import { Rich } from '../components/Rich';
import type { CoverSlide, PersonasSlide, ProofSlide, StatementSlide } from '../types';
import type { LayoutProps } from './shared';

export function Cover({ slide }: LayoutProps<CoverSlide>) {
  return (
    <div className="cover">
      <div className="cover__title">
        <h1 className="display rise" style={rise(0)}>
          {slide.headline}
        </h1>
        <p className="display display--soft rise" style={rise(1)} lang="hi">
          {slide.tagline.hi}
        </p>
        <p className="cover__gloss rise" style={rise(2)}>
          {slide.tagline.en}
        </p>
      </div>
      <Mark className="cover__mark rise" size={72} />
      <div className="cover__foot">
        <p className="lead rise" style={rise(3)}>
          <Rich text={slide.line} />
        </p>
        <Rows rows={slide.details} className="rise" style={rise(4)} />
      </div>
    </div>
  );
}

export function Statement({ slide }: LayoutProps<StatementSlide>) {
  return (
    <div className="statement">
      <h1 className="headline rise" style={rise(0)}>
        <Rich text={slide.headline} />
      </h1>
      <p className="lead statement__support rise" style={rise(1)}>
        <Rich text={slide.support} />
      </p>
    </div>
  );
}

export function Personas({ slide }: LayoutProps<PersonasSlide>) {
  return (
    <div className="personas">
      <h1 className="headline rise" style={rise(0)}>
        <Rich text={slide.headline} />
      </h1>
      <div className="personas__grid">
        {slide.people.map((p, i) => (
          <article className="persona rise" style={rise(1 + i)} key={p.name}>
            <Asset src={p.image} alt={p.name} className="persona__art" />
            <div className="persona__text">
              <h2 className="persona__name">{p.name}</h2>
              <ul className="list">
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
      <div className="proof__grid">
        {slide.stats.map((s, i) => (
          <Build step={step} at={i} className="stat" key={s.figure}>
            <p className="stat__figure">{s.figure}</p>
            <p className="stat__caption">
              <Rich text={s.caption} />
            </p>
            <Source>{s.source}</Source>
          </Build>
        ))}
      </div>
      <Build step={step} at={slide.stats.length} className="proof__kicker">
        <h2 className="headline headline--h2">
          <Rich text={slide.headline} />
        </h2>
      </Build>
    </div>
  );
}
