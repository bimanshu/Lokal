import { Cover, Personas, Proof, Statement } from './layouts/Act1';
import { Assumptions, Needs, Solving } from './layouts/Act2';
import { Approach, Close, Flow, Metrics, Screens } from './layouts/Act3';
import { Climax } from './layouts/Climax';
import type { Mode } from './layouts/shared';
import type { Slide } from './types';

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
    case 'screens':
      return <Screens slide={slide} step={step} mode={mode} />;
    case 'metrics':
      return <Metrics slide={slide} step={step} mode={mode} />;
    case 'close':
      return <Close slide={slide} step={step} mode={mode} />;
  }
}

/** One 1920×1080 slide, with the concept footer on every slide except the cover. */
export function SlideView({
  slide,
  step,
  mode,
  index,
  total,
  footer,
}: {
  slide: Slide;
  step: number;
  mode: Mode;
  index: number;
  total: number;
  footer: string;
}) {
  return (
    <section
      className={`slide slide--${slide.kind}`}
      data-mode={mode}
      aria-label={`Slide ${index + 1} of ${total}: ${slide.title}`}
    >
      <Layout slide={slide} step={step} mode={mode} />
      {slide.kind !== 'cover' && (
        <footer className="slide__footer">
          <span>{footer}</span>
          <span className="slide__num">
            {index + 1} / {total}
          </span>
        </footer>
      )}
    </section>
  );
}
