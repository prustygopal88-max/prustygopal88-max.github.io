import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon, StatusDot } from './Icons';
import { MagneticWrap } from './MagneticButton';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';
import type { ThemeMode } from '../hooks/useTheme';

const NeuralField3D = lazy(() => import('./NeuralField3D'));

interface HeroProps {
  theme: ThemeMode;
  ready: boolean;
  onOpenResume: () => void;
}

const CHIP_POSITIONS = [
  { top: '8%', left: '-4%', delay: 0.1 },
  { top: '16%', right: '-6%', delay: 0.25 },
  { bottom: '20%', left: '-8%', delay: 0.4 },
  { bottom: '10%', right: '-4%', delay: 0.55 },
];

export function Hero({ theme, ready, onOpenResume }: HeroProps) {
  const [titleIdx, setTitleIdx] = useState(0);
  const { enableHeavyVisuals, enablePointerEffects, prefersReducedMotion } = useReducedMotionSafe();
  const heroRef = useRef<HTMLElement>(null);

  // Scroll-away depth parallax as user leaves Hero
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroContentY = useTransform(heroScroll, [0, 1], [0, -56]);
  const heroContentX = useTransform(heroScroll, [0, 1], [0, -40]);
  const heroContentOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.14]);
  const heroPortraitY = useTransform(heroScroll, [0, 1], [0, 44]);
  const heroPortraitX = useTransform(heroScroll, [0, 1], [0, 42]);
  const heroPortraitRotate = useTransform(heroScroll, [0, 1], [0, 3.2]);
  const heroCanvasScale = useTransform(heroScroll, [0, 1], [1, 1.1]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });

  const portraitX = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const portraitY = useTransform(sy, [-0.5, 0.5], [-8, 8]);
  const ringX = useTransform(sx, [-0.5, 0.5], [14, -14]);
  const ringY = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const chipX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const chipY = useTransform(sy, [-0.5, 0.5], [-14, 14]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setTitleIdx((prev) => (prev + 1) % PORTFOLIO.hero.rotatingTitles.length);
    }, 3100);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enablePointerEffects) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const reveal = {
    hidden: { opacity: 0, y: 24 },
    show: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    }),
  };

  return (
    <section
      ref={heroRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Subtle 3D interactive neural canvas (lazy loaded, skipped on reduced-motion / mobile / low-power) */}
      {enableHeavyVisuals && (
        <motion.div
          style={prefersReducedMotion ? undefined : { scale: heroCanvasScale }}
          className="pointer-events-none absolute inset-0"
        >
          <Suspense fallback={null}>
            <NeuralField3D theme={theme} />
          </Suspense>
        </motion.div>
      )}

      {/* Subtle architectural vignette so foreground stays crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(ellipse 70% 60% at 50% 45%, transparent 25%, rgba(5,8,17,0.68) 100%)'
              : 'radial-gradient(ellipse 70% 60% at 50% 45%, transparent 35%, rgba(248,250,252,0.55) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1180px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { x: heroContentX, y: heroContentY, opacity: heroContentOpacity }
            }
            className="lg:col-span-7 flex flex-col items-start will-change-transform"
          >
            {/* Eyebrow pill with live amber signal dot */}
            <motion.div
              custom={0.05}
              initial="hidden"
              animate={ready ? 'show' : 'hidden'}
              variants={reveal}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] font-medium tracking-[0.16em] uppercase"
              style={{
                backgroundColor: 'var(--card-glass)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-secondary)',
              }}
            >
              <StatusDot />
              <span>{PORTFOLIO.hero.eyebrow}</span>
            </motion.div>

            {/* Name */}
            <div className="overflow-hidden">
              <motion.p
                custom={0.12}
                initial="hidden"
                animate={ready ? 'show' : 'hidden'}
                variants={reveal}
                className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] mb-2"
                style={{ color: 'var(--text-secondary)' }}
              >
                {PORTFOLIO.person.name}
              </motion.p>
            </div>

            {/* Hero H1 Headline */}
            <div className="overflow-hidden pb-1">
              <motion.h1
                custom={0.2}
                initial="hidden"
                animate={ready ? 'show' : 'hidden'}
                variants={reveal}
                className="font-display text-[clamp(2.55rem,5.4vw,4.6rem)] font-bold tracking-[-0.035em] leading-[1.04]"
                style={{ color: 'var(--text-primary)' }}
              >
                {PORTFOLIO.hero.headlineStart}{' '}
                <span className="gradient-text block sm:inline">
                  {PORTFOLIO.hero.headlineAccent}
                </span>
              </motion.h1>
            </div>

            {/* Smooth rotating role title (NOT typewriter) */}
            <motion.div
              custom={0.28}
              initial="hidden"
              animate={ready ? 'show' : 'hidden'}
              variants={reveal}
              className="mt-5 flex items-center gap-3 h-8"
            >
              <span
                aria-hidden="true"
                className="h-px w-7 shrink-0"
                style={{ background: 'var(--signature-gradient)' }}
              />
              <div className="relative overflow-hidden h-7 flex items-center min-w-[230px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PORTFOLIO.hero.rotatingTitles[titleIdx]}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, filter: 'blur(4px)' }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="font-mono-tech text-sm sm:text-[15px] font-medium whitespace-nowrap"
                    style={{ color: 'var(--accent-teal-highlight)' }}
                  >
                    {PORTFOLIO.hero.rotatingTitles[titleIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              custom={0.36}
              initial="hidden"
              animate={ready ? 'show' : 'hidden'}
              variants={reveal}
              className="mt-5 max-w-[58ch] text-[15.5px] sm:text-[17px] leading-[1.68]"
              style={{ color: 'var(--text-secondary)' }}
            >
              {PORTFOLIO.hero.description}
            </motion.p>

            {/* CTAs */}
            <motion.div
              custom={0.44}
              initial="hidden"
              animate={ready ? 'show' : 'hidden'}
              variants={reveal}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticWrap strength={0.18}>
                <div className="cta-shimmer-ring">
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:brightness-110"
                    style={{
                      background:
                        theme === 'dark'
                          ? 'linear-gradient(135deg, rgba(16,24,40,0.96), rgba(11,17,32,0.96))'
                          : '#0F172A',
                      color: '#F8FAFC',
                    }}
                  >
                    <span>Explore My Projects</span>
                    <ArrowUpRight className="h-4 w-4" style={{ color: '#2DD4BF' }} />
                  </a>
                </div>
              </MagneticWrap>

              <MagneticWrap strength={0.16}>
                <a
                  href={PORTFOLIO.person.resumeUrl}
                  download={PORTFOLIO.person.resumeFileName}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenResume();
                  }}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-200 hover:border-indigo-400/50"
                  style={{
                    backgroundColor: 'var(--card-glass)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Download className="h-4 w-4" style={{ color: 'var(--accent-indigo-hover)' }} />
                  <span>Download Resume</span>
                </a>
              </MagneticWrap>
            </motion.div>

            {/* Social icon row */}
            <motion.div
              custom={0.52}
              initial="hidden"
              animate={ready ? 'show' : 'hidden'}
              variants={reveal}
              className="mt-8 flex items-center gap-3"
            >
              {[
                {
                  label: 'GitHub profile',
                  href: PORTFOLIO.person.githubUrl,
                  icon: <GitHubIcon className="h-4 w-4" />,
                  external: true,
                },
                {
                  label: 'LinkedIn profile',
                  href: PORTFOLIO.person.linkedinUrl,
                  icon: <LinkedInIcon className="h-4 w-4" />,
                  external: true,
                },
                {
                  label: 'Send email',
                  href: `mailto:${PORTFOLIO.person.email}`,
                  icon: <Mail className="h-4 w-4" />,
                  external: false,
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.external ? '_blank' : undefined}
                  rel={s.external ? 'noopener noreferrer' : undefined}
                  aria-label={s.label}
                  className="group flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--card-glass)',
                    border: '1px solid var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span className="transition-colors group-hover:text-[var(--accent-teal-highlight)]">
                    {s.icon}
                  </span>
                </a>
              ))}
              <span
                className="ml-2 font-mono-tech text-[11px] tracking-wide hidden sm:inline"
                style={{ color: 'var(--text-muted)' }}
              >
                {PORTFOLIO.person.location}
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column: Layered Portrait Composition */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { x: heroPortraitX, y: heroPortraitY, rotate: heroPortraitRotate, opacity: heroContentOpacity }
            }
            className="lg:col-span-5 flex justify-center lg:justify-end will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center w-[290px] h-[330px] sm:w-[350px] sm:h-[395px]"
            >
              {/* Soft indigo-to-teal rim glow behind frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full blur-3xl opacity-45"
                style={{
                  background:
                    'radial-gradient(circle at 30% 25%, rgba(99, 102, 241, 0.48), transparent 55%), radial-gradient(circle at 75% 78%, rgba(45, 212, 191, 0.38), transparent 55%)',
                }}
              />

              {/* Delicate orbital rings */}
              <motion.div
                aria-hidden="true"
                style={enablePointerEffects ? { x: ringX, y: ringY } : undefined}
                className="pointer-events-none absolute inset-[-20px] sm:inset-[-26px] flex items-center justify-center"
              >
                <svg viewBox="0 0 420 420" className="w-full h-full orbit-cw opacity-70" fill="none">
                  <circle
                    cx="210"
                    cy="210"
                    r="192"
                    stroke="url(#hero-orbit-1)"
                    strokeWidth="1"
                    strokeDasharray="6 10"
                  />
                  <circle cx="210" cy="18" r="3.5" fill="#818CF8" />
                  <circle cx="386" cy="284" r="2.8" fill="#2DD4BF" />
                  <defs>
                    <linearGradient id="hero-orbit-1" x1="0" y1="0" x2="420" y2="420">
                      <stop offset="0%" stopColor="#818CF8" stopOpacity="0.65" />
                      <stop offset="50%" stopColor="#94A3B8" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.55" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>

              <motion.div
                aria-hidden="true"
                style={enablePointerEffects ? { x: ringX, y: ringY } : undefined}
                className="pointer-events-none absolute inset-[-2px] flex items-center justify-center"
              >
                <svg viewBox="0 0 380 380" className="w-full h-full orbit-ccw opacity-55" fill="none">
                  <circle
                    cx="190"
                    cy="190"
                    r="176"
                    stroke="rgba(148,163,184,0.2)"
                    strokeWidth="0.85"
                    strokeDasharray="2 7"
                  />
                  <circle cx="48" cy="96" r="2.5" fill="#2DD4BF" />
                </svg>
              </motion.div>

              {/* Architectural squircle-arch outer frame */}
              <motion.div
                style={enablePointerEffects ? { x: portraitX, y: portraitY } : undefined}
                className="relative w-[264px] h-[304px] sm:w-[316px] sm:h-[360px] rounded-[36px] rounded-t-[158px] p-[1.5px] shadow-2xl"
                initial={false}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-[36px] rounded-t-[158px]"
                  style={{
                    background:
                      'linear-gradient(155deg, rgba(129, 140, 248, 0.65), rgba(148, 163, 184, 0.16) 45%, rgba(45, 212, 191, 0.58))',
                  }}
                />
                <div
                  className="relative h-full w-full rounded-[34.5px] rounded-t-[156px] overflow-hidden flex flex-col items-center justify-between p-4 sm:p-5"
                  style={{
                    background:
                      theme === 'dark'
                        ? 'linear-gradient(180deg, #0D1528 0%, #070C18 100%)'
                        : 'linear-gradient(180deg, #FFFFFF 0%, #EEF2F7 100%)',
                  }}
                >
                  {/* Top subtle telemetry line */}
                  <div className="w-full flex items-center justify-center pt-1">
                    <span
                      className="font-mono-tech text-[10px] tracking-[0.2em] uppercase"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      AI · ML · SYSTEMS
                    </span>
                  </div>

                  {/* Unmodified real portrait framed in clean circular aperture (hides uploaded corner matte cleanly) */}
                  <div
                    className="relative aspect-square w-[212px] sm:w-[254px] rounded-full p-[2px]"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(129, 140, 248, 0.8), rgba(45, 212, 191, 0.72))',
                      boxShadow: '0 20px 50px -18px rgba(0, 0, 0, 0.72)',
                    }}
                  >
                    <div className="h-full w-full rounded-full overflow-hidden bg-[#0B1120]">
                      <img
                        src={PORTFOLIO.person.photoUrl}
                        alt={PORTFOLIO.person.photoAlt}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover scale-[1.04]"
                        style={{ objectPosition: '46% 58%' }}
                      />
                    </div>
                  </div>

                  {/* Bottom crisp coordinate label */}
                  <div className="w-full flex items-center justify-between px-1 pb-0.5 font-mono-tech text-[10px]">
                    <span style={{ color: 'var(--text-muted)' }}>VIT · 2027</span>
                    <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--accent-teal-highlight)' }}>
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: 'var(--accent-teal-highlight)' }}
                      />
                      MUMBAI, IN
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Floating Tech Chips — carefully outside face area */}
              {PORTFOLIO.hero.floatingChips.map((chip, idx) => {
                const pos = CHIP_POSITIONS[idx];
                return (
                  <motion.div
                    key={chip}
                    style={{
                      top: pos.top,
                      left: pos.left,
                      right: pos.right,
                      bottom: pos.bottom,
                      ...(enablePointerEffects ? { x: chipX, y: chipY } : {}),
                    }}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={
                      ready
                        ? prefersReducedMotion
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 1, scale: 1, y: [0, idx % 2 === 0 ? -6 : 6, 0] }
                        : { opacity: 0, scale: 0.85 }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.4, delay: pos.delay }
                        : {
                            opacity: { duration: 0.5, delay: 0.45 + pos.delay },
                            scale: { duration: 0.5, delay: 0.45 + pos.delay },
                            y: {
                              duration: 4.6 + idx * 0.6,
                              repeat: Infinity,
                              ease: 'easeInOut',
                              delay: pos.delay,
                            },
                          }
                    }
                    className="pointer-events-none absolute z-20 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono-tech text-[11px] font-medium surface-card-glass shadow-xl"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        backgroundColor: idx % 2 === 0 ? '#818CF8' : '#2DD4BF',
                      }}
                    />
                    <span style={{ color: 'var(--text-primary)' }}>{chip}</span>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        }}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="relative z-10 mx-auto mt-10 flex flex-col items-center gap-2 font-mono-tech text-[10px] tracking-[0.22em] uppercase transition-colors hover:opacity-100 opacity-75"
        style={{ color: 'var(--text-muted)' }}
      >
        <span>Scroll</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-3.5 w-3.5" style={{ color: 'var(--accent-teal-highlight)' }} />
        </motion.span>
      </motion.a>
    </section>
  );
}
