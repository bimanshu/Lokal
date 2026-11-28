import { Fragment, type ReactNode } from 'react';

// A run of Devanagari, including the spaces and punctuation between its words.
const DEVANAGARI = /([\u0900-\u097F\u200C\u200D]+(?:[\s!?,]+[\u0900-\u097F\u200C\u200D]+)*)/;

/** Wraps Devanagari runs in lang="hi" so the Hindi font (Hind) shapes them. */
function withHindi(text: string): ReactNode[] {
  return text.split(DEVANAGARI).map((part, i) =>
    i % 2 === 1 ? (
      <span lang="hi" key={i}>
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/**
 * Two-tone text. Words in *asterisks* render in full ink as `.em`; when a block
 * has any, the rest of it steps back to grey (see `:has(.em)` in slides.css).
 */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/);
  return (
    <>
      {parts.map((part, i) =>
        part.length > 2 && part.startsWith('*') && part.endsWith('*') ? (
          <span className="em" key={i}>
            {withHindi(part.slice(1, -1))}
          </span>
        ) : (
          <Fragment key={i}>{withHindi(part)}</Fragment>
        ),
      )}
    </>
  );
}
