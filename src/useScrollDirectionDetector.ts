import React, { useState, useEffect } from 'react';

export enum ScrollDirection {
  Up = 'up',
  Down = 'down',
}
const useScrollDirectionDetector = () => {
  const [scrollDirection, setScrollDirection] = useState<ScrollDirection | null>(null);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY) {
        setScrollDirection(ScrollDirection.Down);
      } else if (currentScrollY < lastScrollY) {
        setScrollDirection(ScrollDirection.Up);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return { scrollDirection };
};

export default useScrollDirectionDetector;
