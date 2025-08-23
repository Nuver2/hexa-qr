import { useEffect, useState } from 'react';

interface UseEntranceAnimationOptions {
  delay?: number;
  duration?: number;
  threshold?: number;
  rootMargin?: string;
}

export function useEntranceAnimation(options: UseEntranceAnimationOptions = {}) {
  const {
    delay = 0,
    duration = 600,
    threshold = 0.1,
    rootMargin = '0px'
  } = options;

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  const animationStyles = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
    transition: `all ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
  };

  return {
    isVisible,
    animationStyles,
    animationClass: isVisible ? 'animate-in' : 'animate-out',
  };
}

export function useStaggeredAnimation(
  count: number,
  staggerDelay: number = 100,
  baseDelay: number = 0
) {
  const [animatedItems, setAnimatedItems] = useState<boolean[]>(
    new Array(count).fill(false)
  );

  useEffect(() => {
    // Start animation sequence immediately
    const timers: NodeJS.Timeout[] = [];

    for (let index = 0; index < count; index++) {
      const timer = setTimeout(() => {
        setAnimatedItems(prev => {
          const newItems = [...prev];
          newItems[index] = true;
          return newItems;
        });
      }, baseDelay + (index * staggerDelay));

      timers.push(timer);
    }

    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }, [count, staggerDelay, baseDelay]);

  return animatedItems;
}
