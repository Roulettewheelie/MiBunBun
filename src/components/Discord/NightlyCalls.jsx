import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';
import { SectionHeading, Divider } from '../Decor';
import { NIGHT_CALLS, SITE } from '../../data/memories';

function calcNightsInclusive(startISO) {
  const [y, m, d] = startISO.split('-').map(Number);
  const start = Date.UTC(y, m - 1, d);
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.floor((today - start) / 86400000);
  return Math.max(1, diffDays + 1);
}

function CountUp({ to, started, duration = 1400 }) {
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
  }, [to, started, duration, reduce]);

  return <>{value}</>;
}

export default function NightlyCalls({ onNext }) {
  const reduce = useReducedMotion();
  const [nights, setNights] = useState(() => calcNightsInclusive(SITE.callsSince));
  const [started, setStarted] = useState(false);
  const [activeStar, setActiveStar] = useState(null);

  useEffect(() => {
    setNights(calcNightsInclusive(SITE.callsSince));
    const t = window.setTimeout(() => setStarted(true), reduce ? 0 : 250);
    return () => window.clearTimeout(t);
  }, [reduce]);

  const stars = useMemo(
    () => [
      { left: '10%', top: '16%', size: 10, delay: 0 },
      { left: '78%', top: '12%', size: 8, delay: 1.2 },
      { left: '22%', top: '34%', size: 6, delay: 0.6 },
      { left: '68%', top: '30%', size: 7, delay: 1.8 },
      { left: '86%', top: '42%', size: 9, delay: 0.3 },
      { left: '8%', top: '52%', size: 7, delay: 2.1 },
      { left: '48%', top: '10%', size: 5, delay: 1.5 },
      { left: '58%', top: '54%', size: 6, delay: 0.9 },
      { left: '34%', top: '20%', size: 4, delay: 0.2 },
    ],
    [],
  );

  const activeMessage =
    activeStar === 'muhsen'
      ? NIGHT_CALLS.muhsenStar
      : activeStar === 'zakyra'
        ? NIGHT_CALLS.zakyraStar
        : 'two little stars, one favorite call.';

  return (
    <section className="screen screen-top scroll-screen" aria-label="Our nightly calls">
      <div style={{ width: '100%', maxWidth: 540, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <SectionHeading label="memory 04" title={NIGHT_CALLS.title} note="same sky, every night" />

        <div className="scene-stage" style={{ width: '100%', padding: '18px 16px 16px', marginBottom: 18 }}>
          {/* Night sky scene */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 290,
              borderRadius: 18,
              background: 'linear-gradient(180deg, #2A1733 0%, #211329 28%, #1A1020 60%, #140C18 100%)',
              border: '1px solid rgba(244,184,210,0.14)',
              overflow: 'hidden',
              marginBottom: 16,
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04), 0 18px 40px rgba(0,0,0,0.25)',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'radial-gradient(circle at 72% 24%, rgba(255,246,220,0.9) 0%, rgba(255,246,220,0.0) 26%), radial-gradient(circle at 25% 75%, rgba(244,184,210,0.12), transparent 35%)',
              }}
            />

            {/* moon */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: 22,
                right: 26,
                width: 46,
                height: 46,
                borderRadius: '50%',
                background: '#F3DCA8',
                boxShadow: '0 0 0 8px rgba(255,243,216,0.14), 0 0 30px rgba(255,243,216,0.45)',
              }}
            >
              <span style={{ position: 'absolute', top: 10, left: 10, width: 8, height: 8, borderRadius: '50%', background: 'rgba(232,204,170,0.35)' }} />
              <span style={{ position: 'absolute', top: 24, left: 22, width: 5, height: 5, borderRadius: '50%', background: 'rgba(232,204,170,0.28)' }} />
            </div>

            {/* stars */}
            {stars.map((s, i) => (
              <span
                key={i}
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: s.left,
                  top: s.top,
                  fontSize: s.size,
                  color: '#EED8C8',
                  animation: reduce ? 'none' : `twinkle ${3.2 + (i % 3)}s ease-in-out ${s.delay}s infinite`,
                  textShadow: '0 0 10px rgba(255,220,200,0.35)',
                }}
              >
                {i % 3 === 0 ? '✦' : '˚'}
              </span>
            ))}

            {/* soft clouds */}
            <div aria-hidden="true" style={{ position: 'absolute', left: -10, bottom: 34, width: 170, height: 52, background: 'rgba(255,249,252,0.12)', borderRadius: 999, filter: 'blur(2px)' }} />
            <div aria-hidden="true" style={{ position: 'absolute', right: -20, bottom: 18, width: 190, height: 58, background: 'rgba(255,246,249,0.10)', borderRadius: 999, filter: 'blur(2px)' }} />

            {/* connection arc */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
              <motion.path
                d="M 24 60 C 38 40, 62 40, 76 60"
                fill="none"
                stroke="rgba(244,184,210,0.8)"
                strokeWidth="0.9"
                strokeDasharray="2.2 2.2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.95 }}
                transition={{ duration: reduce ? 0.01 : 1.8, ease: 'easeInOut' }}
              />
              <motion.circle
                cx="50"
                cy="45.5"
                r="1.3"
                fill="#F7DCE8"
                initial={{ opacity: 0.3 }}
                animate={{ opacity: [0.25, 1, 0.25], scale: [0.9, 1.3, 0.9] }}
                transition={{ duration: 2.2, repeat: reduce ? 0 : Infinity }}
              />
            </svg>

            {/* two stars/people markers */}
            <button
              type="button"
              onClick={() => setActiveStar((s) => (s === 'muhsen' ? null : 'muhsen'))}
              aria-label="Muhsen's star"
              aria-pressed={activeStar === 'muhsen'}
              style={{ position: 'absolute', left: '20%', top: '56%', transform: 'translate(-50%, -50%)', background: 'none', border: 'none', padding: 10, cursor: 'pointer' }}
            >
              <motion.span
                animate={reduce ? {} : { y: [0, -3, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ display: 'block', width: 18, height: 18, borderRadius: '50%', background: '#F7E4C8', boxShadow: activeStar === 'muhsen' ? '0 0 0 10px rgba(247,228,200,0.18), 0 0 28px rgba(247,228,200,0.95)' : '0 0 0 8px rgba(247,228,200,0.16), 0 0 22px rgba(247,228,200,0.85)' }}
              />
              <span className="mono" style={{ display: 'block', marginTop: 8, fontSize: 9, color: '#E8D2DE', letterSpacing: '0.08em' }}>muhsen</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveStar((s) => (s === 'zakyra' ? null : 'zakyra'))}
              aria-label="Zakyra's star"
              aria-pressed={activeStar === 'zakyra'}
              style={{ position: 'absolute', left: '76%', top: '56%', transform: 'translate(-50%, -50%)', background: 'none', border: 'none', padding: 10, cursor: 'pointer' }}
            >
              <motion.span
                animate={reduce ? {} : { y: [0, -4, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                style={{ display: 'block', width: 18, height: 18, borderRadius: '50%', background: '#F4D2E1', boxShadow: activeStar === 'zakyra' ? '0 0 0 10px rgba(244,210,225,0.18), 0 0 28px rgba(244,210,225,0.95)' : '0 0 0 8px rgba(244,210,225,0.16), 0 0 22px rgba(244,210,225,0.85)' }}
              />
              <span className="mono" style={{ display: 'block', marginTop: 8, fontSize: 9, color: '#E8D2DE', letterSpacing: '0.08em' }}>zakyra</span>
            </button>

            <div style={{ position: 'absolute', left: 14, bottom: 12, right: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 10 }}>
              <p className="mono" style={{ fontSize: 9, color: '#DCC7D4', letterSpacing: '0.08em' }}>{NIGHT_CALLS.sinceLabel}</p>
              <p className="mono" style={{ fontSize: 9, color: '#DCC7D4', letterSpacing: '0.06em' }}>tap a star</p>
            </div>
          </div>

          {/* Stats / vibe cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 12, marginBottom: 14 }}>
            <div className="soft-card" style={{ padding: '16px 14px', textAlign: 'center' }}>
              <p className="mono" style={{ fontSize: 9, letterSpacing: '0.16em', color: '#E6C2D5', marginBottom: 8 }}>NIGHTS CONNECTED</p>
              <p className="mono" style={{ fontSize: 38, lineHeight: 1, color: '#F2AFCB', textShadow: '0 0 22px rgba(242,175,203,0.16)' }}>
                <CountUp to={nights} started={started} duration={1600} />
              </p>
              <p className="mono" style={{ fontSize: 9, color: '#D2B2C3', marginTop: 8, letterSpacing: '0.06em' }}>and counting</p>
            </div>

            <div className="soft-card" style={{ padding: '16px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <p className="mono" style={{ fontSize: 9, letterSpacing: '0.16em', color: '#E6C2D5', marginBottom: 10 }}>CALL RITUAL</p>
              <div style={{ height: 10, borderRadius: 999, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(244,184,210,0.14)', overflow: 'hidden', marginBottom: 10 }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: started ? '100%' : '0%' }}
                  transition={{ duration: reduce ? 0.01 : 1.6, ease: 'easeOut' }}
                  style={{ height: '100%', borderRadius: 999, background: 'linear-gradient(90deg, #D97AA3, #F0C2D8)' }}
                />
              </div>
              <p className="serif" style={{ fontSize: 16, color: '#EBD6E1', lineHeight: 1.6 }}>
                one call every night, one more reason to smile.
              </p>
            </div>
          </div>

          <div style={{ minHeight: 54, marginBottom: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.p
              key={activeStar || 'none'}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="hand"
              style={{ fontSize: 26, color: '#F0D2E0', textAlign: 'center', lineHeight: 1.35 }}
              aria-live="polite"
            >
              {activeMessage}
            </motion.p>
          </div>

          <p className="serif" style={{ fontSize: 19, lineHeight: 1.85, color: '#EBD6E1', textAlign: 'center', whiteSpace: 'pre-line' }}>
            {NIGHT_CALLS.body}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 10 }}>
          <Bunny state="sleeping" size="sm" />
          <p className="hand" style={{ fontSize: 20, color: '#F0C9DB', paddingBottom: 8 }}>goodnight calls are my favorite.</p>
        </div>

        <Divider symbol="˚" />

        <button className="btn-pink" onClick={onNext} style={{ marginTop: 6 }}>
          next memory <span aria-hidden="true">♡</span>
        </button>
      </div>
    </section>
  );
}
