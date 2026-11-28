import { Fragment, createElement, type ReactNode } from 'react';

/** Straight quotes and apostrophes to curly ones, so slides.ts can stay easy to type. */
export function smartQuotes(s: string): string {
  return s
    .replace(/(\w)'(\w)/g, '$1’$2')
    .replace(/(^|[\s(“—–*-])'/g, '$1‘')
    .replace(/'/g, '’')
    .replace(/(^|[\s(‘—–*-])"/g, '$1“')
    .replace(/"/g, '”');
}

/** Keeps a number with its unit, and "3 in 4" in one piece, across line breaks. */
export function holdNumbers(s: string): string {
  return s
    .replace(/(\d) in (\d)/g, '$1 in $2')
    .replace(/(\d) (?=(km|am|pm|hours?|minutes?|people|screens)\b)/g, '$1 ');
}

/** Applies the text fixes to every string in the deck. Paths have no quotes or spaces, so they pass through. */
export function smarten<T>(value: T): T {
  if (typeof value === 'string') return holdNumbers(smartQuotes(value)) as T;
  if (Array.isArray(value)) return value.map(smarten) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, smarten(v)])) as T;
  }
  return value;
}

/** Removes the *emphasis* markers, for places that show plain text. */
export function plain(text: string): string {
  return text.replace(/\*/g, '');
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
