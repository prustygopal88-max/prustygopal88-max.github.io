import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { GPMonogram } from './Icons';
import { MagneticWrap } from './MagneticButton';
import type { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

export function Navbar({ theme, onToggleTheme, onOpenResume }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = PORTFOLIO.nav.map((n) => n.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-4 sm:px-6 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto flex w-full max-w-[1160px] items-center justify-between rounded-full px-3 py-2 sm:px-4 transition-all duration-300 ${
            scrolled ? 'backdrop-blur-xl shadow-lg' : 'backdrop-blur-md'
          }`}
          style={{
            backgroundColor: scrolled
              ? 'var(--nav-bg)'
              : theme === 'dark'
              ? 'rgba(11, 17, 32, 0.48)'
              : 'rgba(255, 255, 255, 0.68)',
            border: `1px solid ${scrolled ? 'var(--border-strong)' : 'var(--border-hairline)'}`,
            boxShadow: scrolled ? 'var(--shadow-floating)' : 'none',
          }}
        >
          {/* Left: Monogram */}
          <MagneticWrap strength={0.14}>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              className="flex items-center gap-2.5 rounded-full pr-2 py-0.5 transition-opacity hover:opacity-90"
              aria-label="Gopal Prusty — Back to top"
            >
              <GPMonogram className="w-8 h-8" />
              <span
                className="font-display text-sm font-semibold tracking-tight hidden sm:inline"
                style={{ color: 'var(--text-primary)' }}
              >
                Gopal Prusty
              </span>
            </a>
          </MagneticWrap>

          {/* Center: Links (desktop) */}
          <div className="hidden lg:flex items-center gap-0.5 rounded-full p-1">
            {PORTFOLIO.nav.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className="relative px-3.5 py-1.5 text-[13px] font-medium rounded-full transition-colors duration-200 whitespace-nowrap"
                  style={{
                    color: isActive ? 'var(--on-signature)' : 'var(--text-secondary)',
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full -z-10"
                      style={{
                        background: 'var(--signature-gradient)',
                        boxShadow: '0 6px 20px -6px rgba(99, 102, 241, 0.55)',
                      }}
                    />
                  )}
                  <span className={isActive ? 'font-semibold' : ''}>
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer"
              style={{
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-hairline)',
                backgroundColor: 'var(--card-glass)',
              }}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <MagneticWrap strength={0.14} className="hidden sm:inline-flex">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer font-mono-tech"
                style={{
                  color: 'var(--text-primary)',
                  backgroundColor: 'var(--card-glass)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                <Download className="h-3.5 w-3.5" style={{ color: 'var(--accent-teal-highlight)' }} />
                <span>Resume</span>
              </button>
            </MagneticWrap>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer"
              style={{
                color: 'var(--text-primary)',
                border: '1px solid var(--border-hairline)',
                backgroundColor: 'var(--card-glass)',
              }}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              key="nav-drawer"
              role="dialog"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-3 top-20 z-50 rounded-2xl p-4 lg:hidden surface-card-glass shadow-2xl"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              <div className="flex flex-col gap-1">
                {PORTFOLIO.nav.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors"
                      style={{
                        background: isActive ? 'rgba(99, 102, 241, 0.14)' : 'transparent',
                        color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                        border: isActive
                          ? '1px solid rgba(129, 140, 248, 0.35)'
                          : '1px solid transparent',
                      }}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: 'var(--accent-teal-highlight)' }}
                        />
                      )}
                    </a>
                  );
                })}
              </div>
              <div className="mt-4 pt-3 flex flex-col gap-2" style={{ borderTop: '1px solid var(--border-hairline)' }}>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium font-mono-tech cursor-pointer"
                  style={{
                    background: 'var(--signature-gradient)',
                    color: 'var(--on-signature)',
                  }}
                >
                  <Download className="h-4 w-4" />
                  Preview / Download Resume
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
