// Small hand-made line icons. Thick, round strokes to sit beside sticker-style art.

type IconProps = { className?: string; size?: number };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
});

/** A job post covered in squiggles: text you can't read. */
export function ReadIcon({ className, size = 48 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <rect x="10" y="6" width="28" height="36" rx="6" />
      <path d="M16 16c2-2 4 2 6 0s4 2 6 0 4 2 4 0" />
      <path d="M16 24c2-2 4 2 6 0s4 2 6 0 4 2 4 0" />
      <path d="M16 32c2-2 4 2 6 0" />
    </svg>
  );
}

/** A shield with a question in it. */
export function TrustIcon({ className, size = 48 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M24 5l15 6v11c0 10-6.5 17-15 21-8.5-4-15-11-15-21V11z" />
      <path d="M20 19.5a4 4 0 1 1 5.5 3.7c-1 .5-1.5 1.3-1.5 2.3v1" />
      <circle cx="24" cy="32" r="0.6" fill="currentColor" />
    </svg>
  );
}

/** A skyline, far from home. */
export function CityIcon({ className, size = 48 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M5 42h38" />
      <path d="M9 42V22h10v20" />
      <path d="M19 42V10h12v32" />
      <path d="M31 42V18h8v24" />
      <path d="M24 16v2M24 23v2M24 30v2M14 28v2M35 25v2" />
    </svg>
  );
}

/** A friend passing on word of a job: one person, one small speech bubble. */
export function FriendIcon({ className, size = 48 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="17" cy="17" r="6.5" />
      <path d="M5 42c0-7.5 5.4-13 12-13s12 5.5 12 13" />
      <path d="M30 6h11a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-6l-4 4v-4a3 3 0 0 1-4-3V9a3 3 0 0 1 3-3z" />
      <path d="M33.5 12h4" />
    </svg>
  );
}

export function ArrowRight({ className, size = 48 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M6 24h34" />
      <path d="M29 13l11 11-11 11" />
    </svg>
  );
}

export function Check({ className, size = 48 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={5} className={className}>
      <path d="M11 25l9 9 17-19" />
    </svg>
  );
}

export function Pin({ className, size = 48 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M24 43s13-12.5 13-23a13 13 0 0 0-26 0c0 10.5 13 23 13 23z" />
      <circle cx="24" cy="20" r="4.5" />
    </svg>
  );
}

export function Clock({ className, size = 48 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="24" cy="24" r="17" />
      <path d="M24 14v10l7 5" />
    </svg>
  );
}

export function Mic({ className, size = 48 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <rect x="17" y="5" width="14" height="24" rx="7" />
      <path d="M10 22a14 14 0 0 0 28 0" />
      <path d="M24 36v7" />
    </svg>
  );
}

export function Play({ className, size = 48 }: IconProps) {
  return (
    <svg {...base(size)} fill="currentColor" strokeWidth={3} className={className}>
      <path d="M17 11.5v25a2 2 0 0 0 3 1.7l20-12.5a2 2 0 0 0 0-3.4L20 9.8a2 2 0 0 0-3 1.7z" />
    </svg>
  );
}

export function Pause({ className, size = 48 }: IconProps) {
  return (
    <svg {...base(size)} fill="currentColor" strokeWidth={3} className={className}>
      <rect x="13" y="10" width="7" height="28" rx="2" />
      <rect x="28" y="10" width="7" height="28" rx="2" />
    </svg>
  );
}

export function ChevronUp({ className, size = 48 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M12 30l12-12 12 12" />
    </svg>
  );
}

/** The Saathi mark: a speech bubble with three dots, someone talking. */
export function Mark({
  className,
  size = 64,
  fill = 'var(--accent)',
  dot = 'var(--ink)',
}: IconProps & { fill?: string; dot?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden>
      <path
        fill={fill}
        d="M14 6h36a10 10 0 0 1 10 10v22a10 10 0 0 1-10 10H26l-12 10v-10a10 10 0 0 1-10-10V16A10 10 0 0 1 14 6z"
      />
      <circle cx="22" cy="27" r="4" fill={dot} />
      <circle cx="32" cy="27" r="4" fill={dot} />
      <circle cx="42" cy="27" r="4" fill={dot} />
    </svg>
  );
}
