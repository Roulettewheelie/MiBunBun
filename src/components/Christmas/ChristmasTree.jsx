import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';

function TreeArt({ stage }) {
  // stage 0 trunk, 1 branches, 2 decor, 3 lights, 4 star
  const rows = [
    '          *          ',
    '         /|\\         ',
    '        /*|*\\        ',
    '       /*/|\\*\\       ',
    '      /*/o|o\\*\\      ',
    '     /*/o/|\\o\\*\\     ',
    '    /*/o/o|o\\o\\*\\    ',
    '   /*/o/o/|\\o\\o\\*\\   ',
    '  /*/o/o/o|o\\o\\o\\*\\  ',
    ' /*/o/o/o/|\\o\\o\\o\\*\\ ',
    '/_________|_________\\',
    '          |||          ',
    '          |||          ',
    '        .----- .       ',
  ];

  const visibleRows = (() => {
    if (stage <= 0) return [12, 13];
    if (stage === 1) return [5,6,7,8,9,10,11,12,13];
    if (stage === 2) return [2,3,4,5,6,7,8,9,10,11,12,13];
    if (stage === 3) return [1,2,3,4,5,6,7,8,9,10,11,12,13];
    return [0,1,2,3,4,5,6,7,8,9,10,11,12,13];
  })();

  const lineColor = (ch, rowIndex) => {
    if (rowIndex === 0) return '#E7D2A0';
    if (ch === '*' ) return '#E8AFC6';
    if (ch === 'o') return '#F3DCE8';
    if (ch === '|') return '#DCCAA8';
    if (ch === '_') return '#CFA7BC';
    if (ch === '.' || ch === '-') return '#CFA7BC';
    return '#D2A0B8';
  };

  return (
    <pre
      aria-label="A pastel ASCII Christmas tree"
      className="mono"
      style={{
        margin: 0,
        fontSize: 'clamp(11px, 3.2vw, 18px)',
        lineHeight: 1.18,
        letterSpacing: '0.02em',
        textAlign: 'center',
        userSelect: 'none',
        color: '#E7C2D5',
        minHeight: '14em',
      }}
    >
      {rows.map((row, rIdx) => {
        const show = visibleRows.includes(rIdx);
        const isStar = rIdx === 0;
        const isLightRow = [4,5,6,7,8,9].includes(rIdx);
        return (
          <div key={rIdx} style={{ height: '1.18em', opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(6px)', transition: 'opacity 0.5s ease, transform 0.5s ease' }}>
            {row.split('').map((ch, i) => {
              let color = lineColor(ch, rIdx);
              let twinkle = false;
              if (stage >= 3 && isLightRow && ch === 'o') {
                const palette = ['#F4D7E5', '#EBC6A8', '#F6E7C8', '#E7B9D0', '#F0DDEA'];
                color = palette[(i + rIdx) % palette.length];
                twinkle = true;
              }
              if (stage >= 2 && ch === '*') color = '#EBC2D5';
              if (isStar && stage >= 4) color = '#EFD79A';
              const reduceMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
              return (
                <span
                  key={i}
                  style={{
                    color,
                    textShadow: isStar && stage >= 4 ? '0 0 10px rgba(239,215,154,0.9), 0 0 20px rgba(239,215,154,0.45)' : (twinkle ? '0 0 6px rgba(244,215,229,0.7)' : 'none'),
                    animation: twinkle && !reduceMotion ? `twinkle ${2.2 + (i % 3) * 0.6}s ease-in-out ${(i % 5) * 0.2}s infinite` : 'none',
                    display: 'inline-block',
                    width: '0.62em',
                  }}
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              );
            })}
          </div>
        );
      })}
    </pre>
  );
}

function Present({ onOpen, opened }) {
  const reduce = useReducedMotion();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, marginTop: 10 }}>
      <motion.button
        type="button"
        onClick={onOpen}
        aria-label={opened ? 'Present opened' : 'Open the present'}
        disabled={opened}
        className="present-btn"
        style={{ background: 'none', border: 'none', padding: 8, cursor: opened ? 'default' : 'pointer', position: 'relative' }}
        animate={opened ? { scale: [1, 1.04, 0.96, 1], y: [0, -6, 0] } : (!reduce ? { y: [0, -5, 0] } : {})}
        transition={opened ? { duration: 0.7 } : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        whileTap={opened ? {} : { scale: 0.98 }}
      >
        <div style={{ position: 'relative', width: 140, height: 120 }}>
          {/* lid */}
          <motion.div
            animate={opened ? { y: -42, rotate: -12, x: 10, opacity: 0.9 } : { y: 0, rotate: 0, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'absolute', left: 10, top: 20, width: 120, height: 28, background: 'linear-gradient(180deg, #5A3146, #3E2031)', border: '1px solid rgba(244,184,210,0.28)', borderRadius: '6px 6px 3px 3px', zIndex: 3, boxShadow: '0 4px 8px rgba(0,0,0,0.24)' }}
          >
            <div style={{ position: 'absolute', left: '50%', top: -2, transform: 'translateX(-50%)', width: 16, height: 32, background: 'rgba(255,240,246,0.12)', borderLeft: '1px solid rgba(244,184,210,0.25)', borderRight: '1px solid rgba(244,184,210,0.25)' }} />
            <div style={{ position: 'absolute', left: '50%', top: -10, transform: 'translateX(-50%)', width: 34, height: 16 }}>
              <span style={{ position: 'absolute', left: 0, top: 4, width: 16, height: 10, border: '1px solid rgba(244,184,210,0.25)', borderRadius: '10px 10px 2px 10px', background: 'rgba(255,240,246,0.12)', transform: 'rotate(-15deg)' }} />
              <span style={{ position: 'absolute', right: 0, top: 4, width: 16, height: 10, border: '1px solid rgba(244,184,210,0.25)', borderRadius: '10px 10px 10px 2px', background: 'rgba(255,240,246,0.12)', transform: 'rotate(15deg)' }} />
            </div>
          </motion.div>
          {/* box */}
          <div style={{ position: 'absolute', left: 14, top: 44, width: 112, height: 68, background: 'linear-gradient(180deg, #4A2A3A, #2F1A27)', border: '1px solid rgba(244,184,210,0.28)', borderRadius: '3px 3px 8px 8px', boxShadow: '0 10px 18px rgba(0,0,0,0.28)' }}>
            <div style={{ position: 'absolute', left: '50%', top: 0, transform: 'translateX(-50%)', width: 16, height: '100%', background: 'rgba(255,240,246,0.12)', borderLeft: '1px solid rgba(244,184,210,0.25)', borderRight: '1px solid rgba(244,184,210,0.25)' }} />
            <div style={{ position: 'absolute', left: 8, bottom: 8, width: 24, height: 20, background: 'rgba(40,24,34,0.96)', border: '1px solid rgba(244,184,210,0.22)', borderRadius: 2, transform: 'rotate(-4deg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: '"Caveat", cursive', fontSize: 14, color: '#F0BFD5', lineHeight: 1 }}>for you</span>
            </div>
            <div style={{ position: 'absolute', right: 10, top: 10, color: '#E2BFD2', fontSize: 10 }} aria-hidden="true">â™¡</div>
          </div>

          {opened && (
            <>
              {[...Array(8)].map((_, i) => (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  initial={{ opacity: 0, x: 70, y: 40, scale: 0.4 }}
                  animate={{ opacity: [0, 1, 0], x: 70 + (i - 3.5) * 18, y: [40, -10 - (i % 3) * 14, -35], scale: [0.4, 1, 0.8] }}
                  transition={{ duration: 1.4, delay: i * 0.05, ease: 'easeOut' }}
                  style={{ position: 'absolute', color: ['#E8A0BF','#EBCB9A','#D8A7C0','#F0D5E2'][i % 4], fontSize: 14, pointerEvents: 'none' }}
                >
                  {['â™¡','âœ¦','Ëš','âœ§','â™¡','â‹†','â™¡','âœ¦'][i]}
                </motion.span>
              ))}
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: [0, 0.9, 0], scale: [0.6, 1.2, 1.5] }}
                transition={{ duration: 1.2 }}
                style={{ position: 'absolute', left: '50%', top: '35%', width: 120, height: 120, marginLeft: -60, marginTop: -60, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,246,220,0.9) 0%, rgba(255,240,245,0.0) 70%)', pointerEvents: 'none', zIndex: 4 }}
              />
            </>
          )}
        </div>
      </motion.button>

      {!opened && (
        <p className="hand" style={{ fontSize: 24, color: '#F0D2E0', textAlign: 'center' }}>
          tap the present, baby â™¡
        </p>
      )}
    </div>
  );
}

export default function ChristmasTree({ onNext }) {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(0);
  const [presentVisible, setPresentVisible] = useState(false);
  const [opened, setOpened] = useState(false);
  const [showNext, setShowNext] = useState(false);

  useEffect(() => {
    const timers = [];
    const t = (fn, ms) => timers.push(window.setTimeout(fn, ms));
    const step = reduce ? 50 : 700;
    t(() => setStage(1), step);
    t(() => setStage(2), step * 2.2);
    t(() => setStage(3), step * 3.4);
    t(() => setStage(4), step * 4.6);
    t(() => setPresentVisible(true), step * 5.6);
    return () => timers.forEach(clearTimeout);
  }, [reduce]);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    window.setTimeout(() => setShowNext(true), reduce ? 0 : 1200);
  };

  return (
    <section className="screen" aria-label="Christmas tree reveal" style={{ justifyContent: 'flex-start', paddingTop: 'calc(34px + env(safe-area-inset-top, 0px))' }}>
      <div style={{ width: '100%', maxWidth: 480, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <motion.p
          className="chapter-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ marginBottom: 8 }}
        >
          a little christmas surprise
        </motion.p>

        <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '10px 0 0' }}>
          <TreeArt stage={stage} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: stage >= 4 ? 1 : 0, y: stage >= 4 ? 0 : 8 }}
          transition={{ duration: reduce ? 0.01 : 0.6 }}
          style={{ display: 'flex', alignItems: 'flex-end', gap: 12, marginTop: 6, marginBottom: 6, width: '100%', justifyContent: 'center' }}
        >
          <Bunny state={opened ? 'happy' : 'idle'} size="sm" />
          <div className="soft-card" style={{ padding: '10px 14px', maxWidth: 220 }}>
            <p className="hand" style={{ fontSize: 20, color: '#F0D2E0', lineHeight: 1.3, textAlign: 'center' }}>
              i found something for you, kyra!! â™¡
            </p>
          </div>
        </motion.div>

        <AnimatePresence>
          {presentVisible && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: reduce ? 0.01 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <Present onOpen={handleOpen} opened={opened} />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showNext && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0.01 : 0.5 }}
              style={{ marginTop: 22 }}
            >
              <button className="btn-pink" onClick={onNext}>
                <span aria-hidden="true">â™¡</span> open our memories <span aria-hidden="true">â™¡</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}


