import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { assetUrl, useAudioMap } from '../lib/assets';
import type { ChatLine, ClimaxSlide } from '../types';
import type { LayoutProps } from './shared';

/**
 * Lakshmi meets Sunita: the conversation alone, centred on the slide. Each step
 * adds one speech bubble, and Lakshmi's clip plays if there is one. (The phone
 * beside it, with the mic and the job card at the end, was removed on 1 Dec at
 * the owner's request.)
 */
export function Climax(props: LayoutProps<ClimaxSlide>) {
  return props.mode === 'static' ? <ClimaxStatic {...props} /> : <ClimaxLive {...props} />;
}

function ClimaxLive({ slide, step }: LayoutProps<ClimaxSlide>) {
  const shown = Math.min(step, slide.lines.length);
  const current: ChatLine | undefined = shown > 0 ? slide.lines[shown - 1] : undefined;

  const audioMap = useAudioMap(slide.lines.map((l) => l.audio));
  useGuideVoice(step, current, audioMap);

  return (
    <div className="climax">
      <Chat lines={slide.lines} shown={shown} />
    </div>
  );
}

/** Chat column. Keeps the newest bubbles in view and fades the ones that scroll away. */
function Chat({ lines, shown }: { lines: ChatLine[]; shown: number }) {
  const viewport = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const [firstKept, setFirstKept] = useState(0);
  const [offset, setOffset] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const v = viewport.current;
      if (!v) return;
      const height = v.clientHeight;
      const items = refs.current.slice(0, shown).filter(Boolean) as HTMLDivElement[];
      if (!items.length) {
        setFirstKept(0);
        setOffset(0);
        return;
      }
      const last = items[items.length - 1];
      const bottom = last.offsetTop + last.offsetHeight;
      // the earliest bubble from which everything below still fits
      let first = 0;
      while (first < items.length - 1 && bottom - items[first].offsetTop > height) first++;
      setFirstKept(first);
      setOffset(items[first].offsetTop);
    };
    measure();
    const ro = new ResizeObserver(measure);
    refs.current.forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, [shown]);

  return (
    <div className="chat" ref={viewport}>
      <div className="chat__stack" style={{ transform: `translateY(${-offset}px)` }}>
        {lines.slice(0, shown).map((line, i) => (
          <div
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={`bubble bubble--${line.speaker}`}
            data-faded={i < firstKept}
          >
            <p className="bubble__hi" lang="hi">
              {line.hi}
            </p>
            <p className="bubble__en">{line.en}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Plays the guide's clip when her bubble appears (moving forward only). Without a
 * clip, the waveform still runs for roughly as long as the line would take to say.
 */
function useGuideVoice(step: number, line: ChatLine | undefined, audioMap: Record<string, boolean>) {
  const [speaking, setSpeaking] = useState(false);
  const last = useRef(step);
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const forward = step > last.current;
    last.current = step;
    audio.current?.pause();
    audio.current = null;

    if (!forward || !line || line.speaker !== 'guide') {
      setSpeaking(false);
      return;
    }

    setSpeaking(true);
    if (line.audio && audioMap[line.audio]) {
      const a = new Audio(assetUrl(line.audio));
      audio.current = a;
      a.addEventListener('ended', () => setSpeaking(false));
      a.play().catch(() => setSpeaking(false));
      return () => a.pause();
    }
    const t = window.setTimeout(() => setSpeaking(false), Math.min(4200, 900 + line.en.length * 45));
    return () => window.clearTimeout(t);
    // Only a step change starts a line; audioMap is just read at that moment.
  }, [step]);

  useEffect(() => () => audio.current?.pause(), []);
  return speaking;
}

/** Print and grid view: the whole conversation on one page. */
function ClimaxStatic({ slide }: LayoutProps<ClimaxSlide>) {
  // split the transcript into two columns of roughly equal height
  const weight = (l: ChatLine) => 60 + l.hi.length + l.en.length;
  const total = slide.lines.reduce((sum, l) => sum + weight(l), 0);
  let split = 0;
  for (let acc = 0; split < slide.lines.length && acc + weight(slide.lines[split]) / 2 < total / 2; split++) {
    acc += weight(slide.lines[split]);
  }
  const cols = [slide.lines.slice(0, split), slide.lines.slice(split)];
  return (
    <div className="climax climax--static">
      <div className="transcript">
        {cols.map((col, c) => (
          <div className="transcript__col" key={c}>
            {col.map((line, i) => (
              <div key={i} className={`bubble bubble--${line.speaker}`}>
                <p className="bubble__hi" lang="hi">
                  {line.hi}
                </p>
                <p className="bubble__en">{line.en}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
