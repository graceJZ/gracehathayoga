import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Detail pages open at the top; in-page section links (/#offerings) are left to HashLink.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (!hash) {
      // Jump, don't glide: content loading mid-glide leaves the page partway down.
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
