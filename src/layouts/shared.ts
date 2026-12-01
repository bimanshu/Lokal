import type { Slide } from '../types';

/** "live" animates and plays audio; "static" shows every build step at once (print, grid). */
export type Mode = 'live' | 'static';

export type LayoutProps<S extends Slide> = {
  slide: S;
  step: number;
  mode: Mode;
};

/** The last build step on a slide. Step 0 is what you see when you arrive. */
export function maxStep(slide: Slide): number {
  switch (slide.kind) {
    case 'proof':
      // step 0 shows the first number, then one per step, then the kicker
      return slide.stats.length;
    case 'climax':
      // step 0 is the empty scene, then one bubble per step, then the job card
      return slide.lines.length + 1;
    case 'flow':
      return 1;
    case 'userflow':
      // step 0 is the whole flow, then one spotlight per box, if any
      return slide.spotlights?.length ?? 0;
    case 'screens':
      return slide.highlight?.length ? 1 : 0;
    default:
      return 0;
  }
}
