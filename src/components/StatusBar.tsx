import { useEffect, useState } from 'react';
import { STORAGE_EVENT, getTotalStorageSize } from '../lib/storage';

interface Props {
  artifactId: string | null;
}

function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

export default function StatusBar({ artifactId }: Props) {
  const [size, setSize] = useState<number>(0);

  useEffect(() => {
    let cancelled = false;
    const refresh = () => {
      getTotalStorageSize()
        .then((s) => {
          if (!cancelled) setSize(s);
        })
        .catch(() => {
          /* db not ready yet, ignore */
        });
    };
    refresh();
    window.addEventListener(STORAGE_EVENT, refresh);
    return () => {
      cancelled = true;
      window.removeEventListener(STORAGE_EVENT, refresh);
    };
  }, []);

  return (
    <footer className="flex h-7 items-center justify-between border-t border-shell-border bg-shell-panel px-3 text-xs text-shell-dim">
      <span>{artifactId ?? 'no artifact loaded'}</span>
      <span>{formatBytes(size)}</span>
    </footer>
  );
}
