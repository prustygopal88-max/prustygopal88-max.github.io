import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Layers } from 'lucide-react';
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
  const rotateY = useTransform(sx, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [4.5, -4.5]);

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

function ScrollDepthProjectCard({
  children,
  enabled,
}: {
  children: React.ReactNode;
  enabled: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'center 56%'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [34, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.965, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [0.45, 1]);

  return (
    <motion.div
      ref={ref}
      style={enabled ? { y, scale, opacity } : undefined}
    >
      {children}
    </motion.div>
  );
}

export function Projects() {
  const [activeTab, setActiveTab] = useState<FilterTab>('All Projects');
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const { enablePointerEffects, prefersReducedMotion } = useReducedMotionSafe();

  const filtered =
    activeTab === 'All Projects'
      ? PORTFOLIO.projects
      : PORTFOLIO.projects.filter((p) =>
          p.categories.includes(activeTab as ProjectItem['categories'][number])
        );

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="flex-1">
            <SectionHeader
              index="04"
              eyebrow="Featured Projects"
              title="Systems built to solve real problems."
              subtitle="Click any project card to inspect architecture, scope, and verified links. Visuals are animated conceptual illustrations."
            />
          </div>
        </div>

        {/* Filter Tabs with shared-element active indicator */}
        <div
          role="tablist"
          aria-label="Filter projects by domain"
          className="mb-10 flex flex-wrap gap-2"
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
                <span
                  className="font-mono-tech text-[10px] opacity-75"
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Editorial Bento/Split Project Cards */}
        <motion.div layout className="grid grid-cols-1 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.985 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={enablePointerEffects ? { y: -3 } : undefined}
                >
                  <ScrollDepthProjectCard enabled={!prefersReducedMotion}>
                    <SpotlightCard
                    className="p-5 sm:p-7 lg:p-8"
                    spotlightColor={
                      idx % 2 === 0
                        ? 'rgba(99, 102, 241, 0.14)'
                        : 'rgba(20, 184, 166, 0.14)'
                    }
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
                      {/* Text side */}
                      <div
                        className={`lg:col-span-6 flex flex-col ${
                          reversed ? 'lg:order-2' : 'lg:order-1'
                        }`}
                      >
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
                            <span
                              className="font-mono-tech text-[10px]"
                              style={{ color: 'var(--text-muted)' }}
                            >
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
                        <p
                          className="mt-1 font-mono-tech text-[12px]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {project.subtitle}
                        </p>

                        <p
                          className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.68]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {project.summary}
                        </p>

                        {/* Highlighted personal contribution for team projects */}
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

                        {/* Tech badges */}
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

                        {/* Actions */}
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setSelected(project)}
                            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-[13px] font-semibold transition-all cursor-pointer hover:brightness-110"
                            style={{
                              background: 'var(--signature-gradient)',
                              color: 'var(--on-signature)',
                            }}
                          >
                            <span>Inspect Architecture</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>

                          {project.repoUrl && (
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
                          )}

                          {!project.repoUrl && (
                            <span
                              className="inline-flex items-center gap-1.5 font-mono-tech text-[10.5px]"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              <FolderGit2 className="h-3.5 w-3.5" />
                              Case study only (repo not public)
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Illustration side */}
                      <div
                        className={`lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
                      >
                        <ProjectTiltFrame
                          onClick={() => setSelected(project)}
                          ariaLabel={`Open detail drawer for ${project.title}`}
                          enabled={enablePointerEffects}
                        >
                          <ProjectIllustration type={project.illustrationType} />
                        </ProjectTiltFrame>
                      </div>
                    </div>
                  </SpotlightCard>
                  </ScrollDepthProjectCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectDrawer project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
