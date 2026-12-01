import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Asset } from '../components/Asset';
import { Bi, Source } from '../components/Bits';
import { Check, Clock, Mic, Pin } from '../components/Icons';
import { PhoneFrame } from '../components/PhoneFrame';
import { Waveform } from '../components/Waveform';
import { assetUrl, useAudioMap } from '../lib/assets';
import type { ChatLine, ClimaxSlide } from '../types';
import type { LayoutProps } from './shared';

/**
 * Slide 9. Each step adds one speech bubble; the last step clears the chat and
 * turns the phone into the first job reel.
 */
export function Climax(props: LayoutProps<ClimaxSlide>) {
  return props.mode === 'static' ? <ClimaxStatic {...props} /> : <ClimaxLive {...props} />;
}

function ClimaxLive({ slide, step }: LayoutProps<ClimaxSlide>) {
  const n = slide.lines.length;
  const shown = Math.min(step, n);
  const final = step > n;
  const current: ChatLine | undefined = shown > 0 && !final ? slide.lines[shown - 1] : undefined;

  const audioMap = useAudioMap(slide.lines.map((l) => l.audio));
  const speaking = useGuideVoice(step, current, audioMap);
  const listening = current?.speaker === 'person';

  return (
    <div className="climax" data-final={final}>
      <Asset
        src={slide.person.image}
        alt={`${slide.person.name} holding a phone`}
        className="climax__person"
      />

      <Chat lines={slide.lines} shown={shown} hidden={final} />

      <PhoneFrame width={420} className="climax__phone">
        <div className="talk" aria-hidden={final}>
          <GuideHeader slide={slide} speaking={speaking} />
          <div className="talk__mic" data-listening={listening} key={listening ? shown : 'idle'}>
            <span className="talk__mic-ring" aria-hidden />
            <span className="talk__mic-button">
              <Mic size={56} />
            </span>
            <Bi text={slide.micLabel} className="talk__mic-label" />
          </div>
        </div>
        <JobReel slide={slide} visible={final} />
      </PhoneFrame>

      <div className="climax__source" data-on={final}>
        <Source>{slide.jobSource}</Source>
      </div>
    </div>
  );
}

function GuideHeader({ slide, speaking }: { slide: ClimaxSlide; speaking: boolean }) {
  return (
    <div className="talk__guide">
      <Asset src={slide.guide.image} alt={slide.guide.name} shape="circle" className="talk__face" />
      <p className="talk__name">{slide.guide.name}</p>
      <Waveform active={speaking} bars={18} className="talk__wave" />
    </div>
  );
}

/** Chat column. Keeps the newest bubbles in view and fades the ones that scroll away. */
function Chat({ lines, shown, hidden }: { lines: ChatLine[]; shown: number; hidden: boolean }) {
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
    <div className="chat" ref={viewport} data-hidden={hidden}>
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

function JobReel({ slide, visible }: { slide: ClimaxSlide; visible: boolean }) {
  const { job } = slide;
  return (
    <div className="reel" data-on={visible} aria-hidden={!visible}>
      <div className="reel__media">
        <Asset src={slide.guide.image} alt={`${slide.guide.name} presenting the job`} className="reel__guide" />
        <Waveform active={false} bars={9} className="reel__wave" />
        <span className="reel__counter">{job.counter}</span>
        <span className="reel__next">
          {job.next}
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
      <h3 className="reel__title">{job.title}</h3>
      <ul className="reel__badges">
        {job.badges.map((b) => (
          <li key={b.label} className={`badge badge--${b.tone}`}>
            {b.tone === 'leaf' && <Check size={24} />}
            {b.label}
          </li>
        ))}
      </ul>
      <p className="reel__pay">{job.pay}</p>
      <ul className="reel__facts">
        <li>
          <Pin size={32} />
          {job.distance}
        </li>
        <li>
          <Clock size={32} />
          {job.hours}
        </li>
      </ul>
      <div className="reel__actions">
        <span className="reel__btn reel__btn--no">
          <Bi text={job.no} />
        </span>
        <span className="reel__btn reel__btn--yes">
          <Bi text={job.yes} />
        </span>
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

/** Print and grid view: the whole conversation and the job card on one page. */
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
      <Asset
        src={slide.person.image}
        alt={`${slide.person.name} holding a phone`}
        className="climax__person"
      />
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
      <PhoneFrame width={400} className="climax__phone">
        <JobReel slide={slide} visible />
      </PhoneFrame>
      <div className="climax__source" data-on>
        <Source>{slide.jobSource}</Source>
      </div>
    </div>
  );
}
