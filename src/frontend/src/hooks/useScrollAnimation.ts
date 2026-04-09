import { useEffect, useRef, useState } from "react";

/**
 * useScrollAnimation — iOS-spring scroll reveal hook.
 *
 * Returns:
 *   ref        — attach to the element you want to observe
 *   isVisible  — true once the element has entered the viewport
 *   progress   — 0–1 intersection ratio (continuous)
 */
export function useScrollAnimation(threshold = 0.12) {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Use multiple thresholds for a smooth progress ramp
    const thresholds = Array.from({ length: 20 }, (_, i) => i / 20);

    const observer = new IntersectionObserver(
      ([entry]) => {
        setProgress(entry.intersectionRatio);
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Keep observing for progress updates (don't disconnect)
        }
      },
      { threshold: thresholds.length > 0 ? thresholds : threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible, progress };
}

/**
 * useStaggerAnimation — iOS-spring stagger hook for child lists.
 *
 * Returns a callback `getStaggerStyle(index)` that produces
 * inline transition-delay + animation styles for each child.
 */
export function useStaggerAnimation(
  isVisible: boolean,
  staggerMs = 80,
  baseDelayMs = 0,
) {
  const getStaggerStyle = (index: number): React.CSSProperties => ({
    transitionDelay: isVisible ? `${baseDelayMs + index * staggerMs}ms` : "0ms",
    animationDelay: isVisible ? `${baseDelayMs + index * staggerMs}ms` : "0ms",
  });

  return { getStaggerStyle };
}

/**
 * useIntersectionOnce — fires callback once when element enters viewport.
 * Returns ref to attach to the DOM element.
 */
export function useIntersectionOnce(callback: () => void, threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          callback();
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [callback, threshold]);

  return ref;
}
