import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PreloaderProps {
  onStartReveal: () => void;
  onComplete: () => void;
}

const BOOT_STEPS = [
  { pct: 18, text: 'INITIALIZING NEURAL INTERFACE' },
  { pct: 46, text: 'MAPPING AI / ML SYSTEMS' },
  { pct: 74, text: 'LOADING VERIFIED WORK' },
  { pct: 100, text: 'READY · GOPAL PRUSTY' },
];

const NODES = [
  { cx: 36, cy: 36, delay: 0.08, color: '#818CF8' },
  { cx: 164, cy: 36, delay: 0.16, color: '#2DD4BF' },
  { cx: 22, cy: 90, delay: 0.24, color: '#6366F1' },
  { cx: 178, cy: 90, delay: 0.3, color: '#14B8A6' },
  { cx: 36, cy: 144, delay: 0.36, color: '#2DD4BF' },
  { cx: 164, cy: 144, delay: 0.44, color: '#818CF8' },
];

export function Preloader({ onStartReveal, onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<'boot' | 'exit' | 'done'>('boot');
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onStartReveal();
      const fast = window.setTimeout(() => {
        setPhase('done');
        onComplete();
      }, 150);
      return () => window.clearTimeout(fast);
    }

    const t1 = window.setTimeout(() => setStepIdx(1), 380);
    const t2 = window.setTimeout(() => setStepIdx(2), 780);
    const t3 = window.setTimeout(() => setStepIdx(3), 1180);
    const tExit = window.setTimeout(() => {
      onStartReveal();
      setPhase('exit');
    }, 1480);
    const tDone = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 2220);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
    };
  }, [onStartReveal, onComplete]);

  const handleSkip = () => {
    if (phase !== 'boot') return;
    onStartReveal();
    setPhase('exit');
    window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 450);
  };

  if (phase === 'done') return null;

  const current = BOOT_STEPS[stepIdx];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[200] overflow-hidden"
      style={{ pointerEvents: phase === 'exit' ? 'none' : 'auto' }}
    >
      {/* Top Curtain Panel */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: phase === 'exit' ? '-100%' : '0%' }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 top-0 h-1/2"
        style={{
          backgroundColor: 'var(--bg)',
          backgroundImage:
            'radial-gradient(ellipse 65% 90% at 20% 10%, rgba(99,102,241,0.14), transparent 65%), radial-gradient(var(--grid-dot) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 28px 28px',
          borderBottom:
            phase === 'exit' ? '1px solid rgba(129, 140, 248, 0.35)' : '1px solid transparent',
        }}
      />

      {/* Bottom Curtain Panel */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: phase === 'exit' ? '100%' : '0%' }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 bottom-0 h-1/2"
        style={{
          backgroundColor: 'var(--bg)',
          backgroundImage:
            'radial-gradient(ellipse 60% 90% at 85% 90%, rgba(20,184,166,0.12), transparent 65%), radial-gradient(var(--grid-dot) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 28px 28px',
          borderTop:
            phase === 'exit' ? '1px solid rgba(45, 212, 191, 0.35)' : '1px solid transparent',
        }}
      />

      {/* Horizontal laser split flash line right at curtain opening */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{
          scaleX: phase === 'exit' ? [0, 1, 1] : 0,
          opacity: phase === 'exit' ? [0, 0.9, 0] : 0,
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-px origin-center z-20"
        style={{
          background:
            'linear-gradient(90deg, transparent, #818CF8, #2DD4BF, transparent)',
          boxShadow: '0 0 18px rgba(45, 212, 191, 0.65)',
        }}
      />

      {/* Center Telemetry Core */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{
          opacity: phase === 'exit' ? 0 : 1,
          scale: phase === 'exit' ? 1.08 : 1,
        }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
      >
        <div className="relative flex flex-col items-center gap-6">
          {/* Precision SVG Boot Chamber */}
          <svg width="200" height="180" viewBox="0 0 200 180" fill="none" className="overflow-visible">
            <defs>
              <linearGradient id="pre-grad" x1="25" y1="20" x2="175" y2="160" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#818CF8" />
                <stop offset="100%" stopColor="#2DD4BF" />
              </linearGradient>
              <filter id="pre-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Outer dashed rotating ring */}
            <motion.circle
              cx="100"
              cy="90"
              r="76"
              stroke="rgba(148,163,184,0.16)"
              strokeWidth="1"
              strokeDasharray="3 8"
              style={{ transformOrigin: '100px 90px' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            />

            {/* Precision gradient sweep arc */}
            <motion.circle
              cx="100"
              cy="90"
              r="64"
              stroke="url(#pre-grad)"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeOpacity="0.65"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.28, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '100px 90px', rotate: '-90deg' }}
            />

            {/* Neural connecting lines */}
            <motion.path
              d="M36 36 L68 68 L132 68 L164 36 M22 90 L64 90 M136 90 L178 90 M36 144 L68 112 L132 112 L164 144"
              stroke="rgba(148,163,184,0.22)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* 6 pulsing neural nodes */}
            {NODES.map((n, i) => (
              <g key={i}>
                <motion.circle
                  cx={n.cx}
                  cy={n.cy}
                  r="6"
                  fill={n.color}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.4, 0.8], opacity: [0, 0.35, 0] }}
                  transition={{ duration: 0.9, delay: n.delay, repeat: Infinity, repeatDelay: 0.8 }}
                />
                <motion.circle
                  cx={n.cx}
                  cy={n.cy}
                  r="3"
                  fill={n.color}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.95 }}
                  transition={{ duration: 0.32, delay: n.delay }}
                />
              </g>
            ))}

            {/* GP Monogram stroke draw */}
            <motion.path
              d="M94 68H76C69.925 68 65 72.925 65 79V101C65 107.075 69.925 112 76 112H88C91.314 112 94 109.314 94 106V92H80"
              stroke="url(#pre-grad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#pre-glow)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M107 112V68H123C129.627 68 135 73.373 135 80C135 86.627 129.627 92 123 92H107"
              stroke="var(--text-primary)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.circle
              cx="135"
              cy="109"
              r="3.2"
              fill="#2DD4BF"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.28, delay: 0.92 }}
            />
          </svg>

          {/* Identity + Live Boot Readout */}
          <div className="flex flex-col items-center gap-3 w-[260px] sm:w-[300px]">
            <div className="flex w-full items-center justify-between font-mono-tech text-[10px] tracking-[0.18em]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={current.text}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                  style={{ color: stepIdx === 3 ? 'var(--accent-teal-highlight)' : 'var(--text-secondary)' }}
                  className="truncate pr-2"
                >
                  {current.text}
                </motion.span>
              </AnimatePresence>
              <span style={{ color: 'var(--text-primary)' }} className="tabular-nums shrink-0">
                {String(current.pct).padStart(3, '0')}%
              </span>
            </div>

            {/* Hairline Progress Bar */}
            <div
              className="relative h-[2px] w-full overflow-hidden rounded-full"
              style={{ backgroundColor: 'rgba(148, 163, 184, 0.16)' }}
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.38, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left rounded-full"
                style={{
                  background: 'var(--signature-gradient)',
                  boxShadow: '0 0 12px rgba(45, 212, 191, 0.65)',
                }}
              />
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="mt-1 font-mono-tech text-[10px] tracking-[0.18em] uppercase transition-opacity hover:opacity-100 opacity-50 cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              Skip intro
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
