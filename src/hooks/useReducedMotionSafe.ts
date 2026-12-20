import { useEffect, useState } from 'react';

export function useReducedMotionSafe() {
  const [state, setState] = useState(() => {
    if (typeof window === 'undefined') {
      return { prefersReducedMotion: false, isCompactOrTouch: false, isLowPower: false };
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const compact =
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(max-width: 767px)').matches;
    const nav = navigator as Navigator & { hardwareConcurrency?: number; deviceMemory?: number };
    const lowPower =
      (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4) ||
      (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4);
    return { prefersReducedMotion: reduced, isCompactOrTouch: compact, isLowPower: lowPower };
  });

  useEffect(() => {
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseMq = window.matchMedia('(pointer: coarse)');
    const widthMq = window.matchMedia('(max-width: 767px)');

    const update = () => {
      const nav = navigator as Navigator & { hardwareConcurrency?: number; deviceMemory?: number };
      const lowPower =
        (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4) ||
        (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4);
      setState({
        prefersReducedMotion: reducedMq.matches,
        isCompactOrTouch: coarseMq.matches || widthMq.matches,
        isLowPower: lowPower,
      });
    };

    reducedMq.addEventListener('change', update);
    coarseMq.addEventListener('change', update);
    widthMq.addEventListener('change', update);
    return () => {
      reducedMq.removeEventListener('change', update);
      coarseMq.removeEventListener('change', update);
      widthMq.removeEventListener('change', update);
    };
  }, []);

  return {
    ...state,
    enableHeavyVisuals: !state.prefersReducedMotion && !state.isCompactOrTouch && !state.isLowPower,
    enablePointerEffects: !state.prefersReducedMotion && !state.isCompactOrTouch,
  };
}
