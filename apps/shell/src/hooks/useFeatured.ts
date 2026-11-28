import { useCallback, useEffect, useState } from 'react';
import { fetchFeatured, type FeaturedProduct } from '../services/featured';

export function useFeatured() {
  const [items, setItems] = useState<FeaturedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);

    fetchFeatured(controller.signal)
      .then((next) => {
        if (controller.signal.aborted) return;
        setItems(next);
        setLoading(false);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setError(true);
        setLoading(false);
      });

    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);

  return { items, loading, error, retry };
}
