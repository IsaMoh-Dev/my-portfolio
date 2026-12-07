import { useEffect } from 'react';

/**
 * Adds scroll-reveal behaviour to every element with the `.reveal` class.
 * Sections render asynchronously (after the API data arrives), so this also
 * watches for newly added elements via a MutationObserver.
 * Uses IntersectionObserver — no external dependency.
 */
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((el) =>
        el.classList.add('reveal-visible')
      );
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const observeAll = () => {
      document
        .querySelectorAll('.reveal:not(.reveal-visible)')
        .forEach((el) => revealObserver.observe(el));
    };

    observeAll();

    // Re-observe when React adds sections after async data loads.
    const domObserver = new MutationObserver(() => observeAll());
    domObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      revealObserver.disconnect();
      domObserver.disconnect();
    };
  }, []);
}
