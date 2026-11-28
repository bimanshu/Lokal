import { useEffect, useRef, useState } from 'react';
import { assetUrl, useAudioExists } from '../lib/assets';
import { Pause, Play } from './Icons';

/** Round play button for a voice clip. Renders nothing if the clip isn't in /public. */
export function PlayButton({
  src,
  label,
  className = '',
  disabled = false,
}: {
  src?: string;
  label: string;
  className?: string;
  disabled?: boolean;
}) {
  const exists = useAudioExists(disabled ? undefined : src);
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    return () => {
      audio.current?.pause();
    };
  }, []);

  if (!exists || !src) return null;

  const toggle = () => {
    if (!audio.current) {
      audio.current = new Audio(assetUrl(src));
      audio.current.addEventListener('ended', () => setPlaying(false));
      audio.current.addEventListener('pause', () => setPlaying(false));
      audio.current.addEventListener('play', () => setPlaying(true));
    }
    const a = audio.current;
    if (a.paused) {
      a.currentTime = 0;
      void a.play();
    } else {
      a.pause();
    }
  };

  return (
    <button
      type="button"
      className={`play ${className}`}
      data-playing={playing}
      aria-label={playing ? `Pause ${label}` : `Play ${label}`}
      onClick={(e) => {
        e.stopPropagation();
        // a mouse click shouldn't leave focus here, or Space would replay instead of advancing
        if (e.detail > 0) e.currentTarget.blur();
        toggle();
      }}
    >
      {playing ? <Pause size={40} /> : <Play size={40} />}
    </button>
  );
}
