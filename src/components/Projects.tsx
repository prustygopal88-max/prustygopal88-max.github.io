import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type PanInfo,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FolderGit2,
  Layers,
  LayoutList,
  MoveHorizontal,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO, type ProjectItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';
import { ProjectIllustration } from './ProjectIllustrations';
import { ProjectDrawer } from './ProjectDrawer';
import { GitHubIcon } from './Icons';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const FILTER_TABS = ['All Projects', 'AI/ML', 'NLP', 'Federated Learning', 'Cloud'] as const;
type FilterTab = (typeof FILTER_TABS)[number];

function ProjectTiltFrame({
  children,
  onClick,
  ariaLabel,
  enabled,
}: {
  children: React.ReactNode;
  onClick: () => void;
  ariaLabel: string;
  enabled: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 24 });
  const sy = useSpring(my, { stiffness: 220, damping: 24 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [5, -5]);

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div style={{ perspective: '1100px' }}>
      <motion.button
        ref={ref}
        type="button"
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        aria-label={ariaLabel}
        style={enabled ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        className="w-full text-left block rounded-xl transition-transform duration-200 cursor-pointer focus-visible:outline-none"
      >
        {children}
      </motion.button>
    </div>
  );
}

function EditorialScrollSplit({
  children,
  reversed,
  enabled,
}: {
  children: [React.ReactNode, React.ReactNode];
  reversed: boolean;
  enabled: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'center 58%'],
  });

  const leftX = useTransform(scrollYProgress, [0, 1], [reversed ? 40 : -40, 0]);
  const rightX = useTransform(scrollYProgress, [0, 1], [reversed ? -40 : 40, 0]);
  const rightRot = useTransform(scrollYProgress, [0, 1], [reversed ? -2 : 2, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [0.4, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.955, 1]);

  if (!enabled) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
        <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>{children[0]}</div>
        <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>{children[1]}</div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center overflow-hidden"
    >
      <motion.div
        style={{ x: leftX, opacity, scale }}
        className={`lg:col-span-6 will-change-transform ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
      >
        {children[0]}
      </motion.div>
      <motion.div
        style={{ x: rightX, rotate: rightRot, opacity, scale }}
        className={`lg:col-span-6 will-change-transform ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
      >
        {children[1]}
      </motion.div>
    </div>
  );
}

function ProjectCardContent({
  project,
  onSelect,
  enablePointerEffects,
  isInteractive = true,
}: {
  project: ProjectItem;
  onSelect: (p: ProjectItem) => void;
  enablePointerEffects: boolean;
  isInteractive?: boolean;
}) {
  const textCol = (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-center gap-2.5 mb-3">
        <span
          className="font-mono-tech text-xs font-semibold tracking-[0.14em]"
          style={{ color: 'var(--accent-teal-highlight)' }}
        >
          {project.number}
        </span>
        <span className="h-3 w-px" style={{ backgroundColor: 'var(--border-strong)' }} />
        {project.categories.map((cat) => (
          <span
            key={cat}
            className="font-mono-tech text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 rounded-full"
            style={{
              backgroundColor: 'rgba(99, 102, 241, 0.1)',
              color: 'var(--accent-indigo-hover)',
              border: '1px solid rgba(129, 140, 248, 0.22)',
            }}
          >
            {cat}
          </span>
        ))}
        {project.period && (
          <span className="font-mono-tech text-[10px]" style={{ color: 'var(--text-muted)' }}>
            · {project.period}
          </span>
        )}
        {project.teamTag && (
          <span
            className="font-mono-tech text-[10px] px-2 py-0.5 rounded-full"
            style={{
              backgroundColor: 'rgba(20, 184, 166, 0.1)',
              color: 'var(--accent-teal-highlight)',
              border: '1px solid rgba(45, 212, 191, 0.22)',
            }}
          >
            {project.teamTag}
          </span>
        )}
      </div>

      <h3
        className="font-display text-2xl sm:text-[1.9rem] font-bold tracking-[-0.028em] leading-[1.14]"
        style={{ color: 'var(--text-primary)' }}
      >
        {project.title}
      </h3>
      <p className="mt-1 font-mono-tech text-[12px]" style={{ color: 'var(--text-muted)' }}>
        {project.subtitle}
      </p>

      <p
        className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.68]"
        style={{ color: 'var(--text-secondary)' }}
      >
        {project.summary}
      </p>

      {project.contribution && (
        <div
          className="mt-4 rounded-xl p-3.5"
          style={{
            backgroundColor: 'rgba(20, 184, 166, 0.06)',
            border: '1px solid rgba(45, 212, 191, 0.2)',
          }}
        >
          <span
            className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] mb-1.5"
            style={{ color: 'var(--accent-teal-highlight)' }}
          >
            <Layers className="h-3 w-3" />
            My Contribution
          </span>
          <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
            {project.contribution.join(' ')}
          </p>
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md"
            style={{
              backgroundColor: 'var(--surface-elevated)',
              border: '1px solid var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            {t}
          </span>
        ))}
      </div>

      {isInteractive && (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-[13px] font-semibold transition-all cursor-pointer hover:brightness-110"
            style={{
              background: 'var(--signature-gradient)',
              color: 'var(--on-signature)',
            }}
          >
            <span>Inspect Architecture</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium transition-colors"
              style={{
                backgroundColor: 'var(--card-glass)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>{project.repoName ?? 'Repository'}</span>
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-1.5 font-mono-tech text-[10.5px]"
              style={{ color: 'var(--text-muted)' }}
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              Case study only (repo not public)
            </span>
          )}
        </div>
      )}
    </div>
  );

  const visualCol = (
    <ProjectTiltFrame
      onClick={() => onSelect(project)}
      ariaLabel={`Open detail drawer for ${project.title}`}
      enabled={enablePointerEffects && isInteractive}
    >
      <ProjectIllustration type={project.illustrationType} />
    </ProjectTiltFrame>
  );

  return { textCol, visualCol };
}

export function Projects() {
  const [activeTab, setActiveTab] = useState<FilterTab>('All Projects');
  const [viewMode, setViewMode] = useState<'deck' | 'editorial'>('deck');
  const [deckIndex, setDeckIndex] = useState(0);
  const [dragDir, setDragDir] = useState(1);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const { enablePointerEffects, prefersReducedMotion, isCompactOrTouch } = useReducedMotionSafe();

  const filtered =
    activeTab === 'All Projects'
      ? PORTFOLIO.projects
      : PORTFOLIO.projects.filter((p) =>
          p.categories.includes(activeTab as ProjectItem['categories'][number])
        );

  const safeIndex = Math.min(deckIndex, Math.max(filtered.length - 1, 0));
  const currentProject = filtered[safeIndex];

  useEffect(() => {
    setDeckIndex(0);
  }, [activeTab]);

  const paginate = (dir: number) => {
    if (filtered.length <= 1) return;
    setDragDir(dir);
    setDeckIndex((prev) => (prev + dir + filtered.length) % filtered.length);
  };

  const jumpTo = (target: number) => {
    if (target === safeIndex) return;
    setDragDir(target > safeIndex ? 1 : -1);
    setDeckIndex(target);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (filtered.length <= 1) return;
    if (info.offset.x < -75 || info.velocity.x < -420) {
      paginate(1);
    } else if (info.offset.x > 75 || info.velocity.x > 420) {
      paginate(-1);
    }
  };

  const deckVariants = {
    enter: (dir: number) => ({
      x: prefersReducedMotion ? 0 : dir > 0 ? 120 : -120,
      opacity: 0,
      scale: prefersReducedMotion ? 1 : 0.94,
      rotateY: prefersReducedMotion || isCompactOrTouch ? 0 : dir > 0 ? 8 : -8,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
    },
    exit: (dir: number) => ({
      x: prefersReducedMotion ? 0 : dir > 0 ? -120 : 120,
      opacity: 0,
      scale: prefersReducedMotion ? 1 : 0.94,
      rotateY: prefersReducedMotion || isCompactOrTouch ? 0 : dir > 0 ? -8 : 8,
    }),
  };

  return (
    <section id="projects" className="relative py-24 sm:py-32 overflow-x-clip">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeader
          index="04"
          eyebrow="Featured Projects"
          title="Systems built to solve real problems."
          subtitle="Swipe or drag through the 3D project deck, or switch to Editorial View for scroll-driven opposing splits."
        />

        {/* Controls Bar: Filter Tabs + View Mode Switcher */}
        <div className="mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              const count =
                tab === 'All Projects'
                  ? PORTFOLIO.projects.length
                  : PORTFOLIO.projects.filter((p) =>
                      p.categories.includes(tab as ProjectItem['categories'][number])
                    ).length;

              return (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className="relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium transition-colors cursor-pointer"
                  style={{
                    color: isActive ? 'var(--on-signature)' : 'var(--text-secondary)',
                    border: isActive
                      ? '1px solid transparent'
                      : '1px solid var(--border-hairline)',
                    backgroundColor: isActive ? 'transparent' : 'var(--card-glass)',
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full -z-10"
                      style={{ background: 'var(--signature-gradient)' }}
                    />
                  )}
                  <span>{tab}</span>
                  <span className="font-mono-tech text-[10px] opacity-75">{count}</span>
                </button>
              );
            })}
          </div>

          {/* Mode Toggle: Swipe Deck vs Editorial Scroll */}
          <div
            className="inline-flex self-start items-center gap-1 rounded-full p-1"
            style={{
              backgroundColor: 'var(--card-glass)',
              border: '1px solid var(--border-hairline)',
            }}
            role="group"
            aria-label="Project layout mode"
          >
            {(
              [
                { id: 'deck', label: 'Swipe Deck', icon: MoveHorizontal },
                { id: 'editorial', label: 'Scroll View', icon: LayoutList },
              ] as const
            ).map((m) => {
              const Icon = m.icon;
              const active = viewMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setViewMode(m.id)}
                  className="relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] font-medium cursor-pointer transition-colors"
                  style={{
                    color: active ? 'var(--on-signature)' : 'var(--text-secondary)',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="project-view-mode"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full -z-10"
                      style={{ background: 'var(--signature-gradient)' }}
                    />
                  )}
                  <Icon className="h-3.5 w-3.5" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MODE 1: Interactive 3D Swipeable Deck */}
        {viewMode === 'deck' && currentProject && (
          <div
            className="relative"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') paginate(1);
              if (e.key === 'ArrowLeft') paginate(-1);
            }}
          >
            {/* Swipe Deck Stage */}
            <div className="relative" style={{ perspective: '1400px' }}>
              {/* Desktop subtle stacked back-card hint layer */}
              {filtered.length > 1 && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none hidden lg:block absolute inset-x-8 -bottom-3 top-6 rounded-2xl opacity-45"
                    style={{
                      backgroundColor: 'var(--card)',
                      border: '1px solid var(--border-hairline)',
                      transform: 'scale(0.96)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none hidden lg:block absolute inset-x-16 -bottom-6 top-12 rounded-2xl opacity-25"
                    style={{
                      backgroundColor: 'var(--card)',
                      border: '1px solid var(--border-hairline)',
                      transform: 'scale(0.92)',
                    }}
                  />
                </>
              )}

              <AnimatePresence mode="wait" custom={dragDir}>
                <motion.article
                  key={`${activeTab}-${currentProject.id}`}
                  custom={dragDir}
                  variants={deckVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 28,
                    mass: 0.85,
                  }}
                  drag={filtered.length > 1 ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragEnd={handleDragEnd}
                  whileDrag={{ scale: 0.985, cursor: 'grabbing' }}
                  className={filtered.length > 1 ? 'cursor-grab active:cursor-grabbing relative z-10' : 'relative z-10'}
                >
                  <SpotlightCard
                    className="p-5 sm:p-8 lg:p-10 shadow-2xl"
                    spotlightColor={
                      safeIndex % 2 === 0
                        ? 'rgba(99, 102, 241, 0.16)'
                        : 'rgba(20, 184, 166, 0.16)'
                    }
                  >
                    {(() => {
                      const content = ProjectCardContent({
                        project: currentProject,
                        onSelect: setSelected,
                        enablePointerEffects,
                      });
                      return (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                          <div className="lg:col-span-6">{content.textCol}</div>
                          <div className="lg:col-span-6">{content.visualCol}</div>
                        </div>
                      );
                    })()}
                  </SpotlightCard>
                </motion.article>
              </AnimatePresence>
            </div>

            {/* Deck Controls: Prev / Next + Numbered Quick-Jump Rail + Progress Bar */}
            {filtered.length > 1 && (
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-5">
                {/* Quick jump tabs */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {filtered.map((p, idx) => {
                    const active = idx === safeIndex;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => jumpTo(idx)}
                        className="relative inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] transition-colors cursor-pointer"
                        style={{
                          color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                          border: active
                            ? '1px solid rgba(45, 212, 191, 0.45)'
                            : '1px solid var(--border-hairline)',
                          backgroundColor: active ? 'rgba(20, 184, 166, 0.1)' : 'var(--card-glass)',
                        }}
                      >
                        <span style={{ color: active ? 'var(--accent-teal-highlight)' : 'inherit' }}>
                          {p.number}
                        </span>
                        <span className="hidden md:inline">{p.title.split(' ')[0]}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Hint + Arrow controls */}
                <div className="flex items-center gap-3">
                  <span
                    className="hidden sm:inline-flex items-center gap-1.5 font-mono-tech text-[10.5px] uppercase tracking-[0.14em] mr-1"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <Sparkles className="h-3 w-3" style={{ color: 'var(--accent-teal-highlight)' }} />
                    Drag / Swipe
                  </span>
                  <button
                    type="button"
                    onClick={() => paginate(-1)}
                    aria-label="Previous project"
                    className="flex h-10 w-10 items-center justify-center rounded-full transition-all hover:scale-105 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--card-glass)',
                      border: '1px solid var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => paginate(1)}
                    aria-label="Next project"
                    className="flex h-10 w-10 items-center justify-center rounded-full transition-all hover:scale-105 cursor-pointer"
                    style={{
                      background: 'var(--signature-gradient)',
                      color: 'var(--on-signature)',
                    }}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Smooth animated deck progress bar */}
            {filtered.length > 1 && (
              <div
                className="mt-5 h-[2px] w-full overflow-hidden rounded-full"
                style={{ backgroundColor: 'rgba(148, 163, 184, 0.14)' }}
              >
                <motion.div
                  animate={{ scaleX: (safeIndex + 1) / filtered.length }}
                  transition={{ type: 'spring', stiffness: 280, damping: 32 }}
                  className="h-full w-full origin-left rounded-full"
                  style={{
                    background: 'var(--signature-gradient)',
                    boxShadow: '0 0 10px rgba(45, 212, 191, 0.5)',
                  }}
                />
              </div>
            )}
          </div>
        )}

        {/* MODE 2: Editorial Scroll-Driven Opposing Splits */}
        {viewMode === 'editorial' && (
          <motion.div layout className="grid grid-cols-1 gap-7">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, idx) => {
                const reversed = idx % 2 === 1;
                const content = ProjectCardContent({
                  project,
                  onSelect: setSelected,
                  enablePointerEffects,
                });
                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <SpotlightCard
                      className="p-5 sm:p-7 lg:p-8"
                      spotlightColor={
                        idx % 2 === 0
                          ? 'rgba(99, 102, 241, 0.14)'
                          : 'rgba(20, 184, 166, 0.14)'
                      }
                    >
                      <EditorialScrollSplit
                        reversed={reversed}
                        enabled={!prefersReducedMotion && !isCompactOrTouch}
                      >
                        {[content.textCol, content.visualCol]}
                      </EditorialScrollSplit>
                    </SpotlightCard>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <ProjectDrawer project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
