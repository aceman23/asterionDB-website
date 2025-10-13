import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  const location = useLocation();

  useEffect(() => {
    // Handle anchor links
    if (location.hash) {
      // Small delay to ensure the page has loaded
      setTimeout(() => {
        const element = document.getElementById(location.hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      // Immediate scroll to top for navigation without anchors
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    
    // Also ensure dropdown menus are closed
    const cleanup = () => {
      // Force any open dropdowns to close
      document.body.click();
    };
    
    // Small delay for cleanup
    setTimeout(cleanup, 10);
  }, [pathname, location.hash]);

  return null;
};

export default ScrollToTop;