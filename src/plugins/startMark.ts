/**
 * Marks each start of plugins until they have run for a moment. A mark that nobody will clear any
 * more means that plugins froze or crashed the editor. Other tabs can be starting plugins at the
 * same time, so each start has its own mark, and a Web Lock shows that its page is still open.
 */
import { createId } from "../model/id";
import { local, safeStorage, session } from "./safeStorage";

const prefix = "leather-plugins-starting:";
/** This tab's own latest start; still marked after a reload, it cannot finish any more. */
const ownKey = "leather-plugins-start";
/** Timers in background tabs run late. */
const grace = 5000;

/** Marks a start that ends within `duration` milliseconds. The returned function clears the mark. */
export async function markStart(duration: number): Promise<() => void> {
  const key = prefix + createId();
  let release = () => {};
  // The lock comes first, or another tab could take the new mark for an abandoned one.
  await new Promise<void>((resolve) => {
    // Locks need HTTPS or localhost; without them only this tab's marks and expired ones count.
    if (!globalThis.navigator?.locks) return resolve();
    navigator.locks.request(key, () => {
      resolve();
      return new Promise<void>((done) => { release = done; });
    }).catch(() => resolve());
  });
  safeStorage.set(session, ownKey, key);
  safeStorage.set(local, key, String(Date.now() + duration + grace));
  return () => {
    safeStorage.set(local, key, null);
    release();
  };
}
/** The marks of starts that never finished. */
export async function unfinishedStarts(): Promise<string[]> {
  const keys = safeStorage.keys(local).filter((key) => key.startsWith(prefix));
  if (!keys.length) return [];
  let open: Set<string | undefined> | null = null;
  try { open = new Set((await navigator.locks.query()).held?.map((lock) => lock.name)); }
  catch { /* Without locks another tab's start counts as running until it expires. */ }
  const own = safeStorage.get(session, ownKey);
  return keys.filter((key) => {
    // It may have finished while the locks were read.
    const expires = safeStorage.get(local, key);
    if (expires === null) return false;
    return key === own || !(Number(expires) > Date.now()) || (open !== null && !open.has(key));
  });
}
export function clearStarts(keys: readonly string[]) {
  for (const key of keys) safeStorage.set(local, key, null);
}
