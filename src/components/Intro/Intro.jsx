import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';

const LINES = ['psst...', 'someone made something for you.'];

export default function Intro({ onNext }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(0); // 0 entering, 1 lines, 2 noticed, 3 ready
  const [lineIndex, setLineIndex] = useState(-1);

  useEffect(() => {
    const timers = [];
    const t = (fn, ms) => { const id = window.setTimeout(fn, ms); timers.push(id); };

    t(() => setPhase(1), reduce ? 0 : 600);
    t(() => { setLineIndex(0); }, reduce ? 0 : 1000);
    t(() => { setLineIndex(1); }, reduce ? 0 : 2200);
    t(() => { setPhase(2); }, reduce ? 0 : 3600);
    t(() => { setPhase(3); }, reduce ? 0 : 4600);

    return () => timers.forEach(clearTimeout);
  }, [reduce]);

  return (
    <section className="screen" aria-label="Opening scene">
      <div className='scene-stage' style={{ width: '100%', maxWidth: 520, margin: '0 auto', textAlign: 'center', position: 'relative', minHeight: 'min(72vh, 640px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '28px 18px' }}>

        <div aria-hidden="true" style={{ position: 'absolute', top: '8%', left: '10%', color: '#F0BFD5', fontSize: 18 }}>✦</div>
        <div aria-hidden="true" style={{ position: 'absolute', top: '16%', right: '12%', color: '#DDA7C2', fontSize: 14 }}>˚</div>
        <div aria-hidden="true" style={{ position: 'absolute', bottom: '24%', left: '14%', color: '#F0BFD5', fontSize: 12 }}>⋆</div>
        <div aria-hidden="true" style={{ position: 'absolute', bottom: '18%', right: '10%', color: '#DDA7C2', fontSize: 16 }}>♡</div>

        <div style={{ minHeight: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', gap: 10, marginBottom: 28 }}>
          {LINES.map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: lineIndex >= i ? 1 : 0, y: lineIndex >= i ? 0 : 8 }}
              transition={{ duration: reduce ? 0.01 : 0.7, ease: 'easeOut' }}
              className={i === 0 ? 'hand glow-text' : 'serif glow-text'}
              style={{
                fontSize: i === 0 ? 34 : 24,
                color: i === 0 ? '#F0C9DB' : '#F0DCE6',
                lineHeight: 1.3,
                maxWidth: 300,
                textWrap: 'balance',
              }}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <div style={{ position: 'relative', width: '100%', height: 220, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
          {/* ground */}
          <div aria-hidden="true" style={{ position: 'absolute', bottom: 28, left: '10%', right: '10%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(244,184,210,0.55) 20%, rgba(244,184,210,0.55) 80%, transparent)' }} />
          <div aria-hidden="true" style={{ position: 'absolute', bottom: 10, left: '25%', right: '25%', height: 18, background: 'radial-gradient(ellipse at center, rgba(244,184,210,0.24) 0%, transparent 70%)', filter: 'blur(2px)' }} />

          {/* carrot poking out */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: phase >= 1 ? 1 : 0, y: phase >= 1 ? 0 : 10 }}
            transition={{ duration: reduce ? 0.01 : 0.8, delay: reduce ? 0 : 0.6 }}
            style={{ position: 'absolute', right: '18%', bottom: 30, textAlign: 'center' }}
          >
            <div style={{ fontFamily: '"DM Mono", monospace', color: '#C9899F', fontSize: 11, lineHeight: 1.1, whiteSpace: 'pre' }}>
              {`  \\|/\n  /|\\`}
            </div>
            <div style={{ width: 10, height: 18, background: 'linear-gradient(180deg, #F2B8A0, #E8A48A)', borderRadius: '4px 4px 8px 8px', margin: '0 auto', border: '1px solid rgba(244,184,210,0.25)' }} />
            <div style={{ width: 22, height: 6, background: '#5A3346', borderRadius: '50%', margin: '-1px auto 0', border: '1px solid rgba(244,184,210,0.22)' }} />
          </motion.div>

          {/* the bunny */}
          <motion.div
            initial={{ x: -120, opacity: 0 }}
            animate={{ x: phase >= 2 ? -30 : -10, opacity: 1, y: phase === 0 ? [0, -8, 0] : 0 }}
            transition={{
              x: { duration: reduce ? 0.01 : 1.6, ease: 'easeOut' },
              opacity: { duration: 0.4 },
              y: { duration: 0.5, repeat: phase === 0 ? 2 : 0, ease: 'easeOut' },
            }}
            style={{ position: 'relative', zIndex: 2, marginBottom: 26 }}
          >
            {phase === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ position: 'absolute', top: -26, right: -8, fontFamily: '"DM Mono", monospace', color: '#F0B7D0', fontSize: 18 }}
              >
                !
              </motion.div>
            )}
            <Bunny state={phase >= 3 ? 'happy' : phase >= 2 ? 'curious' : 'idle'} size="lg" />
          </motion.div>
        </div>

        {/* Reserve the space so the layout doesn't jump, but only put the
            button in the DOM once it is actually visible (no invisible
            focusable/clickable control during the opening animation). */}
        <div style={{ marginTop: 26, minHeight: 112, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', width: '100%' }}>
          {phase >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0.01 : 0.6 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}
            >
              <p className="hand" style={{ fontSize: 22, color: '#F0C9DB' }}>
                the bunny found something...
              </p>
              <button type="button" className="btn-pink" onClick={onNext} aria-label="Follow the bunny">
                <span aria-hidden="true">♡</span> come see <span aria-hidden="true">♡</span>
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}



