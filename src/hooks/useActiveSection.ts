import { useEffect, useState } from 'react';

const SECTION_IDS = [
  'profile',
  'track',
  'capabilities',
  'work',
  'languages',
  'contact',
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export function useActiveSection(): SectionId {
  const [activeId, setActiveId] = useState<SectionId>('profile');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const visibleRatios = new Map<SectionId, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(id);
          }
        }

        if (visibleRatios.size === 0) return;

        let bestId: SectionId = 'profile';
        let bestRatio = -1;
        for (const id of SECTION_IDS) {
          const ratio = visibleRatios.get(id) ?? -1;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        setActiveId(bestId);
      },
      {
        rootMargin: '-18% 0px -55% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return activeId;
}
