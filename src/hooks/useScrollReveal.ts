import { useEffect, useRef } from 'react';

export function useScrollReveal() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px', // natural offset trigger
      }
    );

    const container = containerRef.current;
    if (!container) return;

    const elements = container.querySelectorAll('.reveal-elem');
    elements.forEach((el) => observer.observe(el));

    return () => {
      if (container) {
        const activeElements = container.querySelectorAll('.reveal-elem');
        activeElements.forEach((el) => observer.unobserve(el));
      }
    };
  }, []);

  return containerRef;
}
