import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, CheckCircle2, Database, FileSearch, Layers, Server } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

gsap.registerPlugin(ScrollTrigger);

const WORKFLOW_NODES = [
  {
    id: 'intake',
    label: 'Assessment Input',
    detail: 'Structured competency & prompt evaluation records',
    icon: BookOpen,
  },
  {
    id: 'backend',
    label: 'FastAPI Backend',
    detail: 'Python service layer processing assessment data',
    icon: Server,
  },
  {
    id: 'rag',
    label: 'RAG Components',
    detail: 'Context organization for question selection & testing',
    icon: FileSearch,
  },
  {
    id: 'eval',
    label: 'Evaluation Data',
    detail: 'Organized outputs supporting competency review',
    icon: Layers,
  },
];

export function Experience() {
  const spineRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [activeNode, setActiveNode] = useState(0);
  const { prefersReducedMotion } = useReducedMotionSafe();

  useEffect(() => {
    if (prefersReducedMotion || !spineRef.current || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const t = window.setInterval(() => {
      setActiveNode((n) => (n + 1) % WORKFLOW_NODES.length);
    }, 2600);
    return () => window.clearInterval(t);
  }, [prefersReducedMotion]);

  return (
    <section id="experience" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeader
          index="03"
          eyebrow="Experience"
          title="Applied engineering in practice."
          subtitle="Hands-on industry contribution building backend services and RAG-based assessment workflows."
        />

        <div className="relative pl-7 sm:pl-12">
          {/* Base hairline spine */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-px"
            style={{ backgroundColor: 'var(--border-hairline)' }}
          />
          {/* Scroll-drawn glowing gradient spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-[2px] -ml-[0.5px] origin-top rounded-full"
            style={{
              background: 'var(--signature-gradient)',
              boxShadow: '0 0 14px rgba(45, 212, 191, 0.45)',
              transform: prefersReducedMotion ? 'scaleY(1)' : 'scaleY(0)',
            }}
          />

          {PORTFOLIO.experience.map((exp) => (
            <div key={exp.company} className="relative">
              {/* Timeline marker node */}
              <div
                aria-hidden="true"
                className="absolute -left-[27px] sm:-left-[41px] top-7 flex h-4 w-4 items-center justify-center rounded-full"
                style={{
                  backgroundColor: 'var(--bg)',
                  border: '2px solid var(--accent-teal-highlight)',
                  boxShadow: '0 0 16px rgba(45, 212, 191, 0.45)',
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: 'var(--accent-indigo-hover)' }}
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="p-6 sm:p-9">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                    {/* Details column */}
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span
                          className="font-mono-tech text-[11px] font-medium px-2.5 py-1 rounded-full"
                          style={{
                            backgroundColor: 'rgba(99, 102, 241, 0.12)',
                            color: 'var(--accent-indigo-hover)',
                            border: '1px solid rgba(129, 140, 248, 0.28)',
                          }}
                        >
                          {exp.period}
                        </span>
                        <span
                          className="font-mono-tech text-[11px]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {exp.company}
                        </span>
                      </div>

                      <h3
                        className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em]"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {exp.role}
                      </h3>

                      <div
                        className="mt-3 inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium"
                        style={{
                          backgroundColor: 'var(--surface-elevated)',
                          border: '1px solid var(--border-hairline)',
                          color: 'var(--accent-teal-highlight)',
                        }}
                      >
                        <Database className="h-3.5 w-3.5 shrink-0" />
                        <span>{exp.project}</span>
                      </div>

                      <p
                        className="mt-4 text-[15px] leading-relaxed"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {exp.description}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {exp.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[14.5px] leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 mt-1"
                              style={{ color: 'var(--accent-teal-highlight)' }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {exp.badges.map((badge) => (
                          <span
                            key={badge}
                            className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md"
                            style={{
                              backgroundColor: 'var(--surface-elevated)',
                              border: '1px solid var(--border-hairline)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Conceptual AI Assessment Workflow Diagram */}
                    <div className="lg:col-span-5 flex flex-col">
                      <div
                        className="flex-1 rounded-xl p-5 flex flex-col justify-between"
                        style={{
                          backgroundColor: 'var(--terminal-bg)',
                          border: '1px solid var(--border-hairline)',
                        }}
                      >
                        <div className="flex items-center justify-between mb-4 pb-3" style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: '#94A3B8' }}>
                            PECS · Assessment Flow
                          </span>
                          <span
                            className="font-mono-tech text-[9.5px] px-2 py-0.5 rounded-full"
                            style={{
                              backgroundColor: 'rgba(148, 163, 184, 0.12)',
                              color: '#CBD5E1',
                              border: '1px solid rgba(148, 163, 184, 0.2)',
                            }}
                          >
                            Conceptual Illustration
                          </span>
                        </div>

                        <div className="space-y-2.5">
                          {WORKFLOW_NODES.map((node, i) => {
                            const Icon = node.icon;
                            const isActive = activeNode === i;
                            return (
                              <button
                                key={node.id}
                                type="button"
                                onClick={() => setActiveNode(i)}
                                className="w-full text-left rounded-lg px-3.5 py-3 transition-all duration-300 cursor-pointer flex items-start gap-3"
                                style={{
                                  backgroundColor: isActive
                                    ? 'rgba(99, 102, 241, 0.14)'
                                    : 'rgba(16, 24, 40, 0.65)',
                                  border: isActive
                                    ? '1px solid rgba(45, 212, 191, 0.45)'
                                    : '1px solid rgba(148, 163, 184, 0.12)',
                                }}
                              >
                                <div
                                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md"
                                  style={{
                                    backgroundColor: isActive
                                      ? 'rgba(45, 212, 191, 0.16)'
                                      : 'rgba(148, 163, 184, 0.08)',
                                    color: isActive ? '#2DD4BF' : '#94A3B8',
                                  }}
                                >
                                  <Icon className="h-3.5 w-3.5" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-mono-tech text-[11.5px] font-medium text-slate-100">
                                      0{i + 1}. {node.label}
                                    </span>
                                    {isActive && (
                                      <span
                                        className="h-1.5 w-1.5 rounded-full shrink-0"
                                        style={{ backgroundColor: '#2DD4BF' }}
                                      />
                                    )}
                                  </div>
                                  <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                                    {node.detail}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        <p className="mt-4 font-mono-tech text-[10px] text-slate-500">
                          Click any stage to inspect · High-level non-confidential diagram
                        </p>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
