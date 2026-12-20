import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

export function Toast({ message }: { message: string | null }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 left-1/2 z-[120] -translate-x-1/2 flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-medium surface-card-glass shadow-2xl"
          style={{
            borderColor: 'rgba(45, 212, 191, 0.35)',
            color: 'var(--text-primary)',
          }}
        >
          <span
            className="flex h-5 w-5 items-center justify-center rounded-full"
            style={{ background: 'rgba(20, 184, 166, 0.18)', color: 'var(--accent-teal-highlight)' }}
          >
            <Check className="h-3 w-3" />
          </span>
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
