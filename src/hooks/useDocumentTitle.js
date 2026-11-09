import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Artify` : 'Artify | Share and discover art';
  }, [title]);
}
