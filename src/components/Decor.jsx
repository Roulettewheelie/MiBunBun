import { useMemo } from 'react';

const SYMBOLS = ['♡', '✦', '˚', '⋆', '✧', '⊹', '˖', '❀'];

export function FloatingField({ count = 14, seed = 1, opacity = 0.35 }) {
  const items = useMemo(() => {
    // deterministic pseudo-random based on seed
    let s = seed;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    return Array.from({ length: count }).map((_, i) => {
      const sym = SYMBOLS[i % SYMBOLS.length];
      return {
        id: i,
        sym,
        left: rand() * 100,
        top: rand() * 100,
        size: 10 + rand() * 14,
        delay: rand() * 6,
        dur: 5 + rand() * 6,
        op: opacity * (0.5 + rand() * 0.8),
        rot: -15 + rand() * 30,
      };
    });
  }, [count, seed, opacity]);

  return (
    <div className="floating-field" aria-hidden="true">
      {items.map((it) => (
        <span
          key={it.id}
          className="float-symbol"
          style={{
            left: `${it.left}%`,
            top: `${it.top}%`,
            fontSize: `${it.size}px`,
            opacity: it.op,
            animation: `twinkle ${it.dur}s ease-in-out ${it.delay}s infinite`,
            transform: `rotate(${it.rot}deg)`,
          }}
        >
          {it.sym}
        </span>
      ))}
    </div>
  );
}

export function CornerTag({ children, style }) {
  return (
    <span
      className="mono"
      aria-hidden="true"
      style={{
        position: 'absolute',
        fontSize: 10,
        letterSpacing: '0.12em',
        color: '#D0A8BC',
        ...style,
      }}
    >
      {children}
    </span>
  );
}

export function Divider({ symbol = '♡' }) {
  return <div className="divider" aria-hidden="true"><span>{symbol}</span></div>;
}

export function SectionHeading({ label, title, note }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 22, width: '100%' }}>
      {label && <p className="chapter-title" style={{ marginBottom: 8 }}>{label}</p>}
      {title && <h2 className="chapter-heading" style={{ marginBottom: note ? 10 : 0 }}>{title}</h2>}
      {note && <p className="hand" style={{ color: '#A06A84', fontSize: 20, lineHeight: 1.4 }}>{note}</p>}
    </div>
  );
}

export function SpeechBubble({ children, style, pointer = 'bottom' }) {
  return (
    <div
      className="soft-card"
      style={{
        position: 'relative',
        padding: '10px 16px',
        fontFamily: '"Caveat", cursive',
        fontSize: 22,
        color: '#7A556A',
        background: '#FFF9FC',
        border: '1px solid rgba(232,160,191,0.45)',
        borderRadius: 14,
        boxShadow: '0 4px 10px rgba(166,106,133,0.08)',
        ...style,
      }}
    >
      {children}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          ...(pointer === 'bottom' ? { bottom: -7 } : { top: -7 }),
          width: 12,
          height: 12,
          background: '#FFF9FC',
          borderRight: '1px solid rgba(232,160,191,0.45)',
          borderBottom: '1px solid rgba(232,160,191,0.45)',
          rotate: pointer === 'bottom' ? '45deg' : '225deg',
        }}
      />
    </div>
  );
}
