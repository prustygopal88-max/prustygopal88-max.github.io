import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-[900px] h-[86vh] flex-col overflow-hidden rounded-2xl shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <div
              className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 shrink-0"
              style={{ borderBottom: '1px solid var(--border-hairline)' }}
            >
              <div className="flex items-center gap-2.5">
                <FileText className="h-4.5 w-4.5" style={{ color: 'var(--accent-teal-highlight)' }} />
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-display text-base font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {PORTFOLIO.person.resumeFileName}
                  </h3>
                  <p className="font-mono-tech text-[10px]" style={{ color: 'var(--text-muted)' }}>
                    Original unmodified resume PDF
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PORTFOLIO.person.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>
                <a
                  href={PORTFOLIO.person.resumeUrl}
                  download={PORTFOLIO.person.resumeFileName}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
                  style={{
                    background: 'var(--signature-gradient)',
                    color: 'var(--on-signature)',
                  }}
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full cursor-pointer"
                  style={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#0B1120] relative">
              <object
                data={PORTFOLIO.person.resumeUrl}
                type="application/pdf"
                className="h-full w-full"
                aria-label="Gopal Prusty Resume PDF preview"
              >
                <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                  <FileText className="h-10 w-10 text-indigo-400" />
                  <p className="text-sm text-slate-300 max-w-sm">
                    Inline PDF preview is unavailable in this browser. Use the button below to download or open the unmodified resume PDF directly.
                  </p>
                  <a
                    href={PORTFOLIO.person.resumeUrl}
                    download={PORTFOLIO.person.resumeFileName}
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                    style={{
                      background: 'var(--signature-gradient)',
                      color: '#050811',
                    }}
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Resume PDF</span>
                  </a>
                </div>
              </object>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
