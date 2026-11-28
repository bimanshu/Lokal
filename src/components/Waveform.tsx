// Voice waveform. Bars breathe while `active`, rest as a flat line otherwise.

const HEIGHTS = [0.35, 0.6, 0.9, 0.55, 1, 0.7, 0.45, 0.85, 0.6, 0.95, 0.5, 0.75, 0.4, 0.8, 0.55, 0.3];

export function Waveform({
  active,
  bars = 16,
  className = '',
}: {
  active: boolean;
  bars?: number;
  className?: string;
}) {
  return (
    <div className={`wave ${className}`} data-active={active} aria-hidden>
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          style={{
            ['--h' as string]: HEIGHTS[i % HEIGHTS.length],
            ['--d' as string]: `${(i * 97) % 600}ms`,
          }}
        />
      ))}
    </div>
  );
}
