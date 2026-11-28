// Shapes for the copy in slides.ts. Components read these; copy lives only in slides.ts.

/** Hindi in Devanagari plus the small English line shown under it. */
export type Bilingual = { hi: string; en: string };

/** A path inside /public, e.g. "illustrations/lakshmi.png". */
export type AssetPath = string;

/** A label and value on one hairline row, like a spec sheet. */
export type Row = { label: string; value: string };

type Base = {
  /** Short name for the footer, the grid view and the notes panel. */
  title: string;
  act: 1 | 2 | 3;
  /** Speaker notes, shown with N. Use blank lines between paragraphs. */
  notes: string;
  /** Small uppercase label above the headline. */
  eyebrow?: string;
  /** Dark slides swap the page and ink colours. */
  theme?: 'light' | 'dark';
};

export type CoverSlide = Base & {
  kind: 'cover';
  headline: string;
  tagline: Bilingual;
  line: string;
  byline: string;
  /** Shown as an outline pill, top right. */
  disclaimer: string;
};

export type StatementSlide = Base & {
  kind: 'statement';
  headline: string;
  support: string;
  /** The story in a few numbered beats; each one is proved on a later slide. */
  beats?: { label: string; text: string }[];
};

export type PersonasSlide = Base & {
  kind: 'personas';
  headline: string;
  people: { name: string; image: AssetPath; tags: string[] }[];
};

/** One bar. `value` sets the length against the chart's `max`; `display` is the printed label. */
export type Bar = {
  label: string;
  value: number;
  display: string;
  note?: string;
  /** Context, drawn in grey. Bars without it carry the point, in the accent colour. */
  muted?: boolean;
};

export type Chart = {
  title: string;
  /** "bars" run left to right from one baseline; "columns" rise from the floor. */
  orientation: 'bars' | 'columns';
  max: number;
  bars: Bar[];
  source: string;
};

export type ChartSlide = Base & {
  kind: 'chart';
  headline: string;
  support?: string;
  /** A single big number shown beside the chart. */
  stat?: { figure: string; caption: string; source: string };
  charts: Chart[];
};

export type SolvingSlide = Base & {
  kind: 'solving';
  headline: string;
  rows: { icon: 'read' | 'trust' | 'city'; problem: string; answer: string }[];
  support: string;
};

export type AssumptionsSlide = Base & {
  kind: 'assumptions';
  headline: string;
  supported: { label: string; items: string[] };
  toTest: { label: string; items: string[] };
};

export type NeedsSlide = Base & {
  kind: 'needs';
  headline: string;
  cards: { who: string; image: AssetPath; text: string }[];
};

export type Guide = {
  name: string;
  role: string;
  image: AssetPath;
  /** Optional voice clip in /public/audio. The play button hides if it's missing. */
  audio?: AssetPath;
  color: 'lakshmi' | 'gopal';
};

export type ApproachSlide = Base & {
  kind: 'approach';
  headline: string;
  guides: Guide[];
  chips: string[];
};

export type ChatLine = Bilingual & {
  speaker: 'guide' | 'person';
  /** Played when the bubble appears, if the file exists. */
  audio?: AssetPath;
};

export type JobCard = {
  title: string;
  pay: string;
  distance: string;
  hours: string;
  badges: { label: string; tone: 'leaf' | 'lakshmi' }[];
  yes: Bilingual;
  no: Bilingual;
  /** Small "1 of 3" style counter at the top of the reel. */
  counter: string;
};

export type ClimaxSlide = Base & {
  kind: 'climax';
  person: { name: string; image: AssetPath };
  guide: { name: string; image: AssetPath };
  micLabel: Bilingual;
  lines: ChatLine[];
  job: JobCard;
  /** Source line shown with the job card. */
  jobSource: string;
};

export type FlowStep = { title: string; sub?: string; hi?: Bilingual };

export type FlowSlide = Base & {
  kind: 'flow';
  headline: string;
  employer: { label: string; steps: (FlowStep & { column: number })[] };
  seeker: { label: string; steps: FlowStep[] };
  /** Seeker step index that links up to an employer step index. */
  link: { fromSeeker: number; toEmployer: number };
};

export type Screen = {
  file: AssetPath;
  caption: string;
  /** If set, this frame shows a grid of these avatars instead of the screenshot. */
  avatarGrid?: { name: string; image: AssetPath; selected?: boolean }[];
};

export type ScreensSlide = Base & {
  kind: 'screens';
  headline: string;
  screens: Screen[];
  /** 1-based screen numbers that scale up on the build step. */
  highlight?: number[];
};

export type MetricsSlide = Base & {
  kind: 'metrics';
  headline: string;
  columns: { label: string; items: string[]; tone?: 'guard' }[];
  support: string;
};

export type CloseSlide = Base & {
  kind: 'close';
  thanks: Bilingual;
  contact: Row[];
  /** Shown as an outline pill; the close has no footer, so it carries the line itself. */
  disclaimer: string;
  guides: { name: string; image: AssetPath }[];
};

export type Slide =
  | CoverSlide
  | StatementSlide
  | PersonasSlide
  | ChartSlide
  | SolvingSlide
  | AssumptionsSlide
  | NeedsSlide
  | ApproachSlide
  | ClimaxSlide
  | FlowSlide
  | ScreensSlide
  | MetricsSlide
  | CloseSlide;

export type Deck = {
  title: string;
  footer: string;
  acts: Record<1 | 2 | 3, string>;
  slides: Slide[];
};
