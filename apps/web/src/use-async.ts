import { useEffect, useState } from 'react';

export interface AsyncState<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

export function useAsync<T>(loader: () => Promise<T>, deps: unknown[]): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({ data: null, error: null, loading: true });

  useEffect(() => {
    let live = true;
    setState((current) => ({ ...current, loading: true, error: null }));
    loader()
      .then((data) => { if (live) setState({ data, error: null, loading: false }); })
      .catch((cause: unknown) => {
        if (live) setState({ data: null, error: cause instanceof Error ? cause.message : 'request failed', loading: false });
      });
    return () => { live = false; };
  }, deps);

  return state;
}
