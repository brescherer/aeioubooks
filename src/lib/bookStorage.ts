const DB_NAME = 'biblio-books';
const DB_VERSION = 2;
const STORE_NAME = 'books';
const PROGRESS_STORE = 'reading-progress';

export interface StoredBook {
  id: string;
  title: string;
  author: string;
  pdfData: ArrayBuffer;
  coverUrl?: string;
  downloadedAt: number;
  sizeBytes: number;
}

export interface ReadingProgress {
  bookId: string;
  currentPage: number;
  totalPages: number;
  percentage: number;
  lastReadAt: number;
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      // Delete old stores if they exist (schema change from v1)
      if (db.objectStoreNames.contains(STORE_NAME)) {
        db.deleteObjectStore(STORE_NAME);
      }
      if (db.objectStoreNames.contains(PROGRESS_STORE)) {
        db.deleteObjectStore(PROGRESS_STORE);
      }
      db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      db.createObjectStore(PROGRESS_STORE, { keyPath: 'bookId' });
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveBook(book: StoredBook): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(book);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getBook(id: string): Promise<StoredBook | undefined> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get(id);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function getAllBooks(): Promise<StoredBook[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).getAll();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function deleteBook(id: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORE_NAME, PROGRESS_STORE], 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.objectStore(PROGRESS_STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function isBookDownloaded(id: string): Promise<boolean> {
  const book = await getBook(id);
  return !!book;
}

export async function saveProgress(progress: ReadingProgress): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PROGRESS_STORE, 'readwrite');
    tx.objectStore(PROGRESS_STORE).put(progress);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getProgress(bookId: string): Promise<ReadingProgress | undefined> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PROGRESS_STORE, 'readonly');
    const req = tx.objectStore(PROGRESS_STORE).get(bookId);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

const CORS_PROXY = 'http://192.168.0.107:3001/';

export async function fetchBookPdf(downloadUrl: string): Promise<ArrayBuffer> {
  const proxiedUrl = `http://192.168.0.107:3001/download?url=${encodeURIComponent(downloadUrl)}`;
  const res = await fetch(proxiedUrl);
  if (!res.ok) {
    throw new Error('Não foi possível baixar o PDF.');
  }
  return res.arrayBuffer();
}
