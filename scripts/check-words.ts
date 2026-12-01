// Counts words per slide against Rule 1: a headline of at most 12 words and at
// most 20 words of supporting text. Run with `npm run check`.
//
// "Supporting text" is the prose under the headline: sublines, kickers and small
// lines. Cards, chips, stats, captions, diagram labels and the climax dialogue
// are listed separately so you can see how busy each slide is.
// Not counted: source lines, the footer, spec rows on the cover and close,
// speaker notes, filenames, *emphasis* markers, and Hindi when an English line
// sits under it (the English is counted instead).
//
// One exception by the owner's choice: the paragraph on the Why slide is their
// own words, shown in full, so it is listed with the items, not held to the
// 20-word supporting-text limit.

import deck from '../src/slides.ts';
import type { Slide } from '../src/types.ts';

const HEADLINE_MAX = 12;
const SUPPORT_MAX = 20;

const words = (s: string) => s.replace(/\*/g, '').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
const sum = (list: string[]) => list.reduce((n, s) => n + words(s), 0);

type Parts = { headline: string; support: string[]; items: string[]; itemsLabel: string };

function parts(s: Slide): Parts {
  const none = { support: [] as string[], items: [] as string[], itemsLabel: '' };
  switch (s.kind) {
    case 'cover':
      return { ...none, headline: s.headline, support: [s.tagline.en, s.line] };
    case 'statement':
      return {
        headline: s.headline,
        support: [s.subline ?? '', s.support ?? ''],
        items: s.paragraph ? [s.paragraph] : [],
        itemsLabel: "owner's paragraph",
      };
    case 'personas':
      return { ...none, headline: s.headline, items: s.people.flatMap((p) => p.tags), itemsLabel: 'tags' };
    case 'proof':
      return {
        ...none,
        headline: s.headline,
        items: s.stats.map((x) => x.caption),
        itemsLabel: 'stat captions',
      };
    case 'solving':
      return {
        headline: s.headline,
        support: [s.support],
        items: s.rows.flatMap((r) => [r.problem, r.answer]),
        itemsLabel: 'rows',
      };
    case 'assumptions':
      return { ...none, headline: s.headline, items: [...s.supported.items, ...s.toTest.items], itemsLabel: 'chips' };
    case 'needs':
      return { ...none, headline: s.headline, items: s.cards.map((c) => c.text), itemsLabel: 'story cards' };
    case 'approach':
      return { ...none, headline: s.headline, items: s.chips, itemsLabel: 'chips' };
    case 'climax':
      return { ...none, headline: '', items: s.lines.map((l) => l.en), itemsLabel: 'dialogue' };
    case 'flow':
      return {
        ...none,
        headline: s.headline,
        items: [...s.employer.steps, ...s.seeker.steps].map((x) => [x.hi?.en ?? x.title, x.sub ?? ''].join(' ')),
        itemsLabel: 'flow steps',
      };
    case 'userflow':
      return {
        headline: s.headline,
        support: (s.spotlights ?? []).map((x) => x.line),
        items: [
          ...Object.values(s.nodes).map((n) => [n.kicker ?? '', n.title, n.sub ?? ''].join(' ')),
          ...Object.values(s.labels),
        ],
        itemsLabel: 'flow boxes and arrow labels',
      };
    case 'screens':
      return { ...none, headline: s.headline, items: s.screens.map((x) => x.caption), itemsLabel: 'captions' };
    case 'iterations':
      return { ...none, headline: s.headline, items: s.items.flatMap((x) => [x.title, x.why]), itemsLabel: 'iterations' };
    case 'metrics':
      return { headline: s.headline, support: [s.support], items: s.columns.flatMap((c) => c.items), itemsLabel: 'metrics' };
    case 'close':
      return { ...none, headline: s.thanks.en };
  }
}

let failed = false;
const rows = deck.slides.map((slide, i) => {
  const p = parts(slide);
  const h = words(p.headline);
  const sup = sum(p.support);
  const longest = p.items.reduce((m, s) => Math.max(m, words(s)), 0);
  const bad = h > HEADLINE_MAX || sup > SUPPORT_MAX;
  if (bad) failed = true;
  return {
    '#': i + 1,
    slide: slide.title,
    headline: `${h}${h > HEADLINE_MAX ? ' ✗' : ''}`,
    support: `${sup}${sup > SUPPORT_MAX ? ' ✗' : ''}`,
    items: p.items.length ? `${sum(p.items)} in ${p.items.length} ${p.itemsLabel} (longest ${longest})` : '',
  };
});

console.table(rows);
console.log(
  failed
    ? `Some slides go over: headline ≤ ${HEADLINE_MAX}, supporting text ≤ ${SUPPORT_MAX}.`
    : `All slides within Rule 1 (headline ≤ ${HEADLINE_MAX}, supporting text ≤ ${SUPPORT_MAX}).`,
);
process.exit(failed ? 1 : 0);
