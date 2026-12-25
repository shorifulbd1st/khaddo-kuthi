import type { StateStorage } from "zustand/middleware";

/**
 * Browser storage can be blocked or full. State then simply lasts until the
 * tab closes instead of breaking the page.
 */
export function safeStorage(kind: "localStorage" | "sessionStorage"): StateStorage {
  return {
    getItem(key) {
      if (typeof window === "undefined") return null;
      try {
        return window[kind].getItem(key);
      } catch {
        return null;
      }
    },
    setItem(key, value) {
      try {
        window[kind].setItem(key, value);
      } catch {}
    },
    removeItem(key) {
      try {
        window[kind].removeItem(key);
      } catch {}
    },
  };
}
