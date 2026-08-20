import { useState, useEffect, useRef, useCallback } from 'react';

const SECTIONS = ['hero', 'about', 'projects', 'experience', 'skills', 'contact'] as const;
export type SectionId = (typeof SECTIONS)[number];

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const observerRef = useRef<IntersectionObserver | null>(null);

  const setupObserver = useCallback(() => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    const entries = new Map<string, number>();

    observerRef.current = new IntersectionObserver(
      (observerEntries) => {
        observerEntries.forEach((entry) => {
          entries.set(entry.target.id, entry.intersectionRatio);
        });

        let maxRatio = 0;
        let maxId: SectionId = 'hero';

        entries.forEach((ratio, id) => {
          if (ratio > maxRatio) {
            maxRatio = ratio;
            maxId = id as SectionId;
          }
        });

        if (maxRatio > 0) {
          setActiveSection(maxId);
        }
      },
      {
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
        rootMargin: '-10% 0px -10% 0px',
      }
    );

    SECTIONS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observerRef.current?.observe(element);
      }
    });
  }, []);

  useEffect(() => {
    // Delay to let sections mount
    const timeout = setTimeout(setupObserver, 100);
    return () => {
      clearTimeout(timeout);
      observerRef.current?.disconnect();
    };
  }, [setupObserver]);

  return { activeSection, sections: SECTIONS };
}
