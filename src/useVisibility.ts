import { useEffect, useState, useRef } from 'react';

const DEFAULT_THRESHOLD = 0.2;
const DEFAULT_ROOT_MARGIN = '-20% 0px -40% 0px'; // top right bottom left

const useVisibility = (callback: () => void, threshold = DEFAULT_THRESHOLD) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          callback();
        }
      },
      {
        rootMargin: DEFAULT_ROOT_MARGIN,
        threshold
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [callback, threshold]);

  return { ref, isVisible };
};

export default useVisibility;
