/** Installed plugins, kept in their own browser database so project recovery is never affected. */
export interface StoredPlugin {
  id: string;
  source: string;
  enabled: boolean;
  /** Position in the list, which is also the start order. */
  order: number;
  /** The chosen file, in browsers that can read it again without asking for it. */
  handle?: FileSystemFileHandle;
}
export interface PluginStore {
  list(): Promise<StoredPlugin[]>;
  save(plugin: StoredPlugin): Promise<void>;
  remove(id: string): Promise<void>;
}
const table = "plugins";
async function request<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const open = indexedDB.open("leather-plugins", 1);
    open.onupgradeneeded = () => open.result.createObjectStore(table, { keyPath: "id" });
    open.onsuccess = () => resolve(open.result);
    open.onerror = () => reject(open.error);
  });
  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = db.transaction(table, mode);
      const result = run(transaction.objectStore(table));
      transaction.oncomplete = () => resolve(result.result);
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    db.close();
  }
}
export const browserStore: PluginStore = {
  async list() {
    const plugins = await request<StoredPlugin[]>("readonly", (store) => store.getAll());
    return plugins.sort((a, b) => a.order - b.order);
  },
  async save(plugin) { await request("readwrite", (store) => store.put(plugin)); },
  async remove(id) { await request("readwrite", (store) => store.delete(id)); },
};
