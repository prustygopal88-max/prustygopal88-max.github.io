import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ExternalLink, Layers, UserCheck, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectIllustration } from './ProjectIllustrations';
import { GitHubIcon } from './Icons';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[100] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          />

          {/* Slide-over drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-[640px] flex-col overflow-hidden shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderLeft: '1px solid var(--border-strong)',
            }}
          >
            {/* Header */}
            <div
              className="flex items-start justify-between gap-4 px-6 py-5 shrink-0"
              style={{ borderBottom: '1px solid var(--border-hairline)' }}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span
                    className="font-mono-tech text-[11px] font-semibold"
                    style={{ color: 'var(--accent-teal-highlight)' }}
                  >
                    PROJECT {project.number}
                  </span>
                  {project.period && (
                    <span className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      · {project.period}
                    </span>
                  )}
                  {project.teamTag && (
                    <span
                      className="font-mono-tech text-[10px] px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: 'rgba(20, 184, 166, 0.12)',
                        color: 'var(--accent-teal-highlight)',
                      }}
                    >
                      {project.teamTag}
                    </span>
                  )}
                </div>
                <h3
                  id="drawer-project-title"
                  className="font-display text-2xl font-bold tracking-[-0.025em]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.title}
                </h3>
                <p className="font-mono-tech text-[11.5px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full cursor-pointer transition-colors"
                style={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">
              <ProjectIllustration type={project.illustrationType} compact />

              {/* Overview */}
              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] mb-2" style={{ color: 'var(--accent-indigo-hover)' }}>
                  Overview
                </h4>
                <p className="text-[14.5px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                  {project.summary}
                </p>
                <p className="mt-2.5 text-[14px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {project.problemFocus}
                </p>
              </div>

              {/* My Contribution (clearly separated when present) */}
              {project.contribution && (
                <div
                  className="rounded-xl p-4"
                  style={{
                    backgroundColor: 'rgba(20, 184, 166, 0.06)',
                    border: '1px solid rgba(45, 212, 191, 0.24)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-2.5">
                    <UserCheck className="h-4 w-4" style={{ color: 'var(--accent-teal-highlight)' }} />
                    <h4
                      className="font-mono-tech text-[11px] uppercase tracking-[0.16em]"
                      style={{ color: 'var(--accent-teal-highlight)' }}
                    >
                      My Contribution (Individual Scope)
                    </h4>
                  </div>
                  <ul className="space-y-2">
                    {project.contribution.map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-2 text-[13.5px] leading-relaxed"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 mt-1"
                          style={{ color: 'var(--accent-teal-highlight)' }}
                        />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technical Architecture (Conceptual) */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h4
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.16em]"
                    style={{ color: 'var(--accent-indigo-hover)' }}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    Technical Architecture
                  </h4>
                  <span
                    className="font-mono-tech text-[9.5px] px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: 'var(--card)',
                      border: '1px solid var(--border-hairline)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    Conceptual
                  </span>
                </div>
                <div className="space-y-2.5">
                  {project.architectureSteps.map((s, idx) => (
                    <div
                      key={s.label}
                      className="flex items-start gap-3 rounded-xl px-4 py-3"
                      style={{
                        backgroundColor: 'var(--card)',
                        border: '1px solid var(--border-hairline)',
                      }}
                    >
                      <span
                        className="font-mono-tech text-[11px] font-semibold mt-0.5 shrink-0"
                        style={{ color: 'var(--accent-teal-highlight)' }}
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-medium flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                          <span>{s.label}</span>
                          {idx < project.architectureSteps.length - 1 && (
                            <ArrowRight className="h-3 w-3 opacity-40" />
                          )}
                        </div>
                        <p className="mt-0.5 text-[13px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                          {s.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] mb-3" style={{ color: 'var(--accent-indigo-hover)' }}>
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {project.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-[14px] leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 mt-0.5"
                        style={{ color: 'var(--accent-indigo-hover)' }}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] mb-3" style={{ color: 'var(--accent-indigo-hover)' }}>
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono-tech text-[11.5px] px-3 py-1 rounded-lg"
                      style={{
                        backgroundColor: 'var(--card)',
                        border: '1px solid var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer actions */}
            {project.repoUrl && (
              <div
                className="px-6 py-4 flex items-center justify-between gap-3 shrink-0"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderTop: '1px solid var(--border-hairline)',
                }}
              >
                <span className="font-mono-tech text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                  Verified GitHub Repository
                </span>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold shrink-0"
                  style={{
                    background: 'var(--signature-gradient)',
                    color: 'var(--on-signature)',
                  }}
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>Open on GitHub</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
