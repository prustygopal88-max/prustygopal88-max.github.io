import React, { useRef } from 'react';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  glass?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(99, 102, 241, 0.16)',
  glass = false,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { enablePointerEffects } = useReducedMotionSafe();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enablePointerEffects || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ref.current.style.setProperty('--mx', `${x}px`);
    ref.current.style.setProperty('--my', `${y}px`);
    ref.current.style.setProperty('--spot-opacity', '1');
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty('--spot-opacity', '0');
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-2xl ${
        glass ? 'surface-card-glass' : 'surface-card'
      } ${className}`}
      style={{ '--spot-opacity': '0' } as React.CSSProperties}
      {...rest}
    >
      {/* Inner soft radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: 'var(--spot-opacity)',
          background: `radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), ${spotlightColor}, transparent 68%)`,
        }}
      />
      {/* Border glow highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: 'var(--spot-opacity)',
          padding: '1px',
          background:
            'radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), rgba(129, 140, 248, 0.52), rgba(45, 212, 191, 0.34) 45%, transparent 72%)',
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
