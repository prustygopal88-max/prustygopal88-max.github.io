import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export function ScrollDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useReducedMotionSafe();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 92%', 'end 15%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 0.55], [0, 1]);
  const nodeX = useTransform(scrollYProgress, [0.05, 0.9], ['0%', '100%']);
  const nodeOpacity = useTransform(scrollYProgress, [0, 0.15, 0.82, 1], [0, 1, 1, 0]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative mx-auto max-w-[1180px] px-5 sm:px-8 py-2"
    >
      <div className="relative h-px w-full overflow-hidden" style={{ backgroundColor: 'var(--border-hairline)' }}>
        <motion.div
          style={
            prefersReducedMotion
              ? { scaleX: 1 }
              : {
                  scaleX: lineScale,
                  background:
                    'linear-gradient(90deg, transparent, rgba(129, 140, 248, 0.65), rgba(45, 212, 191, 0.65), transparent)',
                }
          }
          className="h-full w-full origin-left"
        />
        {!prefersReducedMotion && (
          <motion.div
            style={{
              left: nodeX,
              opacity: nodeOpacity,
              background:
                'radial-gradient(circle, rgba(45,212,191,0.95) 0%, rgba(129,140,248,0.4) 55%, transparent 75%)',
            }}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-[5px] w-16 rounded-full"
          />
        )}
      </div>
    </div>
  );
}
