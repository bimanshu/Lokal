import { useEffect, useState } from 'react';

/** Turns "illustrations/lakshmi.png" into a URL that works under any Vite base path. */
export function assetUrl(path: string): string {
  return import.meta.env.BASE_URL + path.replace(/^\/+/, '');
}

type Status = 'unknown' | 'ok' | 'missing';

const imageStatus = new Map<string, Status>();
const audioStatus = new Map<string, Promise<boolean>>();

export function getImageStatus(path: string): Status {
  return imageStatus.get(path) ?? 'unknown';
}

export function setImageStatus(path: string, status: Status) {
  imageStatus.set(path, status);
}

/**
 * Checks whether an audio file exists. The dev server answers unknown paths with
 * index.html, so a 200 isn't enough: the response must also be audio.
 */
function checkAudio(path: string): Promise<boolean> {
  let pending = audioStatus.get(path);
  if (!pending) {
    pending = fetch(assetUrl(path), { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') ?? '';
        return res.ok && (type.startsWith('audio/') || type.includes('mpeg'));
      })
      .catch(() => false);
    audioStatus.set(path, pending);
  }
  return pending;
}

/** True once the audio file is known to exist; false while checking or if it's missing. */
export function useAudioExists(path: string | undefined): boolean {
  const [exists, setExists] = useState(false);
  useEffect(() => {
    if (!path) return;
    let alive = true;
    checkAudio(path).then((ok) => alive && setExists(ok));
    return () => {
      alive = false;
    };
  }, [path]);
  return Boolean(path) && exists;
}

/** Resolves to the subset of paths that exist, in order. */
export function useAudioMap(paths: (string | undefined)[]): Record<string, boolean> {
  const key = paths.filter(Boolean).join('|');
  const [map, setMap] = useState<Record<string, boolean>>({});
  useEffect(() => {
    let alive = true;
    const list = key ? key.split('|') : [];
    Promise.all(list.map((p) => checkAudio(p).then((ok) => [p, ok] as const))).then((pairs) => {
      if (alive) setMap(Object.fromEntries(pairs));
    });
    return () => {
      alive = false;
    };
  }, [key]);
  return map;
}
