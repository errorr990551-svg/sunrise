import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// New page: go to the top, or to the section named in the link (/page#section).
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return undefined;
    }
    // The page's code may still be loading, so look for the section for up to 3 seconds
    let tries = 0;
    const timer = setInterval(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      tries += 1;
      if (target) target.scrollIntoView();
      if (target || tries > 30) clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, [pathname, hash]);

  return null;
}
