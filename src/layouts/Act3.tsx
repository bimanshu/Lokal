import { Asset } from '../components/Asset';
import { Steps } from '../components/Brand';
import { Bi, Build, Eyebrow, pad, Rows, rise } from '../components/Bits';
import { PhoneFrame } from '../components/PhoneFrame';
import { PlayButton } from '../components/PlayButton';
import { Rich } from '../components/Rich';
import { keepHyphens } from '../lib/typo';
import type {
  ApproachSlide,
  CloseSlide,
  FlowSlide,
  FlowStep,
  IterationsSlide,
  MetricsSlide,
  Screen,
  ScreensSlide,
  UserFlowNode,
  UserFlowNodeId,
  UserFlowSlide,
} from '../types';
import type { LayoutProps } from './shared';

export function Approach({ slide, mode }: LayoutProps<ApproachSlide>) {
  // one sentence per line
  const lines = slide.headline.split(/(?<=[.!?]\*?)\s+/);
  return (
    <div className="approach">
      <div className="approach__text">
        {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
        <h1 className="headline rise" style={rise(0)}>
          {lines.map((line) => (
            <span className="line" key={line}>
              <Rich text={line} />
            </span>
          ))}
        </h1>
        <ul className="pills rise" style={rise(1)}>
          {slide.chips.map((c) => (
            <li className="pill pill--outline" key={c}>
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div className="approach__guides">
        {slide.guides.map((g, i) => (
          <figure className={`guide guide--${g.color} rise`} style={rise(2 + i)} key={g.name}>
            <div className="tile guide__tile" style={{ background: `var(--${g.color})` }}>
              <Asset src={g.image} alt={`${g.name}, illustrated guide`} className="guide__art" />
            </div>
            <figcaption className="guide__caption">
              <PlayButton
                src={g.audio}
                label={`${g.name} saying hello`}
                disabled={mode === 'static'}
                className={`play--${g.color}`}
              />
              <span className="guide__label">
                <span className="guide__name">{g.name}</span>
                <span className="label">{g.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function Node({ step, className = '' }: { step: FlowStep; className?: string }) {
  return (
    <div className={`node ${className}`}>
      {step.hi ? (
        <Bi text={step.hi} className="node__bi" />
      ) : (
        <span className="node__title">{keepHyphens(step.title)}</span>
      )}
      {step.sub && <span className="node__sub">{step.sub}</span>}
    </div>
  );
}

export function Flow({ slide, step }: LayoutProps<FlowSlide>) {
  const linked = step >= 1;
  const { employer, seeker, links } = slide;
  const leadColumn = links.find((l) => l.key)?.column;
  return (
    <div className="flow" data-linked={linked}>
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline rise" style={rise(0)}>
        <Rich text={slide.headline} />
      </h1>
      <div className="lanes">
        <section className="lane rise" style={rise(1)}>
          <h2 className="label">{employer.label}</h2>
          <ol className="lane__steps">
            {employer.steps.map((s, i) => {
              const next = employer.steps[i + 1];
              return (
                <li
                  key={s.title}
                  style={{ gridColumn: s.column }}
                  data-arrow={Boolean(next && next.column === s.column + 1)}
                >
                  <Node step={s} className={s.column === leadColumn ? 'node--lead' : ''} />
                </li>
              );
            })}
          </ol>
        </section>

        <div className="lanes__link" aria-hidden>
          {links.map((l) => (
            <Build
              step={step}
              at={l.key ? 1 : 0}
              className={`link link--${l.direction}${l.key ? ' link--key' : ''}`}
              style={{ gridColumn: l.column }}
              key={l.column}
            >
              <svg viewBox="0 0 40 120" preserveAspectRatio="none">
                {l.direction === 'up' ? (
                  <>
                    <path className="link__line" d="M20 116V14" />
                    <path className="link__head" d="M8 26L20 12l12 14" />
                  </>
                ) : (
                  <>
                    <path className="link__line" d="M20 4V106" />
                    <path className="link__head" d="M8 94l12 14 12-14" />
                  </>
                )}
              </svg>
            </Build>
          ))}
        </div>

        <section className="lane rise" style={rise(2)}>
          <h2 className="label">{seeker.label}</h2>
          <ol className="lane__steps">
            {seeker.steps.map((s, i) => (
              <li key={s.title} data-arrow={i < seeker.steps.length - 1}>
                <Node step={s} className={s.accent ? 'node--haan' : ''} />
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}

// ── The user flow ──────────────────────────────────────────────────────────
// A fixed diagram in stage pixels (the stage never changes size), so every box
// has a set place and the arrows are drawn between known edges. Words come from
// slides.ts; only the geometry lives here.

type Pt = [number, number];
type Box = { x: number; y: number; w: number };

const UF = { w: 1752, h: 704, rowH: 108, topRail: 60, bottomRail: 668, rightRail: 1740 };
const ROWS = [84, 232, 380, 528];
const COL = {
  meet: { x: 0, w: 310 },
  meetSide: { x: 354, w: 202 },
  find: { x: 598, w: 300 },
  haan: { x: 1196, w: 360 },
};
const STAGE_X = [0, 598, 1196];

const BOXES: Record<UserFlowNodeId, Box> = {
  welcome: { ...COL.meet, y: ROWS[0] },
  guideOff: { ...COL.meetSide, y: ROWS[0] },
  gender: { ...COL.meet, y: ROWS[1] },
  pickGuide: { ...COL.meetSide, y: ROWS[1] },
  nameAge: { ...COL.meet, y: ROWS[2] },
  under18: { ...COL.meetSide, y: ROWS[2] },
  workPlaces: { ...COL.meet, y: ROWS[3] },
  shelf: { ...COL.find, y: ROWS[0] },
  card: { ...COL.find, y: ROWS[1] },
  end: { ...COL.find, y: ROWS[2] },
  signin: { ...COL.haan, y: ROWS[0] },
  congrats: { ...COL.haan, y: ROWS[1] },
  reach: { ...COL.haan, y: ROWS[2] },
  proof: { ...COL.haan, y: ROWS[3] },
};

const cx = (id: UserFlowNodeId) => BOXES[id].x + BOXES[id].w / 2;
const cy = (id: UserFlowNodeId) => BOXES[id].y + UF.rowH / 2;
const left = (id: UserFlowNodeId) => BOXES[id].x;
const right = (id: UserFlowNodeId) => BOXES[id].x + BOXES[id].w;
const top = (id: UserFlowNodeId) => BOXES[id].y;
const bottom = (id: UserFlowNodeId) => BOXES[id].y + UF.rowH;

/** A path through right-angle turns, with each corner rounded. */
function route(pts: Pt[], r = 14): string {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const d1 = Math.hypot(x1 - x0, y1 - y0);
    const d2 = Math.hypot(x2 - x1, y2 - y1);
    const rr = Math.min(r, d1 / 2, d2 / 2);
    const a: Pt = [x1 - ((x1 - x0) / d1) * rr, y1 - ((y1 - y0) / d1) * rr];
    const b: Pt = [x1 + ((x2 - x1) / d2) * rr, y1 + ((y2 - y1) / d2) * rr];
    d += ` L${a[0]} ${a[1]} Q${x1} ${y1} ${b[0]} ${b[1]}`;
  }
  const end = pts[pts.length - 1];
  return `${d} L${end[0]} ${end[1]}`;
}

/** An open chevron at the end of the last segment. */
function arrowHead(from: Pt, to: Pt, size = 11): string {
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const [ux, uy] = [(to[0] - from[0]) / len, (to[1] - from[1]) / len];
  const [px, py] = [-uy, ux];
  const bx = to[0] - ux * size;
  const by = to[1] - uy * size;
  return `M${bx + px * size * 0.8} ${by + py * size * 0.8} L${to[0]} ${to[1]} L${bx - px * size * 0.8} ${by - py * size * 0.8}`;
}

type EdgeKind = 'main' | 'haan' | 'loop';

function Edge({
  pts,
  kind = 'main',
  head = true,
  group,
  d,
}: {
  pts: Pt[];
  kind?: EdgeKind;
  head?: boolean;
  /** Which spotlight keeps this edge lit. */
  group?: UserFlowNodeId;
  /** A hand-drawn path instead of `pts` (the head still follows the last two points). */
  d?: string;
}) {
  return (
    <g className={`uf-edge uf-edge--${kind}`} data-group={group}>
      <path className="uf-edge__line" d={d ?? route(pts)} />
      {head && <path className="uf-edge__head" d={arrowHead(pts[pts.length - 2], pts[pts.length - 1])} />}
    </g>
  );
}

function EdgeLabel({
  x,
  y,
  text,
  align = 'start',
  width,
  group,
}: {
  x: number;
  y: number;
  text: string;
  align?: 'start' | 'end' | 'center';
  width?: number;
  /** Which spotlight keeps this label lit. */
  group?: UserFlowNodeId;
}) {
  const shift = align === 'end' ? '-100%' : align === 'center' ? '-50%' : '0';
  return (
    <span
      className="uf-label"
      data-group={group}
      data-wrap={Boolean(width)}
      style={{ left: x, top: y, width, translate: `${shift} 0`, textAlign: align }}
    >
      <Rich text={text} />
    </span>
  );
}

/** Colour the guides' names in their own colours. */
function GuideNames({ text }: { text: string }) {
  return (
    <>
      {text.split(/(Lakshmi|Gopal)/).map((part, i) =>
        part === 'Lakshmi' || part === 'Gopal' ? (
          <span className={`uf-guide uf-guide--${part.toLowerCase()}`} key={i}>
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

function FlowBox({ id, node, lit }: { id: UserFlowNodeId; node: UserFlowNode; lit: boolean }) {
  const b = BOXES[id];
  return (
    <div
      className="uf-node"
      data-id={id}
      data-dashed={Boolean(node.dashed)}
      data-lit={lit}
      style={{ left: b.x, top: b.y, width: b.w, height: UF.rowH }}
    >
      {node.tag && <span className="uf-node__tag">{node.tag}</span>}
      {node.progress && (
        <span className="uf-node__progress" aria-label={`Questions ${node.progress[0]} to ${node.progress[1]} of 4`}>
          {[1, 2, 3, 4].map((n) => (
            <i key={n} data-on={n >= node.progress![0] && n <= node.progress![1]} />
          ))}
        </span>
      )}
      {node.kicker && <span className="uf-node__kicker">{node.kicker}</span>}
      <span className="uf-node__head">
        {node.avatar && <Asset src={node.avatar} alt="" shape="circle" className="uf-node__avatar" />}
        <span className="uf-node__title">{node.title}</span>
      </span>
      {node.sub && (
        <span className="uf-node__sub">
          <GuideNames text={node.sub} />
        </span>
      )}
    </div>
  );
}

export function UserFlow({ slide, step, mode }: LayoutProps<UserFlowSlide>) {
  const { nodes, labels, spotlights = [] } = slide;
  const isStatic = mode === 'static';
  // Live: each build step spotlights one new box. Print and grid: both lit, nothing dimmed.
  const spot = !isStatic && step >= 1 ? spotlights[step - 1] : undefined;
  const litIds = isStatic ? spotlights.map((s) => s.node) : spot ? [spot.node] : [];

  const haanY = cy('card');
  const junctionX = 1160;
  const findMid = cx('shelf');

  return (
    <div className="uflow" data-spot={spot?.node ?? 'none'}>
      <div className="uflow__head">
        {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
        <h1 className="headline rise" style={rise(0)}>
          <Rich text={slide.headline} />
        </h1>
        <div className="uflow__callouts" aria-live="polite">
          {spotlights.map((s, i) => (
            <p
              className="pill pill--outline build uflow__callout"
              data-on={!isStatic && step === i + 1}
              aria-hidden={isStatic || step !== i + 1}
              key={s.node}
            >
              <Rich text={s.line} />
            </p>
          ))}
        </div>
      </div>

      <div className="uf rise" style={{ ...rise(1), width: UF.w, height: UF.h }}>
        {slide.stages.map((label, i) => (
          <h2 className="label uf-stage" style={{ left: STAGE_X[i] }} key={label}>
            <span className="num">{pad(i + 1)}</span>
            {label}
          </h2>
        ))}

        <svg className="uf-edges" viewBox={`0 0 ${UF.w} ${UF.h}`} width={UF.w} height={UF.h} aria-hidden>
          {/* 01 · Meet your guide */}
          <Edge pts={[[cx('welcome'), bottom('welcome')], [cx('welcome'), top('gender')]]} />
          <Edge pts={[[right('gender'), cy('gender')], [left('pickGuide'), cy('gender')]]} kind="loop" />
          <Edge
            pts={[[cx('pickGuide'), bottom('pickGuide')], [cx('pickGuide'), 360], [cx('gender'), 360]]}
            kind="loop"
            head={false}
          />
          <Edge pts={[[cx('gender'), bottom('gender')], [cx('gender'), top('nameAge')]]} />
          <Edge pts={[[right('nameAge'), cy('nameAge') - 12], [left('under18'), cy('nameAge') - 12]]} kind="loop" />
          <Edge pts={[[left('under18'), cy('nameAge') + 12], [right('nameAge'), cy('nameAge') + 12]]} kind="loop" />
          <Edge pts={[[cx('nameAge'), bottom('nameAge')], [cx('nameAge'), top('workPlaces')]]} />
          <Edge
            pts={[
              [right('workPlaces'), cy('workPlaces')],
              [576, cy('workPlaces')],
              [576, cy('shelf')],
              [left('shelf'), cy('shelf')],
            ]}
          />

          {/* 02 · Find a job */}
          <Edge pts={[[findMid + 30, bottom('shelf')], [findMid + 30, top('card')]]} />
          <Edge pts={[[findMid - 30, top('card')], [findMid - 30, bottom('shelf')]]} />
          <Edge
            pts={[[right('card') + 14, 332], [right('card'), 332]]}
            d={`M${right('card')} 306 H${right('card') + 16} Q${right('card') + 28} 306 ${right('card') + 28} 319 Q${right('card') + 28} 332 ${right('card') + 16} 332 H${right('card')}`}
            kind="loop"
          />
          <Edge pts={[[cx('card'), bottom('card')], [cx('card'), top('end')]]} />
          <Edge
            pts={[
              [cx('end'), bottom('end')],
              [cx('end'), UF.bottomRail],
              [cx('workPlaces'), UF.bottomRail],
              [cx('workPlaces'), bottom('workPlaces')],
            ]}
            kind="loop"
          />

          {/* 03 · Say Haan */}
          <Edge pts={[[right('card'), haanY], [left('congrats'), haanY]]} kind="haan" group="signin" />
          <Edge
            pts={[[junctionX, haanY], [junctionX, cy('signin')], [left('signin'), cy('signin')]]}
            kind="haan"
            group="signin"
          />
          <Edge pts={[[cx('signin'), bottom('signin')], [cx('signin'), top('congrats')]]} group="signin" />
          <Edge pts={[[cx('congrats'), bottom('congrats')], [cx('congrats'), top('reach')]]} />
          <Edge pts={[[cx('reach'), bottom('reach')], [cx('reach'), top('proof')]]} />
          <Edge
            pts={[
              [right('congrats'), cy('congrats')],
              [1608, cy('congrats')],
              [1608, cy('proof')],
              [right('proof'), cy('proof')],
            ]}
            kind="loop"
          />
          <Edge
            pts={[
              [cx('proof'), bottom('proof')],
              [cx('proof'), UF.bottomRail],
              [UF.rightRail, UF.bottomRail],
              [UF.rightRail, UF.topRail],
              [findMid, UF.topRail],
              [findMid, top('shelf')],
            ]}
            kind="loop"
          />
        </svg>

        {(Object.keys(BOXES) as UserFlowNodeId[]).map((id) => (
          <FlowBox id={id} node={nodes[id]} lit={litIds.includes(id)} key={id} />
        ))}

        <div className="uf-haan" data-group="signin" style={{ left: 1010, top: haanY }}>
          <span lang="hi">{slide.haan.hi}</span>
          {slide.haan.en}
        </div>

        <div className="uf-labels">
          <EdgeLabel x={right('workPlaces') + 16} y={cy('workPlaces') - 34} text={labels.seeJobs} />
          <EdgeLabel x={findMid + 44} y={bottom('shelf') + 7} text={labels.tapCard} />
          <EdgeLabel x={findMid - 44} y={bottom('shelf') + 7} text={labels.back} align="end" />
          <EdgeLabel x={right('card') + 40} y={318} text={labels.nextCard} width={186} />
          <EdgeLabel x={junctionX - 12} y={cy('signin') + 30} text={labels.firstHaan} align="end" group="signin" />
          <EdgeLabel x={cx('congrats') + 14} y={bottom('congrats') + 7} text={labels.firstTime} />
          <EdgeLabel x={1620} y={cy('reach') - 16} text={labels.laterHaans} />
          <EdgeLabel x={(cx('workPlaces') + cx('end')) / 2} y={UF.bottomRail + 8} text={labels.changeLoop} align="center" />
          <EdgeLabel x={(cx('proof') + UF.rightRail) / 2} y={UF.bottomRail + 8} text={labels.backToShelf} align="center" />
        </div>
      </div>
    </div>
  );
}

function AvatarGrid({ avatars }: { avatars: NonNullable<Screen['avatarGrid']> }) {
  return (
    <div className="avatars">
      {avatars.map((a) => (
        <div className="avatars__item" data-selected={Boolean(a.selected)} key={a.name}>
          <Asset src={a.image} alt={a.name} shape="circle" className="avatars__face" />
          <span className="avatars__name">{a.name}</span>
        </div>
      ))}
    </div>
  );
}

export function Screens({ slide, step }: LayoutProps<ScreensSlide>) {
  const many = slide.screens.length > 4;
  const focus = step >= 1;
  const highlight = slide.highlight ?? [];
  return (
    <div className={`screens ${many ? 'screens--grid' : 'screens--row'}`} data-focus={focus}>
      <div className="screens__head">
        {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
        <h1 className="headline rise" style={rise(0)}>
          <Rich text={slide.headline} />
        </h1>
      </div>
      <ol className="screens__frames">
        {slide.screens.map((s, i) => (
          <li
            className="frame rise"
            style={rise(1 + (many ? i * 0.4 : i))}
            data-highlight={highlight.includes(i + 1)}
            key={s.file}
          >
            <div className="frame__lift">
              <PhoneFrame width={many ? 158 : 300}>
                {s.avatarGrid ? (
                  <AvatarGrid avatars={s.avatarGrid} />
                ) : (
                  <Asset src={s.file} alt={s.caption} fit="cover" shape="screen" />
                )}
              </PhoneFrame>
            </div>
            <p className="frame__caption">
              <span className="num">{pad(i + 1)}</span>
              {s.caption}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** What changed after building it: each change as a before → after pair of phones. */
export function Iterations({ slide }: LayoutProps<IterationsSlide>) {
  // Phones get narrower as more changes share the row.
  const n = slide.items.length;
  const phone = n > 4 ? 136 : n === 3 ? 220 : 180;
  return (
    <div className="iterations">
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline rise" style={rise(0)}>
        <Rich text={slide.headline} />
      </h1>
      <ol className="iterations__items" style={{ ['--n' as string]: n }}>
        {slide.items.map((it, i) => (
          <li className="iteration rise" style={rise(1 + i * 0.6)} key={it.num}>
            <p className="iteration__title">
              <span className="num">{it.num}</span>
              {it.title}
            </p>
            <div className="iteration__pair">
              <figure className="iteration__shot">
                <PhoneFrame width={phone}>
                  <Asset src={it.before} alt={`${it.title}: before`} fit="cover" shape="screen" />
                </PhoneFrame>
                <figcaption className="label">Before</figcaption>
              </figure>
              <span className="iteration__arrow" aria-hidden>
                →
              </span>
              <figure className="iteration__shot">
                <PhoneFrame width={phone}>
                  <Asset src={it.after} alt={`${it.title}: after`} fit="cover" shape="screen" />
                </PhoneFrame>
                <figcaption className="label iteration__after">After</figcaption>
              </figure>
            </div>
            <p className="iteration__why">
              <Rich text={it.why} />
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Metrics({ slide }: LayoutProps<MetricsSlide>) {
  return (
    <div className="metrics">
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline rise" style={rise(0)}>
        <Rich text={slide.headline} />
      </h1>
      <div className="metrics__cols" style={{ ['--n' as string]: slide.columns.length }}>
        {slide.columns.map((c, i) => (
          <section
            className={`metric ${c.tone === 'guard' ? 'metric--guard' : ''} rise`}
            style={rise(1 + i)}
            key={c.label}
          >
            <h2 className="label">{c.label}</h2>
            <ul className="list">
              {c.items.map((t) => (
                <li key={t}>
                  <Rich text={t} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="pill pill--outline rise" style={rise(4)}>
        <Rich text={slide.support} />
      </p>
    </div>
  );
}

export function Close({ slide }: LayoutProps<CloseSlide>) {
  return (
    <div className="close">
      <p className="pill pill--outline close__disclaimer rise" style={rise(0)}>
        {slide.disclaimer}
      </p>
      <div className="close__title">
        <h1 className="display rise" style={rise(0)} lang="hi">
          {slide.thanks.hi}
        </h1>
        <p className="display rise" style={rise(1)}>
          <Rich text={`*${slide.thanks.en}*`} />
        </p>
      </div>
      <Rows rows={slide.contact} className="close__rows rise" style={rise(2)} />
      <Steps className="close__steps rise" />
      {slide.guides.map((g, i) => (
        <Asset
          key={g.name}
          src={g.image}
          alt={`${g.name} waving`}
          className={`close__guide close__guide--${i} rise`}
          style={rise(3 + i)}
        />
      ))}
    </div>
  );
}
