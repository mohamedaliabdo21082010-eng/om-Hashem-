/**
 * Safe localStorage helpers. Storage can be unavailable (private mode,
 * quota, blocked cookies) or corrupted by hand-editing — none of that may
 * ever crash the app.
 */
export function safeParse<T>(raw: string | null, validate: (value: unknown) => T | null): T | null {
  if (raw === null) return null;
  try {
    return validate(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function readStorage<T>(key: string, validate: (value: unknown) => T | null): T | null {
  try {
    return safeParse(window.localStorage.getItem(key), validate);
  } catch {
    return null;
  }
}

/** Returns false when the write failed so the UI can tell the customer. */
export function writeStorage(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
