// Graphic pieces from Lokal's brand language: the four-colour spectrum, the
// stepped colour blocks, and hairline grid lines with quarter-circle arcs.
// Generic shapes only; nothing here copies Lokal's logo or logomark.

const SPECTRUM = ['var(--yellow)', 'var(--orange)', 'var(--magenta)', 'var(--purple)'];

/** A flat bar split into the four brand colours. */
export function Spectrum({ className = '' }: { className?: string }) {
  return (
    <div className={`spectrum ${className}`} aria-hidden>
      {SPECTRUM.map((c) => (
        <span key={c} style={{ background: c }} />
      ))}
    </div>
  );
}

/** Blocks that climb left to right in the brand colours, bleeding off the panel's bottom edge. */
export function Steps({ className = '' }: { className?: string }) {
  return (
    <div className={`steps ${className}`} aria-hidden>
      {SPECTRUM.map((c, i) => (
        <span key={c} style={{ background: c, ['--step' as string]: i }} />
      ))}
    </div>
  );
}

/**
 * Two hairlines crossing, with four quarter-circle arcs around the crossing.
 * Coordinates are in stage pixels relative to the element.
 */
export function GridArcs({
  x,
  y,
  r,
  width,
  height,
  className = '',
}: {
  x: number;
  y: number;
  r: number;
  width: number;
  height: number;
  className?: string;
}) {
  const arcs = [
    `M ${x} ${y - r} A ${r} ${r} 0 0 1 ${x - r} ${y}`,
    `M ${x} ${y - r} A ${r} ${r} 0 0 0 ${x + r} ${y}`,
    `M ${x} ${y + r} A ${r} ${r} 0 0 0 ${x - r} ${y}`,
    `M ${x} ${y + r} A ${r} ${r} 0 0 1 ${x + r} ${y}`,
  ];
  return (
    <svg
      className={`grid-arcs ${className}`}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden
    >
      <path d={`M ${x} 0 V ${height}`} />
      <path d={`M 0 ${y} H ${width}`} />
      {arcs.map((d) => (
        <path d={d} key={d} />
      ))}
    </svg>
  );
}

/** Background colours for the tiles behind illustrations, in brand order. */
export const TILE_COLOURS = SPECTRUM;
