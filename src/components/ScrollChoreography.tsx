import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

/**
 * Fixed ambient glow field that subtly shifts lighting position and tint
 * as the user scrolls down the entire portfolio. GPU-composited transform only.
 */
export function AmbientScrollOrbs() {
  const { scrollYProgress } = useScroll();
  const { prefersReducedMotion, isCompactOrTouch } = useReducedMotionSafe();

  const indigoY = useTransform(scrollYProgress, [0, 0.5, 1], ['0%', '46%', '18%']);
  const indigoX = useTransform(scrollYProgress, [0, 0.5, 1], ['0%', '14%', '-6%']);
  const tealY = useTransform(scrollYProgress, [0, 0.5, 1], ['0%', '-38%', '-10%']);
  const tealX = useTransform(scrollYProgress, [0, 0.5, 1], ['0%', '-18%', '8%']);
  const orbRotate = useTransform(scrollYProgress, [0, 1], [0, 65]);

  if (prefersReducedMotion || isCompactOrTouch) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.div
        style={{ x: indigoX, y: indigoY, rotate: orbRotate }}
        className="absolute -top-[18%] -left-[12%] h-[58vw] max-h-[680px] w-[58vw] max-w-[680px] rounded-full blur-[110px] opacity-[0.14] will-change-transform"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, #6366F1 0%, rgba(99,102,241,0.35) 45%, transparent 72%)',
          }}
        />
      </motion.div>

      <motion.div
        style={{ x: tealX, y: tealY }}
        className="absolute -bottom-[20%] -right-[10%] h-[54vw] max-h-[640px] w-[54vw] max-w-[640px] rounded-full blur-[110px] opacity-[0.12] will-change-transform"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, #14B8A6 0%, rgba(45,212,191,0.3) 45%, transparent 72%)',
          }}
        />
      </motion.div>
    </div>
  );
}

/**
 * Scroll-scrubbed aperture reveal: smoothly unfolds a card from an inset rounded mask
 * with gentle vertical settle and scale — reverses smoothly when scrolling back up!
 */
export function ApertureReveal({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'center 62%'],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ['inset(6% 4% 6% 4% round 26px)', 'inset(0% 0% 0% 0% round 16px)']
  );
  const y = useTransform(scrollYProgress, [0, 1], [34, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.955, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [0.5, 1]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ clipPath, y, scale, opacity }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Two-way scroll-scrubbed spatial glide wrapper.
 * Supports opposing horizontal drift, vertical lag, 3D rotateX tilt-in, and micro-rotation
 * tethered directly to scroll position (no one-shot freeze!).
 */
interface ScrollGlideProps {
  children: React.ReactNode;
  className?: string;
  fromX?: number;
  fromY?: number;
  fromRotate?: number;
  tilt?: number;
}

export function ScrollGlide({
  children,
  className = '',
  fromX = 0,
  fromY = 38,
  fromRotate = 0,
  tilt = 0,
}: ScrollGlideProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isCompactOrTouch } = useReducedMotionSafe();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 98%', 'center 64%'],
  });

  const x = useTransform(scrollYProgress, [0, 1], [isCompactOrTouch ? 0 : fromX, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [fromY, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [isCompactOrTouch ? 0 : fromRotate, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [isCompactOrTouch ? 0 : tilt, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0.42, 1]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={tilt ? { perspective: '1100px' } : undefined} className={className}>
      <motion.div
        ref={ref}
        style={{
          x,
          y,
          rotate,
          rotateX,
          scale,
          opacity,
          transformOrigin: 'center bottom',
        }}
        className="h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
