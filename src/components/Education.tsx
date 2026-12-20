import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Cloud, GraduationCap, Sparkles } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

function AnimatedCGPA({ value }: { value: string }) {
  const target = parseFloat(value);
  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  const { prefersReducedMotion } = useReducedMotionSafe();

  useEffect(() => {
    if (prefersReducedMotion || !ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          const duration = 900;
          const startTime = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay((target * eased).toFixed(1));
            if (p < 1) requestAnimationFrame(tick);
            else setDisplay(value);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [prefersReducedMotion, target, value]);

  return (
    <span ref={ref} className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.04em] gradient-text">
      {display}
    </span>
  );
}

export function Education() {
  const edu = PORTFOLIO.education;

  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeader
          index="06"
          eyebrow="Education & Credentials"
          title="Academic foundation & specialized training."
        />

        {/* Engineering Degree Card (HSC/SSC intentionally omitted per instruction) */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        >
          <SpotlightCard className="p-7 sm:p-9 mb-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: 'rgba(99, 102, 241, 0.14)',
                      border: '1px solid rgba(129, 140, 248, 0.26)',
                    }}
                  >
                    <GraduationCap className="h-5 w-5" style={{ color: 'var(--accent-indigo-hover)' }} />
                  </div>
                  <span
                    className="font-mono-tech text-xs px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      border: '1px solid var(--border-hairline)',
                      color: 'var(--accent-teal-highlight)',
                    }}
                  >
                    {edu.period}
                  </span>
                </div>

                <h3
                  className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {edu.institution}
                </h3>
                <p className="mt-2 text-base sm:text-lg" style={{ color: 'var(--text-secondary)' }}>
                  {edu.degree}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div
                    className="rounded-xl p-4"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--text-muted)' }}>
                      Professional Elective
                    </span>
                    <div className="mt-1 text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {edu.elective}
                    </div>
                  </div>
                  <div
                    className="rounded-xl p-4"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent-teal-highlight)' }}>
                      <Sparkles className="h-3 w-3" />
                      Honors Degree
                    </span>
                    <div className="mt-1 text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {edu.honors}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col items-start lg:items-center justify-center rounded-2xl p-6 lg:border-l" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--surface-elevated)' }}>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] mb-1" style={{ color: 'var(--text-muted)' }}>
                  Current CGPA
                </span>
                <AnimatedCGPA value={edu.cgpa} />
                <span className="mt-2 font-mono-tech text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {edu.cgpaNote}
                </span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Two Refined Certification & Training Cards (No fake IDs or URLs) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PORTFOLIO.credentials.map((cred, idx) => {
            const Icon = cred.type === 'Certification' ? Award : Cloud;
            const accent = cred.type === 'Certification' ? 'var(--accent-indigo-hover)' : 'var(--accent-teal-highlight)';
            return (
              <motion.div
                key={cred.title}
                initial={{ opacity: 0, y: 22, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.56, delay: idx * 0.09, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard
                  className="h-full p-6 sm:p-7"
                  spotlightColor={
                    cred.type === 'Certification'
                      ? 'rgba(99, 102, 241, 0.14)'
                      : 'rgba(20, 184, 166, 0.14)'
                  }
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor:
                          cred.type === 'Certification'
                            ? 'rgba(99, 102, 241, 0.12)'
                            : 'rgba(20, 184, 166, 0.12)',
                        border: `1px solid ${
                          cred.type === 'Certification'
                            ? 'rgba(129, 140, 248, 0.24)'
                            : 'rgba(45, 212, 191, 0.24)'
                        }`,
                      }}
                    >
                      <Icon className="h-5 w-5" style={{ color: accent }} />
                    </div>
                    <div>
                      <span
                        className="font-mono-tech text-[10px] uppercase tracking-[0.16em]"
                        style={{ color: accent }}
                      >
                        {cred.type} · {cred.issuer}
                      </span>
                      <h3
                        className="mt-1 font-display text-lg font-semibold tracking-tight"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {cred.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {cred.description}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
