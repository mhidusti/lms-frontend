export const storage = {
  get<T>(key: string): T | null {
    try { return JSON.parse(localStorage.getItem(key) ?? "null") as T | null; } catch { return null; }
  },
  set(key: string, value: unknown) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} },
  remove(key: string) { try { localStorage.removeItem(key); } catch {} },
};
