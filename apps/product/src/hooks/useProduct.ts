import { useCallback, useEffect, useState } from 'react';
import type { Product } from '@store/shared';
import { HttpError, fetchProduct } from '../services/products';

type State =
  | { status: 'loading' }
  | { status: 'success'; product: Product }
  | { status: 'notFound' }
  | { status: 'error' };

export function useProduct(id: number | undefined) {
  const [state, setState] = useState<State>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (id === undefined) {
      setState({ status: 'notFound' });
      return;
    }

    const controller = new AbortController();
    setState({ status: 'loading' });

    fetchProduct(id, controller.signal)
      .then((product) => {
        if (!controller.signal.aborted) setState({ status: 'success', product });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setState(
          err instanceof HttpError && err.status === 404
            ? { status: 'notFound' }
            : { status: 'error' },
        );
      });

    return () => controller.abort();
  }, [id, attempt]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);

  return { state, retry };
}
