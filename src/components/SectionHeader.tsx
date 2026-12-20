import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="flex items-center gap-3 mb-4">
        <span
          className="font-mono-tech text-[11px] font-medium tracking-[0.18em] uppercase px-2.5 py-1 rounded-full"
          style={{
            color: 'var(--accent-teal-highlight)',
            background: 'rgba(20, 184, 166, 0.08)',
            border: '1px solid rgba(45, 212, 191, 0.2)',
          }}
        >
          {index} · {eyebrow}
        </span>
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="h-px flex-1 origin-left max-w-[220px]"
          style={{
            background:
              'linear-gradient(90deg, rgba(129, 140, 248, 0.45), rgba(45, 212, 191, 0.2), transparent)',
          }}
        />
      </div>

      <div className="overflow-hidden">
        <motion.h2
          initial={{ opacity: 0, y: '100%' }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.12] pb-1"
          style={{ color: 'var(--text-primary)' }}
        >
          {title}
        </motion.h2>
      </div>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3.5 max-w-[64ch] text-[15px] sm:text-base leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
