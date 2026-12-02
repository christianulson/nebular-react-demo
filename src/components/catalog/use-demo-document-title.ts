import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { demoDocumentTitle } from './demo-catalog';

/** Keeps the browser tab title in sync with the catalog entry for the current route. */
export function useDemoDocumentTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = demoDocumentTitle(pathname);
  }, [pathname]);
}
