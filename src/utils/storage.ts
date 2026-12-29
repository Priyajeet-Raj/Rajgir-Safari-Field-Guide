import {PassportProgress} from '../types/safari';

const DB_NAME = 'rajgir_safari_guide_db';
const DB_VERSION = 1;
const STORE_NAME = 'passport_state';
const RECORD_KEY = 'visitor_progress';
const LOCAL_STORAGE_KEY = 'rajgir_safari_passport_v1';
const LANGUAGE_KEY = 'rajgir_safari_lang';
const ONBOARDED_KEY = 'rajgir_safari_onboarded';

export const DEFAULT_PROGRESS: PassportProgress = {
  exploredZoneIds: [],
  discoveredSpeciesIds: [],
  completedQuizBestScore: null,
  completedQuizTotal: null,
  quizAttempts: 0,
  readConservationIds: [],
  visitorPledges: [],
  currentVisitingZoneId: null,
  lastUpdated: new Date().toISOString(),
};

function openDatabase(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      resolve(null);
      return;
    }
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function loadPassportProgress(): Promise<PassportProgress> {
  // First try IndexedDB for reliable offline storage
  const db = await openDatabase();
  if (db) {
    const idbData = await new Promise<PassportProgress | null>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(RECORD_KEY);
        req.onsuccess = () => resolve((req.result as PassportProgress) ?? null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    db.close();
    if (idbData) {
      return {...DEFAULT_PROGRESS, ...idbData};
    }
  }

  // Fallback to localStorage
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      return {...DEFAULT_PROGRESS, ...(JSON.parse(raw) as Partial<PassportProgress>)};
    }
  } catch {
    // Ignore storage parse/access errors
  }

  return {...DEFAULT_PROGRESS};
}

export async function savePassportProgress(progress: PassportProgress): Promise<void> {
  const payload: PassportProgress = {
    ...progress,
    lastUpdated: new Date().toISOString(),
  };

  // Mirror to localStorage for instant synchronous resilience
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota errors
  }

  // Persist to IndexedDB
  const db = await openDatabase();
  if (db) {
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.put(payload, RECORD_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
    db.close();
  }
}

export function getSavedLanguage(): 'en' | 'hi' {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_KEY);
    if (stored === 'hi' || stored === 'en') return stored;
  } catch {
    // Ignore
  }
  return 'en';
}

export function setSavedLanguage(lang: 'en' | 'hi'): void {
  try {
    window.localStorage.setItem(LANGUAGE_KEY, lang);
  } catch {
    // Ignore
  }
}

export function getHasOnboarded(): boolean {
  try {
    return window.localStorage.getItem(ONBOARDED_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setHasOnboarded(value: boolean): void {
  try {
    window.localStorage.setItem(ONBOARDED_KEY, value ? 'true' : 'false');
  } catch {
    // Ignore
  }
}
