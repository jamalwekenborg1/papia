import { useEffect } from 'react';

/** Verberg de navigatiebalk zolang een oefening open staat. */
export function useFullscreen() {
  useEffect(() => {
    document.body.classList.add('fs');
    return () => {
      document.body.classList.remove('fs');
    };
  }, []);
}
