import type { CSSProperties, ReactNode } from 'react';
import type { Bilingual, Row } from '../types';

/** Hindi in Devanagari with its small English line underneath. */
export function Bi({
  text,
  className = '',
  as: Tag = 'div',
}: {
  text: Bilingual;
  className?: string;
  as?: 'div' | 'span';
}) {
  return (
    <Tag className={`bi ${className}`}>
      <span className="bi__hi" lang="hi">
        {text.hi}
      </span>
      <span className="bi__en">{text.en}</span>
    </Tag>
  );
}

/** Hidden until the slide reaches `at`. Rises gently into place. */
export function Build({
  step,
  at,
  children,
  className = '',
  style,
  as: Tag = 'div',
}: {
  step: number;
  at: number;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: 'div' | 'li' | 'span';
}) {
  const on = step >= at;
  return (
    <Tag className={`build ${className}`} data-on={on} aria-hidden={!on} style={style}>
      {children}
    </Tag>
  );
}

/** Staggered entrance when a slide appears. */
export function rise(i: number): CSSProperties {
  return { ['--i' as string]: i };
}

/** Small uppercase label. Copy stays in natural case; CSS sets the caps. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="label eyebrow rise" style={rise(0)}>
      {children}
    </p>
  );
}

export function Source({
  children,
  className = '',
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <p className={`source ${className}`} style={style}>
      {children}
    </p>
  );
}

/** Spec-sheet rows: label on the leading edge, value on the trailing edge, hairlines between. */
export function Rows({ rows, className = '', style }: { rows: Row[]; className?: string; style?: CSSProperties }) {
  return (
    <dl className={`rows ${className}`} style={style}>
      {rows.map((r) => (
        <div className="rows__row" key={r.label}>
          <dt>{r.label}</dt>
          <dd>{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Two-digit index, as in "05". */
export function pad(n: number): string {
  return String(n).padStart(2, '0');
}
