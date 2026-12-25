import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';
import PhotoFrame from '../PhotoFrame';
import { SectionHeading, Divider } from '../Decor';
import { CODE_GEASS } from '../../data/memories';

const PROMISES = [
  {
    key: 'promise',
    title: 'A promise',
    line: 'I will return.',
    body: "No matter the distance, I keep choosing you. I'm not going anywhere.",
  },
  {
    key: 'comfort',
    title: 'A comfort',
    line: 'I am here.',
    body: "On hard days, you're still my safe place. You never have to face things alone.",
  },
  {
    key: 'future',
    title: 'A future',
    line: 'It is still us.',
    body: 'This is bigger than a moment. I want the little days, the big days, and every day after with you.',
  },
];

function PromiseCard({ item, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="soft-card"
      style={{
        width: '100%',
        padding: '16px 14px',
        textAlign: 'left',
        cursor: 'pointer',
        borderColor: active ? 'rgba(244,184,210,0.42)' : 'rgba(244,184,210,0.18)',
        background: active
          ? 'linear-gradient(180deg, rgba(72, 42, 58, 0.96) 0%, rgba(34, 20, 29, 0.96) 100%)'
          : 'linear-gradient(180deg, rgba(40, 25, 34, 0.92) 0%, rgba(24, 15, 20, 0.92) 100%)',
        transform: active ? 'translateY(-3px)' : 'none',
        boxShadow: active ? '0 16px 30px rgba(0,0,0,0.26), 0 0 0 1px rgba(244,184,210,0.08)' : undefined,
      }}
    >
      <p className="mono" style={{ fontSize: 9, letterSpacing: '0.16em', color: '#E6C2D5', marginBottom: 8 }}>
        {item.title.toUpperCase()}
      </p>
      <p className="hand" style={{ fontSize: 24, color: '#F0D2E0', lineHeight: 1.2 }}>
        {item.line}
      </p>
    </button>
  );
}

export default function CodeGeass({ onNext }) {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState('promise');
  const active = PROMISES.find((p) => p.key === selected) || PROMISES[0];

  return (
    <section className="screen screen-top scroll-screen" aria-label="Code Geass chapter">
      <div style={{ width: '100%', maxWidth: 560, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <SectionHeading label="memory 05" title={CODE_GEASS.title} note="a little universe of our own" />

        <div
          className="paper-card"
          style={{
            width: '100%',
            padding: '22px 18px 20px',
            marginBottom: 20,
            background: 'linear-gradient(180deg, rgba(30, 18, 25, 0.9) 0%, rgba(35, 22, 30, 0.92) 40%, rgba(38, 24, 33, 0.96) 100%)',
            overflow: 'hidden',
          }}
        >
          {/* Pair labels */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: 10,
                letterSpacing: '0.16em',
                color: '#E6C2D5',
                padding: '6px 10px',
                border: '1px solid rgba(244,184,210,0.2)',
                borderRadius: 999,
                background: 'rgba(255,249,252,0.04)',
              }}
            >
              {CODE_GEASS.pairTop}
            </span>
            <span
              className="mono"
              style={{
                fontSize: 10,
                letterSpacing: '0.16em',
                color: '#DAB8CA',
                padding: '6px 10px',
                border: '1px solid rgba(244,184,210,0.16)',
                borderRadius: 999,
                background: 'rgba(255,249,252,0.02)',
              }}
            >
              {CODE_GEASS.pairBottom}
            </span>
          </div>

          {/* Character images */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 14, marginBottom: 16 }}>
            <div>
              <PhotoFrame
                src={CODE_GEASS.lelouchImage}
                alt="A user-provided image representing Lelouch"
                aspect="4 / 5"
                style={{ borderRadius: 10, border: '1px solid rgba(244,184,210,0.2)', boxShadow: '0 14px 30px rgba(0,0,0,0.28)' }}
              />
              <p className="mono" style={{ fontSize: 9, color: '#E6C2D5', textAlign: 'center', marginTop: 8, letterSpacing: '0.12em' }}>
                LELOUCH / MUHSEN
              </p>
            </div>
            <div>
              <PhotoFrame
                src={CODE_GEASS.ccImage}
                alt="A user-provided image representing C.C."
                aspect="4 / 5"
                style={{ borderRadius: 10, border: '1px solid rgba(244,184,210,0.2)', boxShadow: '0 14px 30px rgba(0,0,0,0.28)' }}
              />
              <p className="mono" style={{ fontSize: 9, color: '#E6C2D5', textAlign: 'center', marginTop: 8, letterSpacing: '0.12em' }}>
                C.C. / ZAKYRA
              </p>
            </div>
          </div>

          {/* Promise selector (replaces chess) */}
          <div
            style={{
              position: 'relative',
              marginBottom: 16,
              padding: '14px 12px',
              borderRadius: 14,
              background: 'rgba(20, 12, 17, 0.45)',
              border: '1px solid rgba(244,184,210,0.12)',
              overflow: 'hidden',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(circle at 50% 40%, rgba(244,184,210,0.12), transparent 65%)',
                pointerEvents: 'none',
              }}
            />
            <p className="mono" style={{ position: 'relative', fontSize: 10, letterSpacing: '0.2em', color: '#E6C2D5', textAlign: 'center', marginBottom: 10 }}>
              DIFFERENT UNIVERSE, SAME LOVE
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10, position: 'relative' }}>
              {PROMISES.map((item) => (
                <PromiseCard key={item.key} item={item} active={selected === item.key} onClick={() => setSelected(item.key)} />
              ))}
            </div>
          </div>

          {/* Active message */}
          <motion.div
            key={active.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.35 }}
            className="soft-card"
            style={{
              padding: '16px 16px',
              marginBottom: 16,
              minHeight: 84,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(180deg, rgba(44, 27, 37, 0.92) 0%, rgba(28, 18, 24, 0.95) 100%)',
            }}
          >
            <p className="hand" style={{ fontSize: 28, color: '#F0D2E0', textAlign: 'center', lineHeight: 1.35 }} aria-live="polite">
              {active.body}
            </p>
          </motion.div>

          <p className="serif" style={{ fontSize: 19, lineHeight: 1.85, color: '#EBD6E1', textAlign: 'center', whiteSpace: 'pre-line' }}>
            {CODE_GEASS.body}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 10 }}>
          <Bunny state="curious" size="sm" />
          <p className="hand" style={{ fontSize: 20, color: '#F0C9DB', paddingBottom: 8 }}>every universe, still you.</p>
        </div>

        <Divider symbol="✦" />

        <button className="btn-pink" onClick={onNext} style={{ marginTop: 6 }}>
          next memory <span aria-hidden="true">♡</span>
        </button>
      </div>
    </section>
  );
}
