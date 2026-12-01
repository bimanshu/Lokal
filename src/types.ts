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
  /** A line straight under the headline. */
  subline?: string;
  support?: string;
  /** The owner's own words, shown word for word; *emphasis* marks the key words. A blank line starts a new paragraph. */
  paragraph?: string;
  /** Source line for any numbers in the paragraph. */
  source?: string;
};

export type PersonasSlide = Base & {
  kind: 'personas';
  headline: string;
  people: { name: string; image: AssetPath; tags: string[] }[];
};

export type ProofStat = { figure: string; caption: string; source: string };

export type ProofSlide = Base & {
  kind: 'proof';
  /** Shown one per build step, in order. */
  stats: ProofStat[];
  /** Appears after the last number. Treated as the slide's headline. */
  headline: string;
};

export type SolvingSlide = Base & {
  kind: 'solving';
  headline: string;
  rows: { icon: 'read' | 'trust' | 'city' | 'friend'; problem: string; answer: string }[];
  support: string;
  /**
   * `blurred`: the answers are blurred, to talk through the problems first.
   * `reveal`: the slide after it; nothing re-enters, only the answers come into focus.
   */
  answers?: 'blurred' | 'reveal';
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
  /** The button on the photo that opens the next job. */
  next: string;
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

export type FlowStep = {
  title: string;
  sub?: string;
  hi?: Bilingual;
  /** Fill the node in the accent colour (the Haan). */
  accent?: boolean;
};

/** A hand-off between the lanes, in a column (1-based). `up` runs seeker → employer. */
export type FlowLink = {
  column: number;
  direction: 'up' | 'down';
  /** The one that makes the point: drawn in orange on the build step, and it highlights the employer step it reaches. */
  key?: boolean;
};

export type FlowSlide = Base & {
  kind: 'flow';
  headline: string;
  employer: { label: string; steps: (FlowStep & { column: number })[] };
  seeker: { label: string; steps: FlowStep[] };
  /** Seeker steps take columns 1, 2, 3… in order; employer steps name their column. */
  links: FlowLink[];
};

/** One box in the seeker's user flow. Where it sits is fixed by the layout; the words live here. */
export type UserFlowNode = {
  title: string;
  sub?: string;
  /** A small line above the title: the condition that leads here, e.g. "Under 18". */
  kicker?: string;
  /** A small black tag on the top edge, e.g. "New". */
  tag?: string;
  /** Which of the four "about you" questions this box covers, e.g. [1, 2]. */
  progress?: [number, number];
  /** Dashed outline: optional, or available from any screen. */
  dashed?: boolean;
  /** A small round face beside the title. */
  avatar?: AssetPath;
};

export type UserFlowNodeId =
  | 'welcome'
  | 'guideOff'
  | 'gender'
  | 'pickGuide'
  | 'nameAge'
  | 'under18'
  | 'workPlaces'
  | 'shelf'
  | 'card'
  | 'end'
  | 'signin'
  | 'congrats'
  | 'reach'
  | 'proof';

export type UserFlowSlide = Base & {
  kind: 'userflow';
  headline: string;
  /** The three stops, left to right. */
  stages: [string, string, string];
  nodes: Record<UserFlowNodeId, UserFlowNode>;
  /** The Haan on the arrow out of the job card. */
  haan: Bilingual;
  /** Words on the arrows. */
  labels: {
    seeJobs: string;
    tapCard: string;
    back: string;
    nextCard: string;
    firstHaan: string;
    firstTime: string;
    laterHaans: string;
    changeLoop: string;
    backToShelf: string;
  };
  /** Build steps 1 and 2: each spotlights one new box and shows its line by the headline. */
  spotlights: [{ node: UserFlowNodeId; line: string }, { node: UserFlowNodeId; line: string }];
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

/** One design change, shown as a before and after pair of phone screens. */
export type Iteration = {
  /** The iteration's number in case-study/ITERATIONS.md, e.g. "01" or "04 · 09". */
  num: string;
  title: string;
  before: AssetPath;
  after: AssetPath;
  /** One short line: why it changed. */
  why: string;
};

export type IterationsSlide = Base & {
  kind: 'iterations';
  headline: string;
  items: Iteration[];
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
  | ProofSlide
  | SolvingSlide
  | AssumptionsSlide
  | NeedsSlide
  | ApproachSlide
  | ClimaxSlide
  | FlowSlide
  | UserFlowSlide
  | ScreensSlide
  | IterationsSlide
  | MetricsSlide
  | CloseSlide;

export type Deck = {
  title: string;
  footer: string;
  acts: Record<1 | 2 | 3, string>;
  slides: Slide[];
};
