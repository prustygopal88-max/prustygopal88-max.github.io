import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Network, Server, Wrench } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  languages: Code2,
  database: Database,
  ml: Cpu,
  federated: Network,
  backend: Server,
  tools: Wrench,
};

export function Skills() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeConnections = hoveredId
    ? PORTFOLIO.skills.find((s) => s.id === hoveredId)?.connectsTo ?? []
    : [];

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Stack"
          title="Connected capabilities across the AI stack."
          subtitle="Hover any domain card to highlight related areas across data, modeling, federated systems, and backend delivery."
        />

        {/* Subtle connecting topology background on desktop */}
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 520"
            preserveAspectRatio="none"
            className="pointer-events-none hidden lg:block absolute inset-0 h-full w-full -z-0 opacity-60"
          >
            <path
              d="M 180 120 C 320 120, 380 260, 500 260 C 650 260, 700 120, 820 120"
              fill="none"
              stroke="rgba(129,140,248,0.16)"
              strokeWidth="1.2"
              className="dash-flow"
            />
            <path
              d="M 180 390 C 320 390, 380 260, 500 260 C 650 260, 700 390, 820 390"
              fill="none"
              stroke="rgba(45,212,191,0.16)"
              strokeWidth="1.2"
              className="dash-flow"
            />
            <path
              d="M 500 120 L 500 390"
              fill="none"
              stroke="rgba(148,163,184,0.12)"
              strokeWidth="1"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {PORTFOLIO.skills.map((group, idx) => {
              const Icon = ICON_MAP[group.id] ?? Cpu;
              const isHovered = hoveredId === group.id;
              const isConnected = activeConnections.includes(group.id);
              const isDimmed = hoveredId !== null && !isHovered && !isConnected;

              // Balanced bento spans on lg (12 columns)
              const colSpan =
                group.id === 'ml'
                  ? 'lg:col-span-8'
                  : group.id === 'languages'
                  ? 'lg:col-span-4'
                  : group.id === 'database'
                  ? 'lg:col-span-4'
                  : group.id === 'federated'
                  ? 'lg:col-span-4'
                  : group.id === 'backend'
                  ? 'lg:col-span-4'
                  : 'lg:col-span-12';

              const accentColor =
                group.accent === 'indigo' ? 'var(--accent-indigo-hover)' : 'var(--accent-teal-highlight)';
              const spotColor =
                group.accent === 'indigo'
                  ? 'rgba(99, 102, 241, 0.16)'
                  : 'rgba(20, 184, 166, 0.16)';

              return (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: 28, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.065, ease: [0.22, 1, 0.36, 1] }}
                  className={`${colSpan} transition-opacity duration-300 ${isDimmed ? 'opacity-45' : 'opacity-100'}`}
                  onMouseEnter={() => setHoveredId(group.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <SpotlightCard
                    className="h-full p-6 sm:p-7"
                    spotlightColor={spotColor}
                    style={{
                      borderColor: isHovered
                        ? group.accent === 'indigo'
                          ? 'rgba(129, 140, 248, 0.5)'
                          : 'rgba(45, 212, 191, 0.5)'
                        : isConnected
                        ? 'rgba(148, 163, 184, 0.34)'
                        : undefined,
                    }}
                  >
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-xl shrink-0"
                          style={{
                            backgroundColor:
                              group.accent === 'indigo'
                                ? 'rgba(99, 102, 241, 0.12)'
                                : 'rgba(20, 184, 166, 0.12)',
                            border: `1px solid ${
                              group.accent === 'indigo'
                                ? 'rgba(129, 140, 248, 0.24)'
                                : 'rgba(45, 212, 191, 0.24)'
                            }`,
                          }}
                        >
                          <Icon className="h-4.5 w-4.5" style={{ color: accentColor }} />
                        </div>
                        <div>
                          <h3
                            className="font-display text-base sm:text-lg font-semibold tracking-tight leading-snug"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {group.category}
                          </h3>
                          <span
                            className="font-mono-tech text-[10px] tracking-[0.14em] uppercase"
                            style={{ color: isConnected ? accentColor : 'var(--text-muted)' }}
                          >
                            {isConnected ? 'Connected Domain' : `Domain ${group.index}`}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-[13.5px] leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
                      {group.summary}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono-tech text-[11.5px] px-2.5 py-1 rounded-lg transition-colors duration-200"
                          style={{
                            backgroundColor: 'var(--surface-elevated)',
                            color: 'var(--text-primary)',
                            border: '1px solid var(--border-hairline)',
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
