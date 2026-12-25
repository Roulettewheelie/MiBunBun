import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';
import { SectionHeading, Divider } from '../Decor';
import { NAILS_MEMORY } from '../../data/memories';

function PhotoWithFallback({ src, alt, style, className }) {
  const [broken, setBroken] = useState(false);
  if (broken) {
    return (
      <div
        className={className}
        style={{
          ...style,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: 10,
          background: 'linear-gradient(180deg, rgba(44, 27, 37, 0.92) 0%, #24131D 100%)',
          color: '#E3C2D3',
          padding: 20,
          textAlign: 'center',
          minHeight: 220,
        }}
        aria-label={alt}
        role="img"
      >
        <span aria-hidden="true" style={{ fontSize: 22, color: '#E8C6D8' }}>♡</span>
        <span className="hand" style={{ fontSize: 22, lineHeight: 1.3 }}>a photo belongs here</span>
        <span className="mono" style={{ fontSize: 9, letterSpacing: '0.08em', opacity: 0.8, wordBreak: 'break-word' }}>
          place {src.replace('/assets/images/', '')} in public/assets/images
        </span>
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} style={style} onError={() => setBroken(true)} loading="lazy" />;
}

export default function NailsMemory({ onNext }) {
  const reduce = useReducedMotion();
  const [flipped, setFlipped] = useState(false);

  return (
    <section className="screen screen-top scroll-screen" aria-label="The first thing I saw">
      <div style={{ width: '100%', maxWidth: 480, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <SectionHeading label="memory 01" title={NAILS_MEMORY.title} />

        <div style={{ perspective: 1200, width: 'min(100%, 340px)', margin: '0 auto 18px' }}>
          <motion.button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-label={flipped ? 'Show the photo front' : 'Flip the photo to read the back'}
            aria-pressed={flipped}
            style={{
              width: '100%',
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              position: 'relative',
              transformStyle: 'preserve-3d',
              minHeight: 420,
            }}
            animate={{ rotateY: flipped ? 180 : 0, rotateZ: flipped ? 0 : -1.5 }}
            transition={{ duration: reduce ? 0.01 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* front */}
            <div
              aria-hidden={flipped}
              style={{
                position: flipped ? 'absolute' : 'relative',
                inset: 0,
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                background: 'rgba(38, 24, 33, 0.96)',
                padding: '14px 14px 18px',
                borderRadius: 4,
                boxShadow: '0 10px 28px rgba(101,70,91,0.14), 0 2px 4px rgba(101,70,91,0.06)',
                border: '1px solid rgba(244,184,210,0.24)',
              }}
            >
              <div aria-hidden="true" style={{ position: 'absolute', top: -8, left: '50%', transform: 'translateX(-50%) rotate(-2deg)', width: 70, height: 22, background: 'rgba(244,184,210,0.18)', border: '1px solid rgba(244,184,210,0.18)', borderRadius: 2, zIndex: 2 }} />
              <div style={{ width: '100%', aspectRatio: '4 / 5', overflow: 'hidden', background: '#2A1822', borderRadius: 2, border: '1px solid rgba(244,184,210,0.18)' }}>
                <PhotoWithFallback
                  src={NAILS_MEMORY.image}
                  alt={NAILS_MEMORY.alt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'saturate(0.92) contrast(0.98) brightness(1.02)' }}
                />
              </div>
              <p className="hand" style={{ marginTop: 14, fontSize: 24, color: '#F0C9DB', textAlign: 'center' }}>
                the very first glimpse ♡
              </p>
              <p className="mono" style={{ marginTop: 6, fontSize: 9, color: '#D0B1C2', textAlign: 'center', letterSpacing: '0.1em' }}>
                tap to flip
              </p>
            </div>

            {/* back */}
            <div
              aria-hidden={!flipped}
              style={{
                position: flipped ? 'relative' : 'absolute',
                inset: 0,
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                background: 'rgba(38, 24, 33, 0.96)',
                padding: '28px 24px',
                borderRadius: 4,
                boxShadow: '0 10px 28px rgba(101,70,91,0.14), 0 2px 4px rgba(101,70,91,0.06)',
                border: '1px solid rgba(244,184,210,0.24)',
                minHeight: 420,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div aria-hidden="true" style={{ position: 'absolute', top: 14, left: 16, color: '#EBC6D8', fontSize: 16 }}>✦</div>
              <div aria-hidden="true" style={{ position: 'absolute', bottom: 16, right: 18, color: '#EBC6D8', fontSize: 14 }}>♡</div>
              <p className="hand" style={{ fontSize: 30, lineHeight: 1.6, color: '#F0DCE6', textAlign: 'center', whiteSpace: 'pre-line', maxWidth: 260 }}>
                {NAILS_MEMORY.back}
              </p>
              <p className="mono" style={{ marginTop: 18, fontSize: 9, color: '#D0B1C2', letterSpacing: '0.1em' }}>
                tap to flip back
              </p>
            </div>
          </motion.button>
        </div>

        <div className="paper-card" style={{ padding: '22px 20px', maxWidth: 360, width: '100%', marginBottom: 20 }}>
          <p className="serif" style={{ fontSize: 19, lineHeight: 1.85, color: '#EBD6E1', textAlign: 'center', whiteSpace: 'pre-line' }}>
            {NAILS_MEMORY.caption}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 20 }}>
          <Bunny state="curious" size="sm" />
          <div className="soft-card" style={{ padding: '8px 14px' }}>
            <p className="hand" style={{ fontSize: 20, color: '#F0D2E0' }}>{NAILS_MEMORY.bunny}</p>
          </div>
        </div>

        <Divider symbol="✦" />

        <button className="btn-pink" onClick={onNext} style={{ marginTop: 6 }}>
          keep going <span aria-hidden="true">♡</span>
        </button>
      </div>
    </section>
  );
}

