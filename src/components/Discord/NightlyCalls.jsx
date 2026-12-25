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
  // inclusive of start day
  return Math.max(1, diffDays + 1);
}

export default function NightlyCalls({ onNext }) {
  const reduce = useReducedMotion();
  const [nights, setNights] = useState(() => calcNightsInclusive(SITE.callsSince));
  const [activeStar, setActiveStar] = useState(null);

  useEffect(() => {
    setNights(calcNightsInclusive(SITE.callsSince));
  }, []);

  const stars = useMemo(() => ([
    { left: '12%', top: '18%', size: 10, delay: 0 },
    { left: '78%', top: '14%', size: 8, delay: 1.2 },
    { left: '22%', top: '36%', size: 6, delay: 0.6 },
    { left: '68%', top: '32%', size: 7, delay: 1.8 },
    { left: '86%', top: '42%', size: 9, delay: 0.3 },
    { left: '8%', top: '52%', size: 7, delay: 2.1 },
    { left: '48%', top: '12%', size: 5, delay: 1.5 },
    { left: '58%', top: '54%', size: 6, delay: 0.9 },
  ]), []);

  return (
    <section className="screen screen-top scroll-screen" aria-label="Our nightly calls">
      <div style={{ width: '100%', maxWidth: 520, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <SectionHeading label="memory 04" title={NIGHT_CALLS.title} note="same sky, every night" />

        <div
          className="paper-card"
          style={{
            width: '100%',
            padding: '22px 18px 20px',
            marginBottom: 20,
            overflow: 'hidden',
            background: 'linear-gradient(180deg, rgba(35, 22, 30, 0.92) 0%, rgba(44, 27, 37, 0.92) 45%, rgba(38, 24, 33, 0.96) 100%)',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 260,
              borderRadius: 14,
              background: 'linear-gradient(180deg, #EDE4F7 0%, rgba(38, 23, 32, 0.92) 55%, rgba(44, 27, 37, 0.92) 100%)',
              border: '1px solid rgba(244,184,210,0.14)',
              overflow: 'hidden',
              marginBottom: 18,
            }}
          >
            <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 70% 25%, rgba(255,246,220,0.9) 0%, rgba(255,246,220,0.0) 28%)' }} />
            {/* moon */}
            <div aria-hidden="true" style={{ position: 'absolute', top: 22, right: 26, width: 42, height: 42, borderRadius: '50%', background: '#F3DCA8', boxShadow: '0 0 0 6px rgba(255,243,216,0.25), 0 0 24px rgba(255,243,216,0.55)' }}>
              <span style={{ position: 'absolute', top: 8, left: 10, width: 8, height: 8, borderRadius: '50%', background: 'rgba(232,204,170,0.35)' }} />
              <span style={{ position: 'absolute', top: 22, left: 20, width: 5, height: 5, borderRadius: '50%', background: 'rgba(232,204,170,0.28)' }} />
            </div>

            {/* tiny stars */}
            {stars.map((s, i) => (
              <span
                key={i}
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: s.left,
                  top: s.top,
                  fontSize: s.size,
                  color: '#DCC2D8',
                  animation: reduce ? 'none' : `twinkle ${3.2 + (i % 3)}s ease-in-out ${s.delay}s infinite`,
                }}
              >
                {i % 3 === 0 ? 'âœ¦' : 'Ëš'}
              </span>
            ))}

            {/* clouds */}
            <div aria-hidden="true" style={{ position: 'absolute', left: -10, bottom: 34, width: 150, height: 46, background: 'rgba(255,249,252,0.75)', borderRadius: 999, filter: 'blur(1px)' }} />
            <div aria-hidden="true" style={{ position: 'absolute', right: -20, bottom: 20, width: 170, height: 52, background: 'rgba(255,246,249,0.72)', borderRadius: 999, filter: 'blur(1px)' }} />

            {/* connection line */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
              <motion.path
                d="M 25 58 C 38 42, 58 42, 75 58"
                fill="none"
                stroke="#E4AFC8"
                strokeWidth="0.8"
                strokeDasharray="2 2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: reduce ? 0.01 : 1.8, ease: 'easeInOut' }}
              />
              <motion.circle cx="50" cy="46" r="1.2" fill="#F0C9DA" initial={{ opacity: 0 }} animate={{ opacity: [0.3, 0.9, 0.3] }} transition={{ duration: 2.2, repeat: reduce ? 0 : Infinity }} />
            </svg>

            {/* stars/people */}
            <button
              type="button"
              onClick={() => setActiveStar((s) => (s === 'muhsen' ? null : 'muhsen'))}
              aria-label="Muhsen's star"
              aria-pressed={activeStar === 'muhsen'}
              style={{ position: 'absolute', left: '18%', top: '52%', transform: 'translate(-50%, -50%)', background: 'none', border: 'none', padding: 10, cursor: 'pointer' }}
            >
              <motion.span
                animate={reduce ? {} : { y: [0, -3, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ display: 'block', width: 16, height: 16, borderRadius: '50%', background: '#F7E4C8', boxShadow: '0 0 0 6px rgba(247,228,200,0.25), 0 0 18px rgba(247,228,200,0.8)' }}
              />
              <span className="mono" style={{ display: 'block', marginTop: 8, fontSize: 9, color: '#D6B8C8', letterSpacing: '0.08em' }}>muhsen</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveStar((s) => (s === 'zakyra' ? null : 'zakyra'))}
              aria-label="Zakyra's star"
              aria-pressed={activeStar === 'zakyra'}
              style={{ position: 'absolute', left: '75%', top: '52%', transform: 'translate(-50%, -50%)', background: 'none', border: 'none', padding: 10, cursor: 'pointer' }}
            >
              <motion.span
                animate={reduce ? {} : { y: [0, -4, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                style={{ display: 'block', width: 16, height: 16, borderRadius: '50%', background: '#F4D2E1', boxShadow: '0 0 0 6px rgba(244,210,225,0.25), 0 0 18px rgba(244,210,225,0.85)' }}
              />
              <span className="mono" style={{ display: 'block', marginTop: 8, fontSize: 9, color: '#D6B8C8', letterSpacing: '0.08em' }}>zakyra</span>
            </button>

            <div style={{ position: 'absolute', left: 14, bottom: 12, right: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 10 }}>
              <p className="mono" style={{ fontSize: 9, color: '#D6B8C8', letterSpacing: '0.08em' }}>{NIGHT_CALLS.sinceLabel}</p>
              <p className="mono" style={{ fontSize: 9, color: '#D8B8C9', letterSpacing: '0.06em' }}>tap a star</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginBottom: 14, flexWrap: 'wrap' }}>
            <div className="soft-card" style={{ padding: '14px 18px', minWidth: 160, textAlign: 'center', background: 'rgba(38, 24, 33, 0.96)' }}>
              <p className="mono" style={{ fontSize: 9, letterSpacing: '0.16em', color: '#E6C2D5', marginBottom: 8 }}>NIGHTS CONNECTED</p>
              <p className="mono" style={{ fontSize: 34, lineHeight: 1, color: '#F2AFCB' }}>{nights}</p>
              <p className="mono" style={{ fontSize: 9, color: '#D2B2C3', marginTop: 8, letterSpacing: '0.06em' }}>and counting</p>
            </div>
          </div>

          <div style={{ minHeight: 54, marginBottom: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.p
              key={activeStar || 'none'}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="hand"
              style={{ fontSize: 24, color: '#F0D2E0', textAlign: 'center', lineHeight: 1.35 }}
              aria-live="polite"
            >
              {activeStar === 'muhsen' ? NIGHT_CALLS.muhsenStar : activeStar === 'zakyra' ? NIGHT_CALLS.zakyraStar : 'two little stars, one favorite call.'}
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

        <Divider symbol="Ëš" />

        <button className="btn-pink" onClick={onNext} style={{ marginTop: 6 }}>
          next memory <span aria-hidden="true">â™¡</span>
        </button>
      </div>
    </section>
  );
}

