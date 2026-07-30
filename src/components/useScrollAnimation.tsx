import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useScrollAnimation = () => {
  const location = useLocation();

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    const observeElements = () => {
      const scrollElements = document.querySelectorAll('.scroll-animate:not(.animate)');
      scrollElements.forEach((el) => observer.observe(el));
    };

    // Initial observation with a slight delay to allow lazy components to render
    const timeoutId = setTimeout(observeElements, 100);

    // Use MutationObserver to catch dynamically rendered content (e.g. Suspense)
    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [location.pathname]);
};
