import { useEffect, useRef, useState } from 'react';
import { observeOnce } from '../lib/viewportObserver';

export function Counter({ value, suffix = '', prefix = '', duration = 1500, className = '' }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setDisplay(value);
      return undefined;
    }

    let frame;
    const stopObserving = observeOnce(
      node,
      () => {
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(value * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.45 },
    );

    return () => {
      stopObserving();
      cancelAnimationFrame(frame);
    };
  }, [duration, value]);

  return (
    <span ref={ref} className={`counter ${className}`.trim()}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
