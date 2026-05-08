import Database from '@tauri-apps/plugin-sql';

export const STORAGE_EVENT = 'storage-changed';

let dbPromise: ReturnType<typeof Database.load> | null = null;
let currentArtifact: string | null = null;

function getDb() {
  return (dbPromise ??= Database.load('sqlite:storage.db'));
}

function ns(shared: boolean | undefined): string {
  if (shared) return '__shared__';
  if (!currentArtifact) {
    throw new Error(
      'window.storage: no artifact mounted; pass `true` for shared or wait until an artifact is loaded',
    );
  }
  return `art:${currentArtifact}`;
}

export function setCurrentArtifact(id: string | null): void {
  currentArtifact = id;
}

export function getCurrentArtifact(): string | null {
  return currentArtifact;
}

export async function getTotalStorageSize(): Promise<number> {
  const db = await getDb();
  const rows = await db.select<{ s: number | null }[]>(
    'SELECT COALESCE(SUM(LENGTH(value)), 0) AS s FROM kv',
  );
  return rows[0]?.s ?? 0;
}

function emitChanged() {
  window.dispatchEvent(new Event(STORAGE_EVENT));
}

export const storage = {
  async get(key: string, shared?: boolean): Promise<string | null> {
    const db = await getDb();
    const rows = await db.select<{ value: string }[]>(
      'SELECT value FROM kv WHERE namespace = $1 AND key = $2',
      [ns(shared), key],
    );
    return rows[0]?.value ?? null;
  },

  async set(key: string, value: string, shared?: boolean): Promise<void> {
    if (typeof value !== 'string') {
      throw new TypeError('window.storage.set: value must be a string');
    }
    const db = await getDb();
    await db.execute(
      'INSERT INTO kv (namespace, key, value, updated) VALUES ($1, $2, $3, $4) ' +
        'ON CONFLICT(namespace, key) DO UPDATE SET value = excluded.value, updated = excluded.updated',
      [ns(shared), key, value, Date.now()],
    );
    emitChanged();
  },

  async delete(key: string, shared?: boolean): Promise<void> {
    const db = await getDb();
    await db.execute('DELETE FROM kv WHERE namespace = $1 AND key = $2', [ns(shared), key]);
    emitChanged();
  },

  async list(shared?: boolean): Promise<string[]> {
    const db = await getDb();
    const rows = await db.select<{ key: string }[]>(
      'SELECT key FROM kv WHERE namespace = $1 ORDER BY key',
      [ns(shared)],
    );
    return rows.map((r) => r.key);
  },
};

export type Storage = typeof storage;
