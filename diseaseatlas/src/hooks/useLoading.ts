import { useEffect, useState } from 'react';

/** Returns true for `ms` milliseconds after mount (or when `key` changes). Used to show skeleton states. */
export function useLoading(ms = 450, key: unknown = null) {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), ms);
    return () => clearTimeout(t);
  }, [ms, key]);
  return loading;
}
