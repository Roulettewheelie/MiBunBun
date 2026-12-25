import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';
import PhotoFrame from '../PhotoFrame';
import { SectionHeading, Divider } from '../Decor';
import { PHOTO_MEMORIES } from '../../data/memories';

export default function PhotoMemories({ onNext }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);
  const touchDeltaX = useRef(0);

  const photos = PHOTO_MEMORIES.photos;
  const total = photos.length;
  const current = photos[index];

  const go = (dir) => {
    setIndex((i) => {
      const next = i + dir;
      if (next < 0) return 0;
      if (next >= total) return total - 1;
      return next;
    });
  };

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
  };
  const onTouchMove = (e) => {
    if (touchStartX.current == null) return;
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
  };
  const onTouchEnd = () => {
    if (Math.abs(touchDeltaX.current) > 45) {
      if (touchDeltaX.current < 0) go(1);
      else go(-1);
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
  };

  return (
    <section className="screen screen-top scroll-screen" aria-label="The two photos">
      <div style={{ width: '100%', maxWidth: 500, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <SectionHeading label="memory 02" title={PHOTO_MEMORIES.title} note="swipe through the moments" />

        <div
          style={{ width: '100%', maxWidth: 360, position: 'relative', margin: '0 auto' }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div aria-hidden="true" style={{ position: 'absolute', top: -10, right: 24, color: '#EBC6D8', fontSize: 16 }}>âœ§</div>
          <div aria-hidden="true" style={{ position: 'absolute', top: 30, left: -6, color: '#EBC6D8', fontSize: 12 }}>Ëš</div>

          <motion.div
            key={index}
            initial={{ opacity: 0, x: reduce ? 0 : 24 }}
            animate={{ opacity: 1, x: 0, rotate: index === 0 ? -1.2 : 1.2 }}
            transition={{ duration: reduce ? 0.01 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: 'rgba(38, 24, 33, 0.96)',
              padding: '14px 14px 16px',
              borderRadius: 4,
              boxShadow: '0 12px 30px rgba(101,70,91,0.14), 0 2px 5px rgba(101,70,91,0.06)',
              border: '1px solid rgba(244,184,210,0.24)',
            }}
          >
            <div aria-hidden="true" style={{ position: 'absolute', top: -8, left: index === 0 ? 28 : 'auto', right: index === 0 ? 'auto' : 28, width: 64, height: 20, background: 'rgba(244,184,210,0.18)', border: '1px solid rgba(244,184,210,0.18)', borderRadius: 2, transform: `rotate(${index === 0 ? -6 : 5}deg)`, zIndex: 2 }} />
            <PhotoFrame
              src={current.image}
              alt={current.alt}
              aspect="4 / 5"
              fallbackNote="a beautiful photo belongs here"
            />
            <div style={{ marginTop: 14, minHeight: 54, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <p className="hand" style={{ fontSize: 24, color: '#F0D2E0', textAlign: 'center', lineHeight: 1.35 }}>
                {index === 0 ? 'this one stole my heart' : 'and then this one finished the job'}
              </p>
            </div>
          </motion.div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 16 }}>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              disabled={index === 0}
              style={{ minWidth: 64, opacity: index === 0 ? 0.45 : 1, padding: '10px 14px' }}
            >
              <span aria-hidden="true">â†</span>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} aria-label={`Photo ${index + 1} of ${total}`}>
              {photos.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to photo ${i + 1}`}
                  aria-current={i === index ? 'true' : undefined}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 999,
                    border: 'none',
                    background: 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 0,
                  }}
                >
                  <span style={{ width: i === index ? 18 : 7, height: 7, borderRadius: 999, background: i === index ? '#F0AFCB' : '#6A4558', transition: 'all 0.25s ease', display: 'block' }} />
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn-ghost"
              onClick={() => go(1)}
              aria-label="Next photo"
              disabled={index === total - 1}
              style={{ minWidth: 64, opacity: index === total - 1 ? 0.45 : 1, padding: '10px 14px' }}
            >
              <span aria-hidden="true">â†’</span>
            </button>
          </div>
        </div>

        <div className="paper-card" style={{ padding: '22px 20px', maxWidth: 360, width: '100%', marginTop: 20, marginBottom: 18 }}>
          <p className="serif" style={{ fontSize: 19, lineHeight: 1.85, color: '#EBD6E1', textAlign: 'center', whiteSpace: 'pre-line' }}>
            {current.caption}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 18 }}>
          <Bunny state={index === 0 ? 'surprised' : 'happy'} size="sm" />
          <div className="soft-card" style={{ padding: '8px 14px' }}>
            <p className="hand" style={{ fontSize: 20, color: '#F0D2E0' }}>{current.bunny}</p>
          </div>
        </div>

        <p className="serif" style={{ fontSize: 20, lineHeight: 1.8, color: '#F0DCE6', textAlign: 'center', whiteSpace: 'pre-line', marginBottom: 8 }}>
          {PHOTO_MEMORIES.closing}
        </p>

        <Divider symbol="â™¡" />

        <button className="btn-pink" onClick={onNext} style={{ marginTop: 6 }}>
          next memory <span aria-hidden="true">â™¡</span>
        </button>
      </div>
    </section>
  );
}

