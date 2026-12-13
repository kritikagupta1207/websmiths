import { useEffect, useRef, useState } from 'react';

/**
 * Detects user's reduced-motion preference and mobile viewport for lighter animations.
 */
export function useMotionPreferences() {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [isTouchOrSmall, setIsTouchOrSmall] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sizeQuery = window.matchMedia('(max-width: 768px), (pointer: coarse)');

    const update = () => {
      setPrefersReduced(motionQuery.matches);
      setIsTouchOrSmall(sizeQuery.matches);
    };

    update();
    motionQuery.addEventListener('change', update);
    sizeQuery.addEventListener('change', update);
    return () => {
      motionQuery.removeEventListener('change', update);
      sizeQuery.removeEventListener('change', update);
    };
  }, []);

  return { prefersReduced, isTouchOrSmall };
}

/**
 * Tracks active section ID based on scroll position for floating navigation indicator.
 */
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}

/**
 * One-shot IntersectionObserver hook for scroll-triggered reveals.
 */
export function useReveal(threshold = 0.14) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
}
