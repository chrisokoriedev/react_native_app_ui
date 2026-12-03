interface SimpleStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function getStorage(): SimpleStorage | null {
  try {
    const g = globalThis as { localStorage?: SimpleStorage };
    if (g && typeof g.localStorage?.getItem === 'function') {
      return g.localStorage;
    }
  } catch {
    // Ignore environments without localStorage (Android/iOS native)
  }
  return null;
}

export const safeStorage = {
  getItem(key: string): string | null {
    try {
      return getStorage()?.getItem(key) ?? null;
    } catch {
      return null;
    }
  },
  setItem(key: string, value: string): void {
    try {
      getStorage()?.setItem(key, value);
    } catch {
      // Ignore storage errors
    }
  },
  removeItem(key: string): void {
    try {
      getStorage()?.removeItem(key);
    } catch {
      // Ignore storage errors
    }
  },
};
