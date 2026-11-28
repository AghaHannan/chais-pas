import { useCallback, useEffect, useState } from 'react';

/** State mirrored to localStorage. Corrupt or blocked storage falls back to the initial value. */
export function useLocalStorage<T>(key: string, initial: T, isValid: (value: unknown) => boolean) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        const parsed: unknown = JSON.parse(raw);
        if (isValid(parsed)) return parsed as T;
      }
    } catch {
      /* ignore */
    }
    return initial;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* private mode or full storage: keep the in-memory value */
    }
  }, [key, value]);

  const update = useCallback((next: T | ((previous: T) => T)) => setValue(next), []);
  return [value, update] as const;
}
