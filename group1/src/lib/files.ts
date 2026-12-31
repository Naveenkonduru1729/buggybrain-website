/* PDF files the student keeps in this browser. They are never sent anywhere. */
function open(): Promise<IDBDatabase> { return new Promise((ok, no) => { const r = indexedDB.open('bb.files', 1); r.onupgradeneeded = () => r.result.createObjectStore('pdf'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); }
async function run<T>(mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const d = await open();
  try { return await new Promise<T>((ok, no) => { const x = d.transaction('pdf', mode); const r = f(x.objectStore('pdf')); x.oncomplete = () => ok(r.result); x.onerror = () => no(x.error); x.onabort = () => no(x.error); }); } finally { d.close(); }
}
export const getFile = (id: string) => run<Blob | undefined>('readonly', (s) => s.get(id)).catch(() => undefined);
export const keepFile = (id: string, b: Blob) => run('readwrite', (s) => s.put(b, id)).then(() => true, () => false);
export const dropFile = (id: string) => run('readwrite', (s) => s.delete(id)).then(() => true, () => false);
