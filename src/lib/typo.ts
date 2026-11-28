import { Fragment, createElement, type ReactNode } from 'react';

/** Straight quotes and apostrophes to curly ones, so slides.ts can stay easy to type. */
export function smartQuotes(s: string): string {
  return s
    .replace(/(\w)'(\w)/g, '$1’$2')
    .replace(/(^|[\s(“—–-])'/g, '$1‘')
    .replace(/'/g, '’')
    .replace(/(^|[\s(‘—–-])"/g, '$1“')
    .replace(/"/g, '”');
}

/** Applies smartQuotes to every string in the deck. Paths and URLs have no quotes, so they pass through. */
export function smarten<T>(value: T): T {
  if (typeof value === 'string') return smartQuotes(value) as T;
  if (Array.isArray(value)) return value.map(smarten) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, smarten(v)])) as T;
  }
  return value;
}

/** Keeps hyphenated words like "Ready-to-call" on one line. */
export function keepHyphens(text: string): ReactNode {
  const parts = text.split(/(\S*-\S*)/);
  return parts.map((part, i) =>
    /-/.test(part)
      ? createElement('span', { key: i, className: 'nowrap' }, part)
      : createElement(Fragment, { key: i }, part),
  );
}
