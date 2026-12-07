import { useState, useEffect, useRef } from 'react';

/**
 * Generic data-fetching hook.
 *
 * Usage:
 *   // Simple: no deps — runs once on mount
 *   const { data } = useFetch(getProfile);
 *
 *   // With deps: re-runs when a dep changes
 *   const { data } = useFetch(() => getProject(id), [id]);
 *
 * When fetchFn is a plain function reference (not an inline arrow),
 * use the deps array to control re-fetching. The hook uses a ref to
 * avoid stale-closure issues without depending on the function identity.
 */
export function useFetch(fetchFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const fetchRef = useRef(fetchFn);

  // Always keep the ref current so we always call the latest version.
  useEffect(() => {
    fetchRef.current = fetchFn;
  });

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetchRef.current();
        if (!cancelled) setData(response.data);
      } catch (err) {
        if (!cancelled) setError(err.message || 'Something went wrong');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error };
}
