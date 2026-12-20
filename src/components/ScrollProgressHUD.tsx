import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { PORTFOLIO } from '../data/portfolio';

export function ScrollProgressHUD() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const ids = PORTFOLIO.nav.map((n) => n.id);
    const elements = ids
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
      { rootMargin: '-32% 0px -52% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Top hairline gradient scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] bg-transparent"
      >
        <motion.div
          style={{
            scaleX: smoothProgress,
            background: 'var(--signature-gradient)',
            boxShadow: '0 0 12px rgba(45, 212, 191, 0.55)',
          }}
          className="h-full w-full origin-left"
        />
      </div>

      {/* Right-edge desktop chapter telemetry rail (xl+ only to keep mobile/tablet pristine) */}
      <aside
        aria-label="Section scroll rail"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5"
      >
        {PORTFOLIO.nav.map((item, idx) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpTo(item.id)}
              aria-label={`Scroll to ${item.label}`}
              className="group flex items-center gap-2.5 cursor-pointer py-0.5"
            >
              <span
                className={`font-mono-tech text-[10px] tracking-[0.14em] uppercase transition-all duration-200 ${
                  isActive
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-1.5 group-hover:opacity-80 group-hover:translate-x-0'
                }`}
                style={{
                  color: isActive ? 'var(--accent-teal-highlight)' : 'var(--text-muted)',
                }}
              >
                0{idx} · {item.label}
              </span>
              <span
                className="relative h-[2px] rounded-full transition-all duration-300"
                style={{
                  width: isActive ? '26px' : '12px',
                  background: isActive
                    ? 'var(--signature-gradient)'
                    : 'rgba(148, 163, 184, 0.28)',
                  boxShadow: isActive ? '0 0 10px rgba(45, 212, 191, 0.5)' : 'none',
                }}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
