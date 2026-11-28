import { Asset } from '../components/Asset';
import { Build, pad, rise, Source } from '../components/Bits';
import { GridArcs, Spectrum, TILE_COLOURS } from '../components/Brand';
import { Mark } from '../components/Icons';
import { Rich } from '../components/Rich';
import type { CoverSlide, PersonasSlide, ProofSlide, StatementSlide } from '../types';
import type { LayoutProps } from './shared';

/** A hero in the style of lokalapps.com: big title low-left, a product tile, the spectrum bar. */
export function Cover({ slide }: LayoutProps<CoverSlide>) {
  return (
    <div className="cover">
      <GridArcs className="cover__grid" width={1896} height={1056} x={1440} y={430} r={150} />
      <p className="pill pill--outline cover__disclaimer rise" style={rise(0)}>
        {slide.disclaimer}
      </p>
      <div className="cover__main">
        <div className="cover__title">
          <p className="cover__hindi rise" style={rise(1)} lang="hi">
            {slide.tagline.hi}
          </p>
          <p className="cover__gloss rise" style={rise(1)}>
            {slide.tagline.en}
          </p>
          <h1 className="display rise" style={rise(2)}>
            {slide.headline}
          </h1>
        </div>
        <div className="cover__text rise" style={rise(3)}>
          <p className="lead">
            <Rich text={slide.line} />
          </p>
          <p className="cover__byline">{slide.byline}</p>
        </div>
        <div className="cover__tile rise" style={rise(4)}>
          <Mark size={96} fill="#ffffff" dot="var(--yellow)" />
          <span>{slide.headline}</span>
        </div>
      </div>
      <Spectrum className="cover__bar rise" />
    </div>
  );
}

export function Statement({ slide }: LayoutProps<StatementSlide>) {
  return (
    <div className="statement">
      <h1 className="headline rise" style={rise(0)}>
        <Rich text={slide.headline} />
      </h1>
      {slide.beats && (
        <div className="story">
          <ol className="beats">
            {slide.beats.map((b, i) => (
              <li className="beat rise" style={rise(1 + i)} key={b.label}>
                <span className="label beat__label">
                  <span className="beat__num">{pad(i + 1)}</span>
                  {b.label}
                </span>
                <span className="beat__text">
                  <Rich text={b.text} />
                </span>
              </li>
            ))}
          </ol>
          {slide.source && (
            <Source className="rise" style={rise(1 + slide.beats.length)}>
              {slide.source}
            </Source>
          )}
        </div>
      )}
      {slide.support && (
        <p className="lead statement__support rise" style={rise(4)}>
          <Rich text={slide.support} />
        </p>
      )}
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
            <div className="tile tile--arch persona__tile" style={{ background: TILE_COLOURS[i % 4] }}>
              <Asset src={p.image} alt={p.name} className="persona__art" />
            </div>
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
      <div className="proof__grid" data-count={slide.stats.length}>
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
