import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';
import PhotoFrame from '../PhotoFrame';
import { SectionHeading, Divider } from '../Decor';
import { DOMINO, DOMINO_LINES } from '../../data/memories';

export default function DominoScene({ onNext }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState('intro'); // intro | reveal | delivered
  const [lineIndex, setLineIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [flicker, setFlicker] = useState(false);
  const msgIndex = useRef(0);
  const timers = useRef([]);

  const schedule = (fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timers.current.push(id);
    return id;
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => {
    // intro terminal sequence
    const base = reduce ? 30 : 500;
    schedule(() => setLineIndex(1), base);
    schedule(() => setLineIndex(2), base * 2);
    schedule(() => setLineIndex(3), base * 3);
    schedule(() => {
      setFlicker(true);
      schedule(() => setFlicker(false), reduce ? 0 : 180);
      schedule(() => setPhase('reveal'), reduce ? 0 : 220);
    }, base * 4);
  }, [reduce]);

  const handleDominoTap = () => {
    const next = DOMINO_LINES[msgIndex.current % DOMINO_LINES.length];
    msgIndex.current += 1;
    setMessage(next);
  };

  const deliverCarrot = () => {
    if (phase === 'delivered') return;
    setPhase('delivered');
  };

  return (
    <section className="screen screen-top scroll-screen" aria-label="Domino scene">
      <div style={{ width: '100%', maxWidth: 500, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <SectionHeading label="a special visitor" title={DOMINO.title} note="the boss himself" />

        <div className="paper-card" style={{ width: '100%', padding: '20px 18px 20px', marginBottom: 20, position: 'relative', overflow: 'hidden' }}>
          <AnimatePresence>
            {flicker && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.35, 0, 0.2, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                style={{ position: 'absolute', inset: 0, background: '#F6DDE8', zIndex: 5, pointerEvents: 'none' }}
              />
            )}
          </AnimatePresence>

          <div style={{ background: 'rgba(30, 18, 25, 0.85)', border: '1px solid rgba(244,184,210,0.26)', borderRadius: 14, padding: '16px 14px', marginBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, paddingBottom: 10, borderBottom: '1px solid rgba(232,160,191,0.18)' }}>
              <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: 999, background: '#E8B9CD' }} />
              <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: 999, background: '#ECD7B8' }} />
              <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: 999, background: '#DCC8DD' }} />
              <p className="mono" style={{ fontSize: 9, color: '#DAB8CA', letterSpacing: '0.12em', marginLeft: 6 }}>visitor_scan.log</p>
            </div>
            <div style={{ fontFamily: '"DM Mono", monospace', fontSize: 12, lineHeight: 1.9, color: '#F0DCE6', minHeight: 84 }}>
              {DOMINO.lines.slice(0, lineIndex).map((line, i) => (
                <p key={i} style={{ margin: 0 }}>
                  <span style={{ color: '#C9A0B6' }}>&gt; </span>{line}
                </p>
              ))}
              {phase === 'intro' && (
                <p style={{ margin: 0 }}><span style={{ color: '#C9A0B6' }}>&gt; </span><span style={{ opacity: 0.6 }}>...</span></p>
              )}
            </div>
          </div>

          <AnimatePresence>
            {phase !== 'intro' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0.01 : 0.5 }}
              >
                <div style={{ maxWidth: 320, margin: '0 auto', position: 'relative' }}>
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduce ? 0 : 0.25, duration: 0.4 }}
                    style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%) rotate(-4deg)', zIndex: 3, background: '#F3DCA8', color: '#F0DCA8', border: '1px solid rgba(240,220,168,0.35)', padding: '4px 10px', borderRadius: 999, fontFamily: '"DM Mono", monospace', fontSize: 9, letterSpacing: '0.12em', boxShadow: '0 4px 10px rgba(0,0,0,0.22)' }}
                  >
                    â™¡ THE DOM â™¡
                  </motion.div>

                  <button
                    type="button"
                    onClick={handleDominoTap}
                    aria-label="Tap Domino"
                    style={{ display: 'block', width: '100%', padding: 0, border: 'none', background: 'none', cursor: 'pointer' }}
                  >
                    <div style={{ background: 'rgba(38, 24, 33, 0.96)', padding: '14px 14px 16px', borderRadius: 4, boxShadow: '0 10px 28px rgba(101,70,91,0.14), 0 2px 4px rgba(101,70,91,0.06)', border: '1px solid rgba(244,184,210,0.24)', transform: 'rotate(1.2deg)' }}>
                      <PhotoFrame
                        src={DOMINO.image}
                        alt={DOMINO.alt}
                        aspect="4 / 5"
                        fallbackNote="Domino's photo goes here"
                      />
                      <p className="hand" style={{ marginTop: 14, fontSize: 28, color: '#F0C9DB', textAlign: 'center' }}>Domino</p>
                      <p className="mono" style={{ marginTop: 4, fontSize: 9, color: '#D0B1C2', textAlign: 'center', letterSpacing: '0.1em' }}>tap for a message</p>
                    </div>
                  </button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginTop: 18, marginBottom: 10 }}>
                  {DOMINO.meta.map((m) => (
                    <span key={m.k} className="mono" style={{ fontSize: 9, letterSpacing: '0.08em', color: '#E8C9D8', padding: '7px 10px', borderRadius: 999, background: 'rgba(20, 12, 17, 0.72)', border: '1px solid rgba(244,184,210,0.24)' }}>
                      {m.k}: {m.v}
                    </span>
                  ))}
                </div>

                <div style={{ minHeight: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
                  <p className="hand" style={{ fontSize: 24, color: '#F0C9DB', textAlign: 'center' }} aria-live="polite">
                    {message || ' '}
                  </p>
                </div>

                <p className="serif" style={{ fontSize: 19, lineHeight: 1.85, color: '#EBD6E1', textAlign: 'center', whiteSpace: 'pre-line', marginBottom: 18 }}>
                  {DOMINO.caption}
                </p>

                <div style={{ borderTop: '1px dashed rgba(244,184,210,0.24)', paddingTop: 18, marginTop: 8 }}>
                  {phase !== 'delivered' ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                      <p className="hand" style={{ fontSize: 22, color: '#F0C9DB', textAlign: 'center' }}>the bunny has something for the boss...</p>
                      <button type="button" className="btn-pink" onClick={deliverCarrot}>
                        give domino the carrot <span aria-hidden="true">â™¡</span>
                      </button>
                    </div>
                  ) : (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Bunny state="carryingCarrot" size="sm" />
                        <span aria-hidden="true" style={{ color: '#D7A8BE', fontSize: 18, paddingBottom: 10 }}>â†’</span>
                        <div className="soft-card" style={{ padding: '10px 14px', background: 'rgba(38, 24, 33, 0.96)' }}>
                          <p className="mono" style={{ fontSize: 10, color: '#F0C9DB', letterSpacing: '0.06em' }}>for domino</p>
                          <p className="hand" style={{ fontSize: 22, color: '#F0BFD5' }}>one carrot, delivered</p>
                        </div>
                      </div>
                      <p className="hand" style={{ fontSize: 26, color: '#F0C9DB', textAlign: 'center', marginTop: 6 }}>{DOMINO.delivery}</p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {phase === 'delivered' && (
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 10 }}>
            <Bunny state="celebrating" size="sm" />
            <p className="hand" style={{ fontSize: 20, color: '#F0C9DB', paddingBottom: 8 }}>mission complete.</p>
          </div>
        )}

        <Divider symbol="â€" />

        <button className="btn-pink" onClick={onNext} style={{ marginTop: 6 }}>
          {phase === 'delivered' ? 'one last thing' : 'continue'} <span aria-hidden="true">â™¡</span>
        </button>
      </div>
    </section>
  );
}

