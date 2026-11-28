import { useCallback, useEffect, useState } from 'react';
import type { Product } from '@store/shared';
import { PAGE_SIZE, fetchProducts } from '../services/products';

export function useProducts() {
  const [items, setItems] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);

    fetchProducts(page * PAGE_SIZE, PAGE_SIZE, controller.signal)
      .then(({ items: next, total: all }) => {
        if (controller.signal.aborted) return;
        // page 0 replaces, so React StrictMode's double effect can't duplicate items
        setItems((prev) => (page === 0 ? next : [...prev, ...next]));
        setTotal(all);
        setLoading(false);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setError(true);
        setLoading(false);
      });

    return () => controller.abort();
  }, [page, attempt]);

  const loadMore = useCallback(() => setPage((p) => p + 1), []);
  const retry = useCallback(() => setAttempt((a) => a + 1), []);

  return { items, total, loading, error, loadMore, retry };
}
