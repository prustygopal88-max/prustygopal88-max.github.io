import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

interface KineticMarqueeProps {
  items: string[];
  baseVelocity?: number;
  reverse?: boolean;
  label?: string;
}

function wrapRange(min: number, max: number, v: number) {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

export function KineticMarquee({
  items,
  baseVelocity = -1.9,
  reverse = false,
  label = 'Verified capabilities ticker',
}: KineticMarqueeProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 380,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3.8], {
    clamp: false,
  });
  const skewX = useTransform(smoothVelocity, [-1400, 0, 1400], [-6, 0, 6]);

  const directionFactor = useRef<number>(reverse ? -1 : 1);
  const paused = useRef(false);
  const { prefersReducedMotion } = useReducedMotionSafe();

  const x = useTransform(baseX, (v) => `${wrapRange(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion || paused.current) return;
    const vf = velocityFactor.get();
    if (vf < -0.1) directionFactor.current = reverse ? 1 : -1;
    else if (vf > 0.1) directionFactor.current = reverse ? -1 : 1;

    const clampedDelta = Math.min(delta, 40);
    let moveBy = directionFactor.current * baseVelocity * (clampedDelta / 1000);
    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vf), 4.5);
    baseX.set(baseX.get() + moveBy);
  });

  const repeated = [...items, ...items];

  return (
    <div
      aria-label={label}
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
      className="relative w-full overflow-hidden py-4 select-none"
      style={{
        borderTop: '1px solid var(--border-hairline)',
        borderBottom: '1px solid var(--border-hairline)',
        backgroundColor: 'var(--bg-secondary)',
      }}
    >
      {/* Left & right soft edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28"
        style={{
          background: 'linear-gradient(90deg, var(--bg), transparent)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28"
        style={{
          background: 'linear-gradient(270deg, var(--bg), transparent)',
        }}
      />

      <motion.div
        style={prefersReducedMotion ? undefined : { x, skewX }}
        className="flex w-max items-center whitespace-nowrap will-change-transform"
      >
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center">
            <span
              className="font-mono-tech text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase px-5 sm:px-7 transition-colors hover:text-[var(--accent-teal-highlight)]"
              style={{
                color: idx % 3 === 0 ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full shrink-0"
              style={{
                background:
                  idx % 2 === 0
                    ? 'rgba(129, 140, 248, 0.65)'
                    : 'rgba(45, 212, 191, 0.65)',
              }}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
