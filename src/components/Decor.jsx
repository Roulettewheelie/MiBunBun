import { useMemo } from 'react';

const SYMBOLS = ['♡', '✦', '˚', '⋆', '✧', '⊙', '˖', '❀'];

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
        color: '#E1B9CC',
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
  // Long unbreakable titles (like "LOVE_COMPATIBILITY.exe") would overflow and
  // get clipped on narrow phones, so they get a fluid font size that fits.
  const hasLongWord = typeof title === 'string' && title.split(/\s+/).some((word) => word.length > 13);
  return (
    <div style={{ textAlign: 'center', marginBottom: 22, width: '100%' }}>
      {label && <p className="chapter-title" style={{ marginBottom: 8 }}>{label}</p>}
      {title && (
        <h2
          className={`chapter-heading${hasLongWord ? ' chapter-heading--long' : ''}`}
          style={{ marginBottom: note ? 10 : 0 }}
        >
          {title}
        </h2>
      )}
      {note && <p className="hand" style={{ color: '#F0C9DB', fontSize: 20, lineHeight: 1.4 }}>{note}</p>}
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
        color: '#F0DCE6',
        background: 'rgba(38, 24, 33, 0.96)',
        border: '1px solid rgba(244,184,210,0.34)',
        borderRadius: 14,
        boxShadow: '0 4px 10px rgba(0,0,0,0.22)',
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
          background: 'rgba(38, 24, 33, 0.96)',
          borderRight: '1px solid rgba(244,184,210,0.34)',
          borderBottom: '1px solid rgba(244,184,210,0.34)',
          rotate: pointer === 'bottom' ? '45deg' : '225deg',
        }}
      />
    </div>
  );
}


