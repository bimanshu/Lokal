import type { CSSProperties } from 'react';
import { Eyebrow, rise, Source } from '../components/Bits';
import { Rich } from '../components/Rich';
import type { Chart, ChartSlide } from '../types';
import type { LayoutProps } from './shared';

/**
 * Emphasis bar chart: the bars that carry the point in the accent colour, the
 * rest in grey. Every value is printed at its bar's tip, so no axis or legend is
 * needed; the title names what is plotted and the source sits underneath.
 */
function BarChart({ chart, index }: { chart: Chart; index: number }) {
  const summary = `${chart.title}: ${chart.bars.map((b) => `${b.label} ${b.display}`).join(', ')}`;
  return (
    <figure className={`chart chart--${chart.orientation} rise`} style={rise(2 + index)}>
      <figcaption className="chart__title">{chart.title}</figcaption>
      <div className="chart__plot" role="img" aria-label={summary}>
        {chart.bars.map((b, i) => (
          <div
            className="chart__item"
            key={b.label}
            data-muted={Boolean(b.muted)}
            title={`${b.label}: ${b.display}`}
            style={{ ['--v' as string]: b.value / chart.max, ['--n' as string]: i } as CSSProperties}
          >
            <span className="chart__label">
              {b.label}
              {b.note && <span className="chart__note">{b.note}</span>}
            </span>
            <span className="chart__track">
              <span className="chart__bar" />
              <span className="chart__value">{b.display}</span>
            </span>
          </div>
        ))}
      </div>
      <Source>{chart.source}</Source>
    </figure>
  );
}

export function ChartView({ slide }: LayoutProps<ChartSlide>) {
  return (
    <div className="chart-slide">
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline rise" style={rise(1)}>
        <Rich text={slide.headline} />
      </h1>
      {slide.support && (
        <p className="lead chart-slide__support rise" style={rise(1)}>
          <Rich text={slide.support} />
        </p>
      )}
      <div className="chart-slide__body" data-count={slide.charts.length + (slide.stat ? 1 : 0)}>
        {slide.stat && (
          <figure className="hero-stat rise" style={rise(2)}>
            <p className="hero-stat__figure">{slide.stat.figure}</p>
            <p className="hero-stat__caption">{slide.stat.caption}</p>
            <Source>{slide.stat.source}</Source>
          </figure>
        )}
        {slide.charts.map((c, i) => (
          <BarChart chart={c} index={i + (slide.stat ? 1 : 0)} key={c.title} />
        ))}
      </div>
    </div>
  );
}
