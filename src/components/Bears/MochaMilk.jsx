import { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';
import { SectionHeading, Divider } from '../Decor';
import { BEAR_CARDS } from '../../data/memories';

function GifFrame({ src, alt }) {
  const [broken, setBroken] = useState(false);
  const fileName = src ? src.split('/').pop() : 'gif';
  return (
    <div
      style={{
        width: '100%',
        aspectRatio: '1 / 1',
        borderRadius: 14,
        overflow: 'hidden',
        background: 'linear-gradient(180deg, rgba(44, 27, 37, 0.92) 0%, #F6E6EE 100%)',
        border: '1px solid rgba(244,184,210,0.18)',
        position: 'relative',
      }}
    >
      {broken || !src ? (
        <div
          style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 20, textAlign: 'center', color: '#E3C2D3' }}
          role="img"
          aria-label={alt}
        >
          <div aria-hidden="true" style={{ fontFamily: '"DM Mono", monospace', fontSize: 20, color: '#E8C6D8', lineHeight: 1.2 }}>
            Ê• â€¢á´¥â€¢Ê”
          </div>
          <p className="hand" style={{ fontSize: 22, lineHeight: 1.3 }}>a cute bear gif belongs here</p>
          <p className="mono" style={{ fontSize: 9, letterSpacing: '0.06em', wordBreak: 'break-word', maxWidth: 220 }}>
            add {fileName} to public/assets/gifs
          </p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setBroken(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      )}
    </div>
  );
}

export default function MochaMilk({ onNext }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [who, setWho] = useState(null); // 'mocha' | 'milk'
  const [hearts, setHearts] = useState([]);
  const touchStartX = useRef(null);
  const touchDeltaX = useRef(0);

  const total = BEAR_CARDS.length;
  const card = BEAR_CARDS[index];

  const go = (dir) => {
    setIndex((i) => {
      const next = i + dir;
      if (next < 0) return 0;
      if (next >= total) return total - 1;
      return next;
    });
  };

  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; touchDeltaX.current = 0; };
  const onTouchMove = (e) => { if (touchStartX.current == null) return; touchDeltaX.current = e.touches[0].clientX - touchStartX.current; };
  const onTouchEnd = () => {
    if (Math.abs(touchDeltaX.current) > 45) { if (touchDeltaX.current < 0) go(1); else go(-1); }
    touchStartX.current = null; touchDeltaX.current = 0;
  };

  const spawnHearts = (side) => {
    setWho(side);
    const originX = side === 'mocha' ? 30 : 70;
    const batch = Array.from({ length: 6 }).map((_, i) => ({
      id: Date.now() + i,
      x: originX + (Math.random() * 16 - 8),
      drift: (Math.random() * 30 - 15),
      size: 12 + Math.random() * 10,
      delay: i * 0.04,
    }));
    setHearts((h) => [...h, ...batch]);
    window.setTimeout(() => {
      setHearts((h) => h.filter((p) => !batch.some((b) => b.id === p.id)));
    }, 1400);
  };

  return (
    <section className="screen screen-top scroll-screen" aria-label="Mocha and Milk Bear">
      <div style={{ width: '100%', maxWidth: 500, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <SectionHeading label="memory 06" title="us, but as two little bears â™¡" note="soft, silly, and very us" />

        <div
          className="paper-card"
          style={{ width: '100%', maxWidth: 390, padding: '16px 16px 18px', marginBottom: 16, position: 'relative', overflow: 'hidden' }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div aria-hidden="true" style={{ position: 'absolute', top: 10, right: 14, color: '#EBC6D8', fontSize: 14 }}>âœ§</div>

          <AnimatePresence mode="wait">
            <motion.div
              key={card.key}
              initial={{ opacity: 0, x: reduce ? 0 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduce ? 0 : -20 }}
              transition={{ duration: reduce ? 0.01 : 0.35 }}
            >
              <GifFrame src={card.gif} alt={card.alt} />
              <div style={{ marginTop: 16, padding: '0 4px' }}>
                <p className="serif" style={{ fontSize: 21, lineHeight: 1.7, color: '#EBD6E1', textAlign: 'center' }}>
                  {card.caption}
                </p>
                {card.note && (
                  <p className="mono" style={{ fontSize: 9, color: '#D8B8C9', textAlign: 'center', marginTop: 10, letterSpacing: '0.04em', lineHeight: 1.7 }}>
                    {card.note}
                  </p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* floating hearts */}
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
            {hearts.map((h) => (
              <motion.span
                key={h.id}
                initial={{ opacity: 0, x: `${h.x}%`, y: '70%', scale: 0.6 }}
                animate={{ opacity: [0, 1, 0], x: `calc(${h.x}% + ${h.drift}px)`, y: '10%', scale: 1 }}
                transition={{ duration: 1.2, delay: h.delay, ease: 'easeOut' }}
                style={{ position: 'absolute', color: '#E7A9C2', fontSize: h.size }}
              >
                â™¡
              </motion.span>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, width: '100%', maxWidth: 390, marginBottom: 14 }}>
          <button type="button" className="btn-ghost" onClick={() => go(-1)} aria-label="Previous card" disabled={index === 0} style={{ minWidth: 64, opacity: index === 0 ? 0.45 : 1, padding: '10px 14px' }}>
            <span aria-hidden="true">â†</span>
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} aria-label={`Card ${index + 1} of ${total}`}>
            {BEAR_CARDS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to card ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
                style={{ width: 28, height: 28, borderRadius: 999, border: 'none', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}
              >
                <span style={{ width: i === index ? 18 : 7, height: 7, borderRadius: 999, background: i === index ? '#F0AFCB' : '#6A4558', transition: 'all 0.25s ease', display: 'block' }} />
              </button>
            ))}
          </div>
          <button type="button" className="btn-ghost" onClick={() => go(1)} aria-label="Next card" disabled={index === total - 1} style={{ minWidth: 64, opacity: index === total - 1 ? 0.45 : 1, padding: '10px 14px' }}>
            <span aria-hidden="true">â†’</span>
          </button>
        </div>

        <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button type="button" className="btn-ghost" onClick={() => spawnHearts('mocha')} aria-pressed={who === 'mocha'} style={{ minWidth: 120 }}>
            tap mocha
          </button>
          <button type="button" className="btn-ghost" onClick={() => spawnHearts('milk')} aria-pressed={who === 'milk'} style={{ minWidth: 120 }}>
            tap milk
          </button>
        </div>

        <div style={{ minHeight: 40, marginBottom: 10 }}>
          <p className="hand" style={{ fontSize: 24, color: '#F0C9DB', textAlign: 'center' }} aria-live="polite">
            {who === 'mocha' ? 'i love my milk â™¡' : who === 'milk' ? 'and milk loves mocha â™¡' : 'mocha & milk, always.'}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 10 }}>
          <Bunny state="happy" size="sm" />
          <p className="hand" style={{ fontSize: 20, color: '#F0C9DB', paddingBottom: 8 }}>this is so us.</p>
        </div>

        <Divider symbol="â™¡" />

        <button className="btn-pink" onClick={onNext} style={{ marginTop: 6 }}>
          next memory <span aria-hidden="true">â™¡</span>
        </button>
      </div>
    </section>
  );
}

