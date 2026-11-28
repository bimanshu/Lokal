import { useState, type CSSProperties } from 'react';
import { assetUrl, getImageStatus, setImageStatus } from '../lib/assets';

type Props = {
  /** Path inside /public, e.g. "illustrations/lakshmi.png". */
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  /** How the image sits in its box. Illustrations use contain, screenshots cover. */
  fit?: 'contain' | 'cover';
  /** Placeholder shape: soft card (default) or circle for avatars. */
  shape?: 'card' | 'circle' | 'screen';
};

/**
 * Shows the image if it exists in /public, otherwise a soft placeholder with the
 * expected filename. Never draws stand-in art.
 */
export function Asset({ src, alt, className = '', style, fit = 'contain', shape = 'card' }: Props) {
  const [status, setStatus] = useState(() => getImageStatus(src));

  const update = (next: 'ok' | 'missing') => {
    setImageStatus(src, next);
    setStatus(next);
  };

  return (
    <div className={`asset asset--${shape} ${className}`} style={style} data-status={status}>
      {status !== 'missing' && (
        <img
          src={assetUrl(src)}
          alt={alt}
          draggable={false}
          style={{ objectFit: fit }}
          onLoad={() => update('ok')}
          onError={() => update('missing')}
        />
      )}
      {status === 'missing' && (
        <div className="placeholder" role="img" aria-label={`${alt} (missing ${src})`}>
          <span className="placeholder__name">
            {src.includes('/') && (
              <span className="placeholder__dir">
                {src.slice(0, src.lastIndexOf('/') + 1)}
                <wbr />
              </span>
            )}
            <span className="placeholder__file">{src.slice(src.lastIndexOf('/') + 1)}</span>
          </span>
        </div>
      )}
    </div>
  );
}
