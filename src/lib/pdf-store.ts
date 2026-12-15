/**
 * PDFs the visitor downloaded, kept in this browser (IndexedDB) so "My downloads" can open them again without any request.
 * Nothing here talks to the server. Every call is wrapped: storage can be blocked, full or missing, and then the helpers answer
 * "not saved" and the caller carries on (the download itself never depends on this).
 */

const DB_NAME = "np-pdfs";
const STORE = "pdfs";
const MAX_FILES = 25;
const MAX_BYTES = 15 * 1024 * 1024; // one file
const EVENT = "np-pdfs-changed";

interface Row {
  slug: string;
  blob: Blob;
  at: number;
}

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") return reject(new Error("no indexedDB"));
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const store = req.result.createObjectStore(STORE, { keyPath: "slug" });
      store.createIndex("at", "at");
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function done(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

function request<T>(r: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

function changed() {
  try {
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* ignore */
  }
}

/** Keep a copy of the downloaded PDF. Returns false when it could not be kept. */
export async function savePdf(slug: string, blob: Blob): Promise<boolean> {
  if (blob.size === 0 || blob.size > MAX_BYTES) return false;
  try {
    const db = await open();
    const tx = db.transaction(STORE, "readwrite");
    const store = tx.objectStore(STORE);
    store.put({ slug, blob, at: Date.now() } satisfies Row);
    // keep only the newest MAX_FILES
    const all = (await request(store.index("at").getAllKeys())) as IDBValidKey[];
    const extra = all.length - MAX_FILES;
    if (extra > 0) {
      const rows = (await request(store.index("at").getAll(undefined, extra))) as Row[];
      rows.forEach((r) => store.delete(r.slug));
    }
    await done(tx);
    db.close();
    changed();
    return true;
  } catch {
    return false;
  }
}

export async function getPdf(slug: string): Promise<Blob | null> {
  try {
    const db = await open();
    const row = (await request(db.transaction(STORE).objectStore(STORE).get(slug))) as
      Row | undefined;
    db.close();
    return row?.blob ?? null;
  } catch {
    return null;
  }
}

/** The slugs that have a saved copy on this device. */
export async function savedSlugs(): Promise<Set<string>> {
  try {
    const db = await open();
    const keys = (await request(db.transaction(STORE).objectStore(STORE).getAllKeys())) as string[];
    db.close();
    return new Set(keys);
  } catch {
    return new Set();
  }
}

export async function removePdf(slug: string): Promise<void> {
  try {
    const db = await open();
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).delete(slug);
    await done(tx);
    db.close();
    changed();
  } catch {
    /* ignore */
  }
}

export async function clearPdfs(): Promise<void> {
  try {
    const db = await open();
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).clear();
    await done(tx);
    db.close();
    changed();
  } catch {
    /* ignore */
  }
}

export function onPdfsChange(fn: () => void) {
  window.addEventListener(EVENT, fn);
  return () => window.removeEventListener(EVENT, fn);
}

const CORS_KEY = "np_pdf_cors_blocked";

/**
 * Fetch the finished PDF from its signed link so it can be saved to the device and kept. If the storage host does not allow this
 * page to read it (CORS), that is remembered for a week and the caller falls back to letting the browser download the link.
 */
export async function fetchPdfBlob(url: string): Promise<Blob | null> {
  try {
    const t = Number(localStorage.getItem(CORS_KEY) ?? 0);
    if (t && Date.now() - t < 7 * 864e5) return null;
  } catch {
    /* ignore */
  }
  try {
    const res = await fetch(url, { cache: "no-store", credentials: "omit" });
    if (!res.ok) return null;
    const blob = await res.blob();
    return new Blob([blob], { type: "application/pdf" });
  } catch {
    try {
      localStorage.setItem(CORS_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
    return null;
  }
}
