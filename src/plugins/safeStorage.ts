/** Browser storage that may be unavailable, for example in private windows. */
export const local = () => localStorage;
export const session = () => sessionStorage;
export const safeStorage = {
  get(area: () => Storage, key: string) { try { return area().getItem(key); } catch { return null; } },
  set(area: () => Storage, key: string, value: string | null) {
    try { if (value === null) area().removeItem(key); else area().setItem(key, value); }
    catch { /* Without storage there is no pause across reloads, but plugins still work. */ }
  },
  keys(area: () => Storage) { try { return Object.keys(area()); } catch { return []; } },
};
