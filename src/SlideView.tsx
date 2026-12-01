import { Cover, Personas, Proof, Statement } from './layouts/Act1';
import { Assumptions, Needs, Solving } from './layouts/Act2';
import { Approach, Close, Flow, Iterations, Metrics, Screens, UserFlow } from './layouts/Act3';
import { Climax } from './layouts/Climax';
import type { Mode } from './layouts/shared';
import type { Deck, Slide } from './types';

function Layout({ slide, step, mode }: { slide: Slide; step: number; mode: Mode }) {
  switch (slide.kind) {
    case 'cover':
      return <Cover slide={slide} step={step} mode={mode} />;
    case 'statement':
      return <Statement slide={slide} step={step} mode={mode} />;
    case 'personas':
      return <Personas slide={slide} step={step} mode={mode} />;
    case 'proof':
      return <Proof slide={slide} step={step} mode={mode} />;
    case 'solving':
      return <Solving slide={slide} step={step} mode={mode} />;
    case 'assumptions':
      return <Assumptions slide={slide} step={step} mode={mode} />;
    case 'needs':
      return <Needs slide={slide} step={step} mode={mode} />;
    case 'approach':
      return <Approach slide={slide} step={step} mode={mode} />;
    case 'climax':
      return <Climax slide={slide} step={step} mode={mode} />;
    case 'flow':
      return <Flow slide={slide} step={step} mode={mode} />;
    case 'userflow':
      return <UserFlow slide={slide} step={step} mode={mode} />;
    case 'screens':
      return <Screens slide={slide} step={step} mode={mode} />;
    case 'iterations':
      return <Iterations slide={slide} step={step} mode={mode} />;
    case 'metrics':
      return <Metrics slide={slide} step={step} mode={mode} />;
    case 'close':
      return <Close slide={slide} step={step} mode={mode} />;
  }
}

/** Tick marks for where you are in the deck: past, now, still to come. */
function Ticks({ index, total }: { index: number; total: number }) {
  return (
    <span className="ticks" aria-hidden>
      {Array.from({ length: total }, (_, i) => (
        <i key={i} data-state={i < index ? 'past' : i === index ? 'now' : 'next'} />
      ))}
    </span>
  );
}

/** One 1920×1080 slide. The cover and close carry the disclaimer themselves; every other slide has the footer. */
export function SlideView({
  slide,
  step,
  mode,
  index,
  total,
  deck,
}: {
  slide: Slide;
  step: number;
  mode: Mode;
  index: number;
  total: number;
  deck: Pick<Deck, 'footer' | 'acts'>;
}) {
  return (
    <section
      className={`slide slide--${slide.kind}`}
      data-mode={mode}
      data-theme={slide.theme ?? 'light'}
      aria-label={`Slide ${index + 1} of ${total}: ${slide.title}`}
    >
      <Layout slide={slide} step={step} mode={mode} />
      {slide.kind !== 'cover' && slide.kind !== 'close' && (
        <footer className="foot">
          <span className="foot__num">{String(index + 1).padStart(2, '0')}</span>
          <span className="foot__act">{deck.acts[slide.act]}</span>
          <span className="foot__title">{slide.title}</span>
          <span className="foot__note">{deck.footer}</span>
          <Ticks index={index} total={total} />
        </footer>
      )}
    </section>
  );
}
