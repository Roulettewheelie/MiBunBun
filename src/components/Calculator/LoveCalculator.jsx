import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';
import { SectionHeading, Divider } from '../Decor';
import { LOVE_CALC_STEPS, LOVE_WARNINGS } from '../../data/memories';

function useTweenNumber(target, { duration = 450, enabled = true }) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);
  // Track the value that is currently on screen (not just the last finished
  // target) so a new target continues from where the number is right now.
  // Otherwise every fast step restarts from the previous step's target and the
  // counter visibly jumps backwards.
  const currentRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  useEffect(() => {
    if (!enabled) return;
    const from = currentRef.current;
    const to = target;
    if (reduce || duration <= 0 || from === to) {
      cancelAnimationFrame(rafRef.current);
      currentRef.current = to;
      setValue(to);
      return;
    }
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = from + (to - from) * eased;
      currentRef.current = t >= 1 ? to : next;
      setValue(t >= 1 ? to : Math.round(next));
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  }, [target, duration, enabled, reduce]);

  return value;
}

function Burst({ show }) {
  const reduce = useReducedMotion();
  const pieces = useMemo(() => {
    const symbols = ['♡', '♡', '✦', '✧', '˚', '⋆', '♡', '✦', '♥', '♡', '✦', '♡', '♡', '✧', '⋆', '♡', '˚', '✦', '♡', '♥'];
    return symbols.map((sym, i) => {
      const angle = (i / symbols.length) * Math.PI * 2;
      const dist = 80 + (i % 5) * 28;
      return {
        id: i,
        sym,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 20,
        rot: (i * 37) % 120 - 60,
        size: 14 + (i % 4) * 6,
        color: ['#E8A0BF', '#F2C6D8', '#EBCB9A', '#F0AFCB', '#F0D5E2', '#E7B9D0'][i % 6],
        delay: (i % 6) * 0.02,
      };
    });
  }, []);

  if (!show) return null;
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 20, overflow: 'visible' }}>
      {!reduce && (
        <motion.div
          initial={{ opacity: 0, scale: 0.2 }}
          animate={{ opacity: [0, 0.9, 0], scale: [0.2, 1.2, 1.8] }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            left: '50%',
            top: '42%',
            width: 260,
            height: 260,
            marginLeft: -130,
            marginTop: -130,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,246,220,0.95) 0%, rgba(255,225,235,0.55) 25%, rgba(255,240,245,0.0) 70%)',
          }}
        />
      )}
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0.3, rotate: 0 }}
          animate={reduce ? { opacity: [0, 1, 0] } : { opacity: [0, 1, 1, 0], x: p.x, y: p.y, scale: [0.3, 1.1, 1], rotate: p.rot }}
          transition={{ duration: reduce ? 0.4 : 1.4, delay: p.delay, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            left: '50%',
            top: '42%',
            color: p.color,
            fontSize: p.size,
            fontFamily: '"DM Mono", monospace',
            textShadow: '0 2px 8px rgba(244,184,210,0.2)',
          }}
        >
          {p.sym}
        </motion.span>
      ))}
    </div>
  );
}

export default function LoveCalculator({ onNext }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState('idle'); // idle | running | overload | boom | result
  const [targetValue, setTargetValue] = useState(0);
  const [warningIndex, setWarningIndex] = useState(-1);
  const [shake, setShake] = useState(false);
  const [bunnyState, setBunnyState] = useState('curious');
  const [bunnyFallen, setBunnyFallen] = useState(false);
  const timers = useRef([]);

  // Tween the displayed number so it "counts up" between steps.
  const tweenValue = useTweenNumber(targetValue, {
    duration: phase === 'running' ? 520 : 260,
    enabled: phase !== 'idle' || targetValue > 0,
  });

  const schedule = (fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timers.current.push(id);
    return id;
  };

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const start = () => {
    if (phase !== 'idle') return;
    setPhase('running');
    setBunnyState('curious');
    setWarningIndex(-1);
    setBunnyFallen(false);
    setTargetValue(0);

    const steps = LOVE_CALC_STEPS;
    let i = 0;

    const tick = () => {
      if (i >= steps.length) {
        setPhase('overload');
        setShake(true);
        setBunnyState('surprised');
        LOVE_WARNINGS.forEach((_, wi) => {
          schedule(() => setWarningIndex(wi), (reduce ? 120 : 550) * (wi + 1));
        });
        const warnTotal = (reduce ? 120 : 550) * LOVE_WARNINGS.length;
        schedule(() => {
          setPhase('boom');
          setBunnyState('surprised');
        }, warnTotal + (reduce ? 100 : 700));
        schedule(() => {
          setPhase('result');
          setShake(false);
          setBunnyFallen(true);
          setBunnyState('falling');
        }, warnTotal + (reduce ? 200 : 1500));
        schedule(() => {
          setBunnyState('happy');
        }, warnTotal + (reduce ? 300 : 3200));
        return;
      }

      const step = steps[i];
      setTargetValue(step.value);
      i += 1;

      let delay = reduce ? 60 : 420;
      if (step.value === 100) delay = reduce ? 120 : 1300;
      if (step.value > 100) delay = reduce ? 70 : 360;
      if (step.value >= 999) delay = reduce ? 90 : 460;
      schedule(tick, delay);
    };

    tick();
  };

  const display = phase === 'result' ? '∞%' : `${Math.min(tweenValue, 999999)}%`;

  return (
    <section className="screen screen-top scroll-screen" aria-label="Love match calculator">
      <div style={{ width: '100%', maxWidth: 500, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <SectionHeading label="memory 07" title="LOVE_COMPATIBILITY.exe" note="the bunny brought a tiny calculator" />

        <div style={{ width: '100%', maxWidth: 420, position: 'relative' }}>
          <Burst show={phase === 'boom' || phase === 'result'} />

          <motion.div
            className="paper-card"
            animate={shake && !reduce ? { x: [0, -4, 4, -6, 6, -4, 4, 0], rotate: [0, -0.6, 0.6, -0.8, 0.8, 0, 0] } : { x: 0, rotate: 0 }}
            transition={shake && !reduce ? { duration: 0.5, repeat: Infinity } : { duration: 0.2 }}
            style={{
              width: '100%',
              padding: '20px 18px 18px',
              background: phase === 'boom' || phase === 'result'
                ? 'linear-gradient(180deg, rgba(45, 28, 38, 0.96) 0%, rgba(28, 17, 24, 0.96) 100%)'
                : 'rgba(38, 24, 33, 0.96)',
              overflow: 'visible',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingBottom: 12, marginBottom: 16, borderBottom: '1px solid rgba(244,184,210,0.18)' }}>
              <div style={{ display: 'flex', gap: 6 }} aria-hidden="true">
                <span style={{ width: 8, height: 8, borderRadius: 999, background: '#F2C6D8' }} />
                <span style={{ width: 8, height: 8, borderRadius: 999, background: '#ECD7B8' }} />
                <span style={{ width: 8, height: 8, borderRadius: 999, background: '#DCC8DD' }} />
              </div>
              <p className="mono" style={{ fontSize: 9, letterSpacing: '0.14em', color: '#E6C2D5' }}>LOVE_CALC_v1.0</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12, marginBottom: 16 }}>
              <div>
                <span className="mono" style={{ display: 'block', fontSize: 9, letterSpacing: '0.14em', color: '#DAB8CA', marginBottom: 6 }}>NAME 01</span>
                <div style={{ minHeight: 48, padding: '12px 14px', borderRadius: 12, background: 'rgba(20, 12, 17, 0.72)', border: '1px solid rgba(244,184,210,0.34)', fontFamily: '"DM Mono", monospace', fontSize: 16, color: '#F8EEF2' }}>Muhsen</div>
              </div>
              <div aria-hidden="true" style={{ textAlign: 'center', color: '#D4A8BE', fontSize: 14 }}>+</div>
              <div>
                <span className="mono" style={{ display: 'block', fontSize: 9, letterSpacing: '0.14em', color: '#DAB8CA', marginBottom: 6 }}>NAME 02</span>
                <div style={{ minHeight: 48, padding: '12px 14px', borderRadius: 12, background: 'rgba(20, 12, 17, 0.72)', border: '1px solid rgba(244,184,210,0.34)', fontFamily: '"DM Mono", monospace', fontSize: 16, color: '#F8EEF2' }}>Zakyra</div>
              </div>
            </div>

            <button
              type="button"
              className="btn-pink"
              onClick={start}
              disabled={phase !== 'idle'}
              style={{ width: '100%', marginBottom: 18, opacity: phase !== 'idle' ? 0.85 : 1 }}
            >
              {phase === 'idle' ? (
                <><span aria-hidden="true">♡</span> CALCULATE LOVE <span aria-hidden="true">♡</span></>
              ) : phase === 'result' ? (
                <><span aria-hidden="true">♡</span> CALCULATED <span aria-hidden="true">♡</span></>
              ) : (
                'CALCULATING...'
              )}
            </button>

            <div
              style={{
                minHeight: 150,
                borderRadius: 14,
                background: 'linear-gradient(180deg, rgba(32, 20, 27, 0.9) 0%, rgba(44, 27, 37, 0.92) 100%)',
                border: '1px solid rgba(244,184,210,0.24)',
                padding: '18px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
              aria-live="polite"
            >
              <p className="mono" style={{ fontSize: 9, letterSpacing: '0.16em', color: '#DAB8CA', marginBottom: 10 }}>COMPATIBILITY</p>
              <p
                className="mono"
                style={{
                  fontSize: phase === 'result' ? 54 : 46,
                  lineHeight: 1,
                  color: '#F2AFCB',
                  fontWeight: 500,
                  textShadow: phase === 'result' ? '0 4px 18px rgba(244,184,210,0.30)' : 'none',
                  transition: 'font-size 220ms ease',
                }}
              >
                {display}
              </p>
              <div style={{ width: '100%', maxWidth: 260, height: 8, borderRadius: 999, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(244,184,210,0.14)', marginTop: 14, overflow: 'hidden' }}>
                <motion.div
                  animate={{ width: phase === 'result' ? '100%' : `${Math.min(100, (Math.min(tweenValue, 9999) / 100) * 100)}%` }}
                  transition={{ duration: reduce ? 0.01 : 0.25 }}
                  style={{ height: '100%', borderRadius: 999, background: 'linear-gradient(90deg, #D97AA3, #F4C6D9, #F0D8A8)' }}
                />
              </div>

              <div style={{ minHeight: 52, marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {phase === 'overload' && warningIndex >= 0 && (
                  <p className="mono" style={{ fontSize: 10, lineHeight: 1.8, color: '#F0B7D0', letterSpacing: '0.06em' }}>{LOVE_WARNINGS[warningIndex]}</p>
                )}
                {phase === 'boom' && <p className="mono" style={{ fontSize: 11, color: '#F2AFCB', letterSpacing: '0.08em' }}>LOVE OVERFLOWING...</p>}
                {phase === 'result' && <p className="hand" style={{ fontSize: 24, color: '#F0C9DB' }}>too much love to measure</p>}
                {phase === 'idle' && <p className="mono" style={{ fontSize: 10, color: '#D0B1C2', letterSpacing: '0.06em' }}>ready when you are</p>}
                {phase === 'running' && <p className="mono" style={{ fontSize: 10, color: '#D7B7C9', letterSpacing: '0.06em' }}>measuring feelings...</p>}
              </div>
            </div>
          </motion.div>
        </div>

        <AnimatePresence>
          {phase === 'result' && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0.01 : 0.6, delay: reduce ? 0 : 0.2 }}
              style={{ width: '100%', maxWidth: 420, marginTop: 20, textAlign: 'center' }}
            >
              <div className="paper-card" style={{ padding: '22px 20px', marginBottom: 18 }}>
                <p className="mono" style={{ fontSize: 12, letterSpacing: '0.2em', color: '#E6C2D5', marginBottom: 10 }}>MUHSEN ♡ ZAKYRA</p>
                <p className="serif" style={{ fontSize: 24, lineHeight: 1.6, color: '#F0DCE6', marginBottom: 10, textWrap: 'balance' }}>
                  some things were never meant to be measured.
                </p>
                <p className="hand" style={{ fontSize: 34, color: '#F2AFCB' }}>MY FOREVER LOVE ♡</p>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'center', gap: 12, minHeight: 110, marginBottom: 10 }}>
                <motion.div
                  initial={reduce ? false : { y: -120, rotate: -18, opacity: 0 }}
                  animate={reduce ? {} : { y: bunnyFallen ? [-120, 0, -10, 0] : -120, rotate: bunnyFallen ? [-18, 12, -6, 0] : -18, opacity: 1 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  style={{ marginTop: 10 }}
                >
                  <Bunny state={bunnyState} size="sm" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduce ? 0 : 0.7 }}
                  className="soft-card"
                  style={{ padding: '10px 14px', maxWidth: 220, marginTop: 8 }}
                >
                  <p className="hand" style={{ fontSize: 21, color: '#F0D2E0', lineHeight: 1.35 }}>i think you broke the calculator...</p>
                </motion.div>
              </div>

              <Divider symbol="✧" />
              <button className="btn-pink" onClick={onNext} style={{ marginTop: 6 }}>
                next memory <span aria-hidden="true">♡</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {phase === 'idle' && (
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginTop: 18 }}>
            <Bunny state="curious" size="sm" />
            <p className="hand" style={{ fontSize: 20, color: '#F0C9DB', paddingBottom: 8 }}>let&apos;s measure this...</p>
          </div>
        )}
      </div>
    </section>
  );
}
