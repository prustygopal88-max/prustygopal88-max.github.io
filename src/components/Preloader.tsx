import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReduced ? 180 : 880;
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, duration);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[200] flex items-center justify-center"
          style={{ backgroundColor: 'var(--bg)' }}
        >
          <div className="relative flex flex-col items-center gap-5">
            <svg width="112" height="84" viewBox="0 0 112 84" fill="none">
              <defs>
                <linearGradient id="pre-grad" x1="12" y1="12" x2="100" y2="72" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#818CF8" />
                  <stop offset="100%" stopColor="#2DD4BF" />
                </linearGradient>
              </defs>

              {/* Connecting neural lines */}
              <motion.path
                d="M16 20 L38 42 L74 42 L96 20 M16 64 L38 42 M96 64 L74 42"
                stroke="rgba(148,163,184,0.22)"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* 4 connecting nodes */}
              {[
                { cx: 16, cy: 20, delay: 0.05 },
                { cx: 96, cy: 20, delay: 0.14 },
                { cx: 16, cy: 64, delay: 0.22 },
                { cx: 96, cy: 64, delay: 0.3 },
              ].map((n, i) => (
                <motion.circle
                  key={i}
                  cx={n.cx}
                  cy={n.cy}
                  r="3"
                  fill={i % 2 === 0 ? '#818CF8' : '#2DD4BF'}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.9 }}
                  transition={{ duration: 0.3, delay: n.delay }}
                />
              ))}

              {/* GP Monogram stroke draw */}
              <motion.path
                d="M52 28H40C35.582 28 32 31.582 32 36V48C32 52.418 35.582 56 40 56H48C50.209 56 52 54.209 52 52V43H42.5"
                stroke="url(#pre-grad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M60 56V28H70C74.418 28 78 31.582 78 36C78 40.418 74.418 44 70 44H60"
                stroke="var(--text-primary)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.58, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 0.75, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="font-mono-tech text-[10px] tracking-[0.26em] uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              Initializing · GP
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
