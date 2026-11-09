import { useCallback, useEffect, useState } from 'react';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';

/**
 * Loads `path` from the Artify server and tracks loading and error state.
 * Waits until Firebase has restored the session so the first request already
 * carries the right token, and reloads when the signed in user changes.
 */
export function useApi(path) {
  const { user, loading: authLoading } = useAuth();
  const [state, setState] = useState({ data: null, error: null, loading: true });
  const [attempt, setAttempt] = useState(0);
  const uid = user?.uid;

  useEffect(() => {
    if (authLoading) return undefined;
    let active = true;
    setState((current) => ({ ...current, loading: true, error: null }));

    api
      .get(path)
      .then((data) => active && setState({ data, error: null, loading: false }))
      .catch((error) => active && setState({ data: null, error: error.message, loading: false }));

    return () => {
      active = false;
    };
  }, [path, authLoading, uid, attempt]);

  const reload = useCallback(() => setAttempt((count) => count + 1), []);
  const setData = useCallback(
    (update) =>
      setState((current) => ({ ...current, data: typeof update === 'function' ? update(current.data) : update })),
    [],
  );

  return { ...state, reload, setData };
}
