import type { CSSProperties, ReactNode } from 'react';

/** A plain phone silhouette in ink, 44px corners, with whatever screen you give it. */
export function PhoneFrame({
  width,
  children,
  className = '',
  style,
}: {
  width: number;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`phone ${className}`}
      style={{ ...style, width, ['--phone-w' as string]: `${width}px` }}
    >
      <div className="phone__screen">{children}</div>
      <span className="phone__island" aria-hidden />
    </div>
  );
}
