import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AudioLines, Cloud, FileUp, Image, Search, ShieldCheck, Video } from 'lucide-react';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

interface IllustrationProps {
  type: 'forensiq' | 'fedcredit' | 'fakemedia' | 'multicloud';
  compact?: boolean;
}

function IllustrationFrame({
  label,
  children,
  compact,
}: {
  label: string;
  children: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl flex flex-col justify-between ${
        compact ? 'p-4 min-h-[210px]' : 'p-5 min-h-[245px] sm:min-h-[270px]'
      }`}
      style={{
        backgroundColor: '#070B14',
        border: '1px solid rgba(148, 163, 184, 0.14)',
        backgroundImage:
          'radial-gradient(rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(135deg, rgba(99,102,241,0.08), rgba(20,184,166,0.05))',
        backgroundSize: '20px 20px, 100% 100%',
      }}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-slate-600/80" />
          <span className="h-2 w-2 rounded-full bg-slate-600/60" />
          <span className="h-2 w-2 rounded-full bg-slate-600/40" />
          <span className="ml-2 font-mono-tech text-[10px] text-slate-400 tracking-wider uppercase truncate">
            {label}
          </span>
        </div>
        <span
          className="font-mono-tech text-[9.5px] px-2 py-0.5 rounded-full shrink-0"
          style={{
            backgroundColor: 'rgba(148, 163, 184, 0.1)',
            border: '1px solid rgba(148, 163, 184, 0.2)',
            color: '#CBD5E1',
          }}
        >
          Conceptual Illustration
        </span>
      </div>
      <div className="relative flex-1 flex flex-col justify-center">{children}</div>
    </div>
  );
}

function ForensiqVisual({ compact }: { compact?: boolean }) {
  const [step, setStep] = useState(0);
  const { prefersReducedMotion } = useReducedMotionSafe();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const t = window.setInterval(() => setStep((s) => (s + 1) % 4), 1900);
    return () => window.clearInterval(t);
  }, [prefersReducedMotion]);

  const pipeline = [
    'Natural Language Query',
    'NLP Processing',
    'Event Retrieval',
    'Investigation Results',
  ];

  return (
    <IllustrationFrame label="forensiq.console" compact={compact}>
      {/* Query bar */}
      <div
        className="flex items-center gap-2 rounded-lg px-3 py-2 mb-4"
        style={{
          backgroundColor: 'rgba(16, 24, 40, 0.9)',
          border: '1px solid rgba(129, 140, 248, 0.35)',
        }}
      >
        <Search className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
        <p className="font-mono-tech text-[10.5px] sm:text-[11px] text-slate-100 leading-snug">
          &ldquo;Show failed login attempts before a successful login.&rdquo;
        </p>
      </div>

      {/* 4-stage pipeline */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
        {pipeline.map((label, i) => {
          const active = step === i;
          return (
            <div
              key={label}
              className="rounded-lg px-2 py-2 text-center transition-all duration-300"
              style={{
                backgroundColor: active
                  ? 'rgba(45, 212, 191, 0.14)'
                  : 'rgba(16, 24, 40, 0.65)',
                border: active
                  ? '1px solid rgba(45, 212, 191, 0.55)'
                  : '1px solid rgba(148, 163, 184, 0.14)',
              }}
            >
              <span
                className="block font-mono-tech text-[9px] uppercase mb-0.5"
                style={{ color: active ? '#2DD4BF' : '#64748B' }}
              >
                0{i + 1}
              </span>
              <span className="block text-[9.5px] font-medium leading-tight text-slate-200">
                {label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Sample conceptual log sequence */}
      <div className="rounded-lg p-2.5 space-y-1.5 font-mono-tech text-[9.5px]" style={{ backgroundColor: 'rgba(11,17,32,0.85)', border: '1px solid rgba(148,163,184,0.1)' }}>
        <div className="flex items-center justify-between text-slate-400">
          <span>event: login_attempt</span>
          <span style={{ color: '#F59E0B' }}>failed</span>
        </div>
        <div className="flex items-center justify-between text-slate-400">
          <span>event: login_attempt</span>
          <span style={{ color: '#2DD4BF' }}>successful</span>
        </div>
        <div className="flex items-center justify-between text-slate-400">
          <span>event: usb_activity</span>
          <span className="text-indigo-300">matched</span>
        </div>
      </div>
    </IllustrationFrame>
  );
}

function FedCreditVisual({ compact }: { compact?: boolean }) {
  const { prefersReducedMotion } = useReducedMotionSafe();

  const banks = [
    { name: 'Bank A', tag: 'My Module', cx: 52, cy: 130, highlight: true },
    { name: 'Bank B', tag: 'Local Node', cx: 200, cy: 130, highlight: false },
    { name: 'Bank C', tag: 'Local Node', cx: 348, cy: 130, highlight: false },
  ];

  return (
    <IllustrationFrame label="fedcredit.topology" compact={compact}>
      <svg viewBox="0 0 400 176" className="w-full h-auto overflow-visible" fill="none">
        {/* Connecting paths from each bank to central aggregator */}
        {banks.map((b, idx) => (
          <g key={b.name}>
            <path
              d={`M ${b.cx} ${b.cy - 22} Q ${(b.cx + 200) / 2} 66 200 48`}
              stroke={b.highlight ? 'rgba(45,212,191,0.55)' : 'rgba(129,140,248,0.38)'}
              strokeWidth={b.highlight ? 1.8 : 1.2}
              strokeDasharray="4 4"
            />
            {!prefersReducedMotion && (
              <motion.circle
                r={b.highlight ? 3.5 : 2.6}
                fill={b.highlight ? '#2DD4BF' : '#818CF8'}
                initial={{ cx: b.cx, cy: b.cy - 24, opacity: 0 }}
                animate={{
                  cx: [b.cx, (b.cx + 200) / 2, 200],
                  cy: [b.cy - 24, 68, 48],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  delay: idx * 0.75,
                  ease: 'easeInOut',
                }}
              />
            )}
          </g>
        ))}

        {/* Central Aggregator */}
        <rect
          x="130"
          y="10"
          width="140"
          height="38"
          rx="10"
          fill="#101828"
          stroke="url(#fed-grad)"
          strokeWidth="1.5"
        />
        <text x="200" y="27" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          Central Aggregator
        </text>
        <text x="200" y="40" textAnchor="middle" fill="#2DD4BF" fontSize="8" fontFamily="JetBrains Mono, monospace">
          Flower · Model Updates
        </text>

        {/* Bank Nodes */}
        {banks.map((b) => (
          <g key={b.name}>
            <rect
              x={b.cx - 44}
              y={b.cy - 20}
              width="88"
              height="48"
              rx="10"
              fill={b.highlight ? 'rgba(20,184,166,0.12)' : '#101828'}
              stroke={b.highlight ? '#2DD4BF' : 'rgba(148,163,184,0.28)'}
              strokeWidth={b.highlight ? 1.5 : 1}
            />
            <text x={b.cx} y={b.cy - 2} textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="Space Grotesk, sans-serif" fontWeight="600">
              {b.name}
            </text>
            <text x={b.cx} y={b.cy + 11} textAnchor="middle" fill={b.highlight ? '#2DD4BF' : '#94A3B8'} fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              {b.tag}
            </text>
            <text x={b.cx} y={b.cy + 22} textAnchor="middle" fill="#64748B" fontSize="6.8" fontFamily="JetBrains Mono, monospace">
              raw data stays local
            </text>
          </g>
        ))}

        <defs>
          <linearGradient id="fed-grad" x1="130" y1="10" x2="270" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#2DD4BF" />
          </linearGradient>
        </defs>
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[9.5px] text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3 w-3 text-teal-400" />
          Raw customer data stays local
        </span>
        <span className="text-indigo-300">SHAP · LIME Explainability</span>
      </div>
    </IllustrationFrame>
  );
}

function FakeMediaVisual({ compact }: { compact?: boolean }) {
  const { prefersReducedMotion } = useReducedMotionSafe();

  const tracks = [
    { name: 'Image', icon: Image, color: '#818CF8', bars: [62, 40, 78, 52, 70] },
    { name: 'Video', icon: Video, color: '#38BDF8', bars: [48, 82, 55, 68, 44] },
    { name: 'Audio', icon: AudioLines, color: '#2DD4BF', bars: [74, 34, 88, 46, 64] },
  ];

  return (
    <IllustrationFrame label="multimodal.scanner" compact={compact}>
      <div className="relative space-y-2.5 overflow-hidden rounded-lg p-3" style={{ backgroundColor: 'rgba(11,17,32,0.85)', border: '1px solid rgba(148,163,184,0.12)' }}>
        {/* Animated scan sweep beam */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            animate={{ x: ['-10%', '110%'] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-10"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(45,212,191,0.22), transparent)',
            }}
          />
        )}

        {tracks.map((track) => {
          const Icon = track.icon;
          return (
            <div key={track.name} className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 w-16 shrink-0">
                <Icon className="h-3.5 w-3.5" style={{ color: track.color }} />
                <span className="font-mono-tech text-[10px] text-slate-200">{track.name}</span>
              </div>
              <div className="flex-1 flex items-center gap-1.5 h-6">
                {track.bars.map((h, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-sm transition-all"
                    style={{
                      height: `${h}%`,
                      backgroundColor: track.color,
                      opacity: 0.25 + (i % 3) * 0.2,
                    }}
                  />
                ))}
              </div>
              <span className="font-mono-tech text-[9px] text-slate-500 shrink-0">scan</span>
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {['SVM', 'Random Forest', 'XGBoost'].map((model) => (
            <span
              key={model}
              className="font-mono-tech text-[9.5px] px-2 py-0.5 rounded"
              style={{
                backgroundColor: 'rgba(16, 24, 40, 0.9)',
                border: '1px solid rgba(148, 163, 184, 0.16)',
                color: '#CBD5E1',
              }}
            >
              {model}
            </span>
          ))}
        </div>
        <span className="font-mono-tech text-[9.5px] text-teal-400">Flask Web App</span>
      </div>
    </IllustrationFrame>
  );
}

function MultiCloudVisual({ compact }: { compact?: boolean }) {
  const { prefersReducedMotion } = useReducedMotionSafe();

  const clouds = [
    { label: 'Cloud Node A', cx: 56, cy: 130, color: '#818CF8' },
    { label: 'Cloud Node B', cx: 200, cy: 130, color: '#38BDF8' },
    { label: 'Cloud Node C', cx: 344, cy: 130, color: '#2DD4BF' },
  ];

  return (
    <IllustrationFrame label="multicloud.sync" compact={compact}>
      <svg viewBox="0 0 400 168" className="w-full h-auto overflow-visible" fill="none">
        {clouds.map((node, i) => (
          <g key={node.label}>
            <path
              d={`M 200 50 Q ${(200 + node.cx) / 2} 78 ${node.cx} ${node.cy - 22}`}
              stroke={`${node.color}80`}
              strokeWidth="1.4"
              strokeDasharray="4 4"
            />
            {!prefersReducedMotion && (
              <motion.circle
                r="3"
                fill={node.color}
                initial={{ cx: 200, cy: 50, opacity: 0 }}
                animate={{
                  cx: [200, (200 + node.cx) / 2, node.cx],
                  cy: [50, 78, node.cy - 22],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: i * 0.6,
                  ease: 'easeInOut',
                }}
              />
            )}
          </g>
        ))}

        {/* Web Interface Hub */}
        <rect x="128" y="10" width="144" height="40" rx="10" fill="#101828" stroke="rgba(129,140,248,0.5)" strokeWidth="1.3" />
        <text x="200" y="27" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          Backup Interface
        </text>
        <text x="200" y="40" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">
          Upload · Manage
        </text>

        {/* Storage Nodes */}
        {clouds.map((node) => (
          <g key={node.label}>
            <rect
              x={node.cx - 46}
              y={node.cy - 20}
              width="92"
              height="44"
              rx="10"
              fill="#101828"
              stroke={`${node.color}70`}
              strokeWidth="1.2"
            />
            <text x={node.cx} y={node.cy - 2} textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontFamily="Space Grotesk, sans-serif" fontWeight="600">
              {node.label}
            </text>
            <text x={node.cx} y={node.cy + 12} textAnchor="middle" fill={node.color} fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              storage target
            </text>
          </g>
        ))}
      </svg>

      <div className="mt-2 flex items-center justify-between font-mono-tech text-[9.5px] text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <FileUp className="h-3 w-3 text-indigo-400" />
          File upload &amp; sync
        </span>
        <span className="inline-flex items-center gap-1.5 text-teal-400">
          <Cloud className="h-3 w-3" />
          Multi-cloud storage
        </span>
      </div>
    </IllustrationFrame>
  );
}

export function ProjectIllustration({ type, compact = false }: IllustrationProps) {
  switch (type) {
    case 'forensiq':
      return <ForensiqVisual compact={compact} />;
    case 'fedcredit':
      return <FedCreditVisual compact={compact} />;
    case 'fakemedia':
      return <FakeMediaVisual compact={compact} />;
    case 'multicloud':
      return <MultiCloudVisual compact={compact} />;
  }
}
