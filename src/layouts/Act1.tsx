import { Asset } from '../components/Asset';
import { Build, rise, Source } from '../components/Bits';
import { GridArcs, Spectrum, TILE_COLOURS } from '../components/Brand';
import { Mark } from '../components/Icons';
import { Rich } from '../components/Rich';
import type { CSSProperties } from 'react';
import type { CoverSlide, PersonasSlide, ProofChart, ProofSlide, StatementSlide } from '../types';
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
      <header className="statement__head rise" style={rise(0)}>
        <h1 className="headline">
          <Rich text={slide.headline} />
        </h1>
        {slide.subline && (
          <p className="lead statement__subline">
            <Rich text={slide.subline} />
          </p>
        )}
      </header>
      {slide.paragraph && (
        <div className="story">
          {slide.paragraph.split(/\n\s*\n/).map((para, i) => (
            <p className="story__text rise" style={rise(1 + i)} key={i}>
              <Rich text={para} />
            </p>
          ))}
          {slide.source && (
            <Source className="rise" style={rise(3)}>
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
        {slide.stats.map((s, i) =>
          'bars' in s ? (
            <Build step={step} at={i} className="stat stat--chart" key={s.title}>
              <MiniBars chart={s} />
            </Build>
          ) : (
            <Build step={step} at={i} className="stat" key={s.figure}>
              <p className="stat__figure">{s.figure}</p>
              <p className="stat__caption">
                <Rich text={s.caption} />
              </p>
              <Source>{s.source}</Source>
            </Build>
          ),
        )}
      </div>
      <Build step={step} at={slide.stats.length} className="proof__kicker">
        <h2 className="headline headline--h2">
          <Rich text={slide.headline} />
        </h2>
      </Build>
    </div>
  );
}

/**
 * Emphasis bars inside a proof cell: the highlighted bar in the accent, context
 * in grey. Every value is printed at its bar's tip, so there's no axis or legend.
 */
function MiniBars({ chart }: { chart: ProofChart }) {
  const max = Math.max(...chart.bars.map((b) => b.value));
  const summary = `${chart.title}: ${chart.bars.map((b) => `${b.label} ${b.display}`).join(', ')}`;
  return (
    <figure className="minibars">
      <figcaption className="stat__caption minibars__title">{chart.title}</figcaption>
      <div className="minibars__plot" role="img" aria-label={summary}>
        {chart.bars.map((b, i) => (
          <div
            className="minibars__row"
            data-highlight={Boolean(b.highlight)}
            key={b.label}
            style={{ ['--v' as string]: b.value / max, ['--n' as string]: i } as CSSProperties}
          >
            <span className="minibars__label">
              {b.label}
              {b.note && <span className="minibars__note">{b.note}</span>}
            </span>
            <span className="minibars__track">
              <span className="minibars__bar" />
              <span className="minibars__value">{b.display}</span>
            </span>
          </div>
        ))}
      </div>
      <Source>{chart.source}</Source>
    </figure>
  );
}
