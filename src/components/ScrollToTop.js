import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Detail pages open at the top; in-page section links (/#offerings) are left to HashLink.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
