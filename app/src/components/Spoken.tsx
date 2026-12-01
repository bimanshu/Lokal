// Subtitles that fill in as the guide speaks (iteration 17).
//
// Why there are subtitles at all: someone may be somewhere they can't turn the
// sound up, so whatever the guide says is also written. The fill adds a sense
// that she's speaking right now, and where she's got to: each word turns from
// grey to full ink as she reaches it, like the words being filled in.
//
// The fill follows the recording's progress, with each word's share of the
// time taken from its length. Words are whole spans, so Hindi and Gujarati
// letters are never split. With no sound (muted, no recording yet, or the line
// already finished) every word shows as said, so the text is never left grey.
// The words are always the same spans, so screen readers don't hear a change.

import { useLineProgress } from '../lib/voice'

export function Spoken({ text, src }: { text: string; src: string | null }) {
  const progress = useLineProgress(src)
  const parts = text.split(/(\s+)/)
  const total = text.replace(/\s+/g, '').length || 1
  let before = 0
  return (
    <>
      {parts.map((part, i) => {
        if (!part || /^\s+$/.test(part)) return part
        const start = before
        before += part.length
        const said = progress === null || progress * total > start
        return (
          <span key={i} className="said" data-said={said}>
            {part}
          </span>
        )
      })}
    </>
  )
}
