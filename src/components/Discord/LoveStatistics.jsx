import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';
import { SectionHeading, Divider } from '../Decor';
import { DISCORD_STATS } from '../../data/memories';

function Counter({ to, duration = 1400, started }) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!started) return;
    if (reduce) {
      setValue(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * to));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, duration, started, reduce]);

  return <>{value}</>;
}

export default function LoveStatistics({ onNext }) {
  const reduce = useReducedMotion();
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState(0); // 0 stats, 1 adding, 2 result

  useEffect(() => {
    const timers = [];
    const t = (fn, ms) => timers.push(window.setTimeout(fn, ms));
    t(() => setStarted(true), reduce ? 0 : 250);
    t(() => setPhase(1), reduce ? 0 : 1800);
    t(() => setPhase(2), reduce ? 0 : 3200);
    return () => timers.forEach(clearTimeout);
  }, [reduce]);

  return (
    <section className="screen screen-top scroll-screen" aria-label="Our Discord love statistics">
      <div style={{ width: '100%', maxWidth: 500, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <SectionHeading label="memory 03" title="our love, in numbers â™¡" note="a tiny count of big feelings" />

        <div className="paper-card" style={{ width: '100%', padding: '22px 18px 18px', marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 16, borderBottom: '1px solid rgba(244,184,210,0.18)', paddingBottom: 12 }}>
            <div>
              <p className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: '#E6C2D5' }}>LOVE_STATS.log</p>
              <p className="mono" style={{ fontSize: 9, color: '#D5B7C7', marginTop: 4, letterSpacing: '0.06em' }}>historical discord counts</p>
            </div>
            <span className="mono" aria-hidden="true" style={{ fontSize: 11, color: '#D4A8BE' }}>â™¡â™¡â™¡</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {DISCORD_STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0.01 : 0.45, delay: reduce ? 0 : i * 0.12 }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '72px 1fr',
                  gap: 14,
                  alignItems: 'start',
                  padding: '12px 0',
                  borderBottom: i < DISCORD_STATS.length - 1 ? '1px dashed rgba(244,184,210,0.24)' : 'none',
                }}
              >
                <div style={{ textAlign: 'center' }}>
                  <p className="mono" style={{ fontSize: 32, lineHeight: 1, color: '#F2AFCB', fontWeight: 500 }}>
                    <Counter to={stat.value} started={started} duration={1100 + i * 150} />
                  </p>
                </div>
                <div>
                  <p className="serif" style={{ fontSize: 20, color: '#F0DCE6', marginBottom: 6, lineHeight: 1.2 }}>{stat.label}</p>
                  <p className="serif" style={{ fontSize: 16, color: '#DEC9D5', lineHeight: 1.7, whiteSpace: 'pre-line' }}>{stat.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div style={{ width: '100%', maxWidth: 420, display: 'flex', alignItems: 'flex-end', gap: 12, marginBottom: 16 }}>
          <Bunny state={phase >= 2 ? 'happy' : 'curious'} size="sm" />
          <div className="soft-card" style={{ padding: '14px 16px', flex: 1 }}>
            <p className="mono" style={{ fontSize: 9, letterSpacing: '0.14em', color: '#D8B3C6', marginBottom: 8 }}>BUNNY CALCULATOR</p>
            <p className="mono" style={{ fontSize: 14, color: '#F0DCE6', marginBottom: 8 }}>
              202 + 129 + 145 = <span style={{ color: '#F2AFCB' }}>{phase >= 1 ? '476' : '...'}</span>
            </p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: phase >= 1 ? 1 : 0 }}
              transition={{ duration: reduce ? 0.01 : 0.4 }}
            >
              <p className="mono" style={{ fontSize: 12, color: '#F0C9DB', lineHeight: 1.7 }}>
                {phase >= 2 ? (
                  <>
                    <span style={{ display: 'block' }}>ERROR: LOVE CANNOT BE CALCULATED</span>
                    <span style={{ display: 'block', color: '#F2AFCB' }}>RESULT: INFINITE â™¡</span>
                  </>
                ) : (
                  <span style={{ color: '#D5B7C7' }}>calculating...</span>
                )}
              </p>
            </motion.div>
          </div>
        </div>

        <p className="hand" style={{ fontSize: 24, color: '#F0C9DB', textAlign: 'center', marginBottom: 8 }}>
          476 little proofs, and still counting.
        </p>

        <Divider symbol="âœ§" />

        <button className="btn-pink" onClick={onNext} style={{ marginTop: 6 }}>
          next memory <span aria-hidden="true">â™¡</span>
        </button>
      </div>
    </section>
  );
}

