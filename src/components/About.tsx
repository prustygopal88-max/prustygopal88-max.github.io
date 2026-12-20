import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Database, Sparkles } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export function About() {
  const { prefersReducedMotion } = useReducedMotionSafe();

  const stages = [
    {
      title: 'Data',
      subtitle: 'Logs · Media · Tabular · Text',
      icon: Database,
      color: '#818CF8',
    },
    {
      title: 'ML Models',
      subtitle: 'NLP · RAG · FL · XAI',
      icon: Cpu,
      color: '#38BDF8',
    },
    {
      title: 'Intelligent Applications',
      subtitle: 'FastAPI · Flask · Interfaces',
      icon: Sparkles,
      color: '#2DD4BF',
    },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Engineering practical intelligence."
          subtitle="Combining machine learning rigor with reliable backend systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Primary Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="h-full p-7 sm:p-9">
              <div className="flex items-center justify-between mb-6 pb-4" style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--text-muted)' }}>
                  profile.bio
                </span>
                <span className="font-mono-tech text-[11px]" style={{ color: 'var(--accent-teal-highlight)' }}>
                  Mumbai, India
                </span>
              </div>
              <div className="space-y-4 text-[15px] sm:text-[15.5px] leading-[1.72]" style={{ color: 'var(--text-secondary)' }}>
                {PORTFOLIO.about.paragraphs.map((paragraph, i) => (
                  <p key={i} className={i === 0 ? 'font-normal' : ''} style={i === 0 ? { color: 'var(--text-primary)' } : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Bento Stack: 4 Metric Tiles + Compact Visual Pipeline Tile */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-5">
            {PORTFOLIO.about.metrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 26, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.56, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard
                  className="h-full p-5 sm:p-6 flex flex-col justify-between min-h-[138px]"
                  spotlightColor={
                    idx % 2 === 0 ? 'rgba(99, 102, 241, 0.18)' : 'rgba(20, 184, 166, 0.18)'
                  }
                >
                  <span
                    className="font-display text-3xl sm:text-[2.2rem] font-bold tracking-[-0.03em] leading-none gradient-text"
                  >
                    {metric.value}
                  </span>
                  <div className="mt-4">
                    <div
                      className="text-sm font-medium leading-snug"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {metric.label}
                    </div>
                    <div
                      className="mt-1 font-mono-tech text-[10.5px] leading-snug"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {metric.detail}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}

            {/* Animated Pipeline Visual Tile: Data -> ML Models -> Intelligent Applications */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.62, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="col-span-2"
            >
              <SpotlightCard className="p-5 sm:p-6" spotlightColor="rgba(45, 212, 191, 0.14)">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em]" style={{ color: 'var(--text-muted)' }}>
                    Systems Workflow
                  </span>
                  <span className="font-mono-tech text-[10px]" style={{ color: 'var(--accent-indigo-hover)' }}>
                    pipeline.flow
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
                  {stages.map((stage, i) => {
                    const Icon = stage.icon;
                    return (
                      <div key={stage.title} className="contents">
                        <motion.div
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  borderColor: [
                                    'rgba(148,163,184,0.14)',
                                    stage.color + '88',
                                    'rgba(148,163,184,0.14)',
                                  ],
                                }
                          }
                          transition={{
                            duration: 3.6,
                            repeat: Infinity,
                            delay: i * 1.1,
                            ease: 'easeInOut',
                          }}
                          className="flex-1 rounded-xl px-3 py-3 text-center sm:text-left"
                          style={{
                            backgroundColor: 'var(--surface-elevated)',
                            border: '1px solid var(--border-hairline)',
                          }}
                        >
                          <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                            <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: stage.color }} />
                            <span
                              className="text-xs font-semibold tracking-tight"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {stage.title}
                            </span>
                          </div>
                          <p className="font-mono-tech text-[9.5px] leading-snug" style={{ color: 'var(--text-muted)' }}>
                            {stage.subtitle}
                          </p>
                        </motion.div>

                        {i < stages.length - 1 && (
                          <div className="flex items-center justify-center py-0.5 sm:py-0 shrink-0">
                            <ArrowRight
                              className="h-3.5 w-3.5 rotate-90 sm:rotate-0"
                              style={{ color: 'var(--accent-teal-highlight)', opacity: 0.7 }}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
