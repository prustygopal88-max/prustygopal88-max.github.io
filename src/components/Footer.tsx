import { ArrowUp, Download } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { GPMonogram, GitHubIcon, LinkedInIcon } from './Icons';

export function Footer({ onOpenResume }: { onOpenResume: () => void }) {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="relative mt-12 pt-14 pb-10"
      style={{ borderTop: '1px solid var(--border-hairline)', backgroundColor: 'var(--bg-secondary)' }}
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10" style={{ borderBottom: '1px solid var(--border-hairline)' }}>
          <div className="flex items-center gap-3.5">
            <GPMonogram className="h-10 w-10" />
            <div>
              <div className="font-display text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                {PORTFOLIO.person.name}
              </div>
              <div className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                {PORTFOLIO.person.title}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium font-mono-tech cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <Download className="h-3.5 w-3.5" style={{ color: 'var(--accent-teal-highlight)' }} />
              <span>Resume PDF</span>
            </button>

            <a
              href={PORTFOLIO.person.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center rounded-full transition-colors"
              style={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border-hairline)',
                color: 'var(--text-secondary)',
              }}
            >
              <GitHubIcon className="h-4 w-4" />
            </a>

            <a
              href={PORTFOLIO.person.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-full transition-colors"
              style={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border-hairline)',
                color: 'var(--text-secondary)',
              }}
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium font-mono-tech cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <ArrowUp className="h-3.5 w-3.5" style={{ color: 'var(--accent-indigo-hover)' }} />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
          <span>
            © {year} {PORTFOLIO.person.name}. All rights reserved.
          </span>
          <span style={{ color: 'var(--text-secondary)' }}>{PORTFOLIO.footer.closingLine}</span>
        </div>
      </div>
    </footer>
  );
}
