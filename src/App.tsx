import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { maxStep } from './layouts/shared';
import rawDeck from './slides';
import { smarten } from './lib/typo';
import { SlideView } from './SlideView';

const deck = smarten(rawDeck);
const slides = deck.slides;
const total = slides.length;

type Pos = { index: number; step: number };

/** Hash format: #/4 for slide 4, #/9/3 for slide 9 at build step 3. */
function parseHash(hash: string): Pos {
  const m = /^#\/(\d+)(?:\/(\d+))?/.exec(hash);
  if (!m) return { index: 0, step: 0 };
  const index = Math.min(Math.max(Number(m[1]) - 1, 0), total - 1);
  const step = Math.min(Math.max(Number(m[2] ?? 0), 0), maxStep(slides[index]));
  return { index, step };
}

function hashFor({ index, step }: Pos) {
  return step > 0 ? `#/${index + 1}/${step}` : `#/${index + 1}`;
}

function useStageScale() {
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return scale;
}

function isInteractive(el: EventTarget | null) {
  return el instanceof HTMLElement && Boolean(el.closest('button, a, input, textarea, select'));
}

export default function App() {
  const [pos, setPos] = useState<Pos>(() => parseHash(window.location.hash));
  const [notes, setNotes] = useState(false);
  const [grid, setGrid] = useState(false);
  const [pick, setPick] = useState(pos.index);
  const scale = useStageScale();
  const idle = useIdleCursor(!notes && !grid);

  // keep the hash in step with the slide, without filling history with every build
  useEffect(() => {
    const h = hashFor(pos);
    if (window.location.hash === h) return;
    try {
      window.history.replaceState(null, '', h);
    } catch {
      // some embedded previews block history changes; the deck still works without the hash
    }
  }, [pos]);

  useEffect(() => {
    const onHash = () => setPos(parseHash(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const next = useCallback(() => {
    setPos((p) => {
      if (p.step < maxStep(slides[p.index])) return { ...p, step: p.step + 1 };
      if (p.index < total - 1) return { index: p.index + 1, step: 0 };
      return p;
    });
  }, []);

  const prev = useCallback(() => {
    setPos((p) => {
      if (p.step > 0) return { ...p, step: p.step - 1 };
      if (p.index > 0) return { index: p.index - 1, step: maxStep(slides[p.index - 1]) };
      return p;
    });
  }, []);

  const goTo = useCallback((index: number) => {
    setPos({ index, step: 0 });
    setGrid(false);
  }, []);

  const toggleGrid = useCallback(() => {
    setGrid((g) => {
      if (!g) setPick(pos.index);
      return !g;
    });
  }, [pos.index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key;

      if (grid) {
        const cols = 4;
        const moves: Record<string, number> = {
          ArrowRight: 1,
          ArrowLeft: -1,
          ArrowDown: cols,
          ArrowUp: -cols,
        };
        if (key in moves) {
          e.preventDefault();
          setPick((i) => Math.min(Math.max(i + moves[key], 0), total - 1));
        } else if (key === 'Enter' || key === ' ') {
          e.preventDefault();
          goTo(pick);
        } else if (key === 'Escape' || key.toLowerCase() === 'g') {
          setGrid(false);
        }
        return;
      }

      if ((key === ' ' || key === 'Enter') && isInteractive(e.target)) return;

      switch (key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
          e.preventDefault();
          next();
          break;
        case ' ':
          e.preventDefault();
          if (e.shiftKey) prev();
          else next();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault();
          prev();
          break;
        case 'Home':
          setPos({ index: 0, step: 0 });
          break;
        case 'End':
          setPos({ index: total - 1, step: 0 });
          break;
        case 'Escape':
          setNotes(false);
          break;
        default:
          switch (key.toLowerCase()) {
            case 'n':
              setNotes((n) => !n);
              break;
            case 'f':
              toggleFullscreen();
              break;
            case 'g':
              toggleGrid();
              break;
          }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [grid, pick, next, prev, goTo, toggleGrid]);

  const slide = slides[pos.index];

  // Tap or click to move: the left third goes back, the rest goes forward.
  const onTap = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isInteractive(e.target) || window.getSelection()?.toString()) return;
    if (e.clientX < e.currentTarget.clientWidth / 3) prev();
    else next();
  };

  return (
    <>
      <div className="app" data-idle={idle}>
        <div className="viewport" onClick={onTap}>
          <div className="stage" style={{ ['--scale' as string]: scale }}>
            <SlideView
              key={pos.index}
              slide={slide}
              step={pos.step}
              mode="live"
              index={pos.index}
              total={total}
              deck={deck}
            />
          </div>
        </div>

        {notes && <NotesPanel pos={pos} />}
        {grid && <GridView current={pos.index} pick={pick} onPick={setPick} onGo={goTo} />}
      </div>

      <PrintDeck />
    </>
  );
}

function toggleFullscreen() {
  // previews and embeds may refuse fullscreen; ignore that quietly
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  else document.documentElement.requestFullscreen?.().catch(() => {});
}

/** Hides the cursor after a moment of stillness, so it doesn't sit on the slide. */
function useIdleCursor(enabled: boolean) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    if (!enabled) {
      setIdle(false);
      return;
    }
    let t = window.setTimeout(() => setIdle(true), 2500);
    const wake = () => {
      setIdle(false);
      window.clearTimeout(t);
      t = window.setTimeout(() => setIdle(true), 2500);
    };
    window.addEventListener('mousemove', wake);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('mousemove', wake);
    };
  }, [enabled]);
  return idle;
}

function NotesPanel({ pos }: { pos: Pos }) {
  const slide = slides[pos.index];
  const steps = maxStep(slide);
  const upNext = slides[pos.index + 1];
  const started = useRef(Date.now());
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);
  const secs = Math.floor((now - started.current) / 1000);
  const clock = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;

  return (
    <aside className="notes" aria-label="Speaker notes">
      <header className="notes__head">
        <span>
          {pos.index + 1} / {total} · {deck.acts[slide.act]} · <strong>{slide.title}</strong>
        </span>
        {steps > 0 && (
          <span>
            Step {pos.step + 1} of {steps + 1}
          </span>
        )}
        <span className="notes__clock" title="Time since notes opened">
          {clock}
        </span>
      </header>
      <div className="notes__body">
        {slide.notes.split(/\n\s*\n/).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <footer className="notes__next">
        {upNext ? `Next: ${upNext.title}` : 'Last slide'} · N to hide
      </footer>
    </aside>
  );
}

function GridView({
  current,
  pick,
  onPick,
  onGo,
}: {
  current: number;
  pick: number;
  onPick: (i: number) => void;
  onGo: (i: number) => void;
}) {
  const acts = [1, 2, 3] as const;
  return (
    <div className="grid-view" role="dialog" aria-label="All slides">
      {acts.map((act) => (
        <section key={act} className="grid-view__act">
          <h2>
            Act {act} · {deck.acts[act]}
          </h2>
          <div className="grid-view__items">
            {slides.map((s, i) =>
              s.act !== act ? null : (
                <button
                  key={i}
                  type="button"
                  className="thumb"
                  data-current={i === current}
                  data-pick={i === pick}
                  onMouseEnter={() => onPick(i)}
                  onClick={() => onGo(i)}
                >
                  <span className="thumb__frame">
                    <span className="thumb__stage">
                      <SlideView
                        slide={s}
                        step={maxStep(s)}
                        mode="static"
                        index={i}
                        total={total}
                        deck={deck}
                      />
                    </span>
                  </span>
                  <span className="thumb__label">
                    {i + 1} · {s.title}
                  </span>
                </button>
              ),
            )}
          </div>
        </section>
      ))}
      <p className="grid-view__hint">Arrows to move · Enter to open · G or Esc to close</p>
    </div>
  );
}

/** Every slide at its last build step, one per page. Only visible when printing. */
function PrintDeck() {
  return (
    <div className="print-deck" aria-hidden>
      {slides.map((s, i) => (
        <div className="print-page" key={i}>
          <SlideView
            slide={s}
            step={maxStep(s)}
            mode="static"
            index={i}
            total={total}
            deck={deck}
          />
        </div>
      ))}
    </div>
  );
}
