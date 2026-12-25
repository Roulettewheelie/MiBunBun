import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';
import PhotoFrame from '../PhotoFrame';
import { SectionHeading, Divider } from '../Decor';
import { CODE_GEASS } from '../../data/memories';

function ChessPiece({ type, color, selected, onClick, label }) {
  // Simple original SVG chess piece silhouettes (not copyrighted artwork).
  const fill = color === 'black' ? '#F0DCE6' : 'rgba(20, 12, 17, 0.72)';
  const stroke = '#A66A85';
  const accent = color === 'black' ? '#D8B9C9' : '#E8BFD0';
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={selected}
      style={{
        background: 'none',
        border: 'none',
        padding: 8,
        cursor: 'pointer',
        borderRadius: 14,
        outline: 'none',
        transform: selected ? 'translateY(-4px)' : 'none',
        transition: 'transform 0.2s ease',
      }}
    >
      <svg width="72" height="96" viewBox="0 0 72 96" role="img" aria-hidden="true">
        <defs>
          <filter id={`shadow-${type}-${color}`} x="-10%" y="-10%" width="130%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="1.8" floodColor="#A66A85" floodOpacity="0.25" />
          </filter>
        </defs>
        <g filter={`url(#shadow-${type}-${color})`}>
          {type === 'king' ? (
            <>
              <rect x="32" y="8" width="8" height="18" rx="2" fill={fill} stroke={stroke} strokeWidth="1.5" />
              <rect x="26" y="14" width="20" height="6" rx="2" fill={fill} stroke={stroke} strokeWidth="1.5" />
              <path d="M24 34 L48 34 L44 52 L28 52 Z" fill={fill} stroke={stroke} strokeWidth="1.5" />
              <path d="M26 52 L46 52 L52 72 L20 72 Z" fill={fill} stroke={stroke} strokeWidth="1.5" />
              <rect x="16" y="72" width="40" height="8" rx="3" fill={fill} stroke={stroke} strokeWidth="1.5" />
              <rect x="13" y="80" width="46" height="8" rx="3" fill={fill} stroke={stroke} strokeWidth="1.5" />
              <path d="M30 40 L36 58 L42 40" fill="none" stroke={accent} strokeWidth="1.2" />
            </>
          ) : (
            <>
              <circle cx="36" cy="16" r="6" fill={fill} stroke={stroke} strokeWidth="1.5" />
              <circle cx="36" cy="10" r="2.5" fill={fill} stroke={stroke} strokeWidth="1.2" />
              <path d="M28 26 C28 22 44 22 44 26 L42 34 L30 34 Z" fill={fill} stroke={stroke} strokeWidth="1.5" />
              <path d="M28 34 L44 34 L46 54 L26 54 Z" fill={fill} stroke={stroke} strokeWidth="1.5" />
              <path d="M26 54 L46 54 L52 72 L20 72 Z" fill={fill} stroke={stroke} strokeWidth="1.5" />
              <rect x="16" y="72" width="40" height="8" rx="3" fill={fill} stroke={stroke} strokeWidth="1.5" />
              <rect x="13" y="80" width="46" height="8" rx="3" fill={fill} stroke={stroke} strokeWidth="1.5" />
              <path d="M31 42 L36 56 L41 42" fill="none" stroke={accent} strokeWidth="1.2" />
            </>
          )}
        </g>
      </svg>
    </button>
  );
}

export default function CodeGeass({ onNext }) {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState(null); // 'king' | 'queen' | null

  const message = selected === 'king'
    ? CODE_GEASS.blackKingMsg
    : selected === 'queen'
      ? CODE_GEASS.whiteQueenMsg
      : 'tap a piece';

  return (
    <section className="screen screen-top scroll-screen" aria-label="Code Geass chapter">
      <div style={{ width: '100%', maxWidth: 520, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <SectionHeading label="memory 05" title={CODE_GEASS.title} note="a little universe of our own" />

        <div className="paper-card" style={{ width: '100%', padding: '22px 18px 20px', marginBottom: 20, background: 'linear-gradient(180deg, rgba(30, 18, 25, 0.9) 0%, rgba(35, 22, 30, 0.92) 40%, rgba(38, 24, 33, 0.96) 100%)' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: '#A07A92', padding: '6px 10px', border: '1px solid rgba(244,184,210,0.2)', borderRadius: 999, background: 'rgba(255,249,252,0.7)' }}>{CODE_GEASS.pairTop}</span>
          </div>

          {/* Chessboard */}
          <div style={{ width: 'min(100%, 320px)', margin: '0 auto 18px', padding: 10, background: '#2A1822', borderRadius: 8, border: '1px solid rgba(244,184,210,0.2)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.5)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridTemplateRows: 'repeat(4, 1fr)', aspectRatio: '1 / 1', border: '1px solid rgba(244,184,210,0.22)', borderRadius: 2, overflow: 'hidden', position: 'relative' }}>
              {Array.from({ length: 16 }).map((_, i) => {
                const row = Math.floor(i / 4);
                const col = i % 4;
                const dark = (row + col) % 2 === 1;
                return (
                  <div
                    key={i}
                    aria-hidden="true"
                    style={{
                      background: dark ? '#7A5A6C' : '#1E1219',
                      boxShadow: dark ? 'inset 0 0 0 1px rgba(244,184,210,0.08)' : 'inset 0 0 0 1px rgba(255,255,255,0.5)',
                    }}
                  />
                );
              })}

              {/* Pieces positioned on board */}
              <motion.div
                style={{ position: 'absolute', left: '12.5%', top: '56%', transform: 'translate(-50%, -50%)', zIndex: 2 }}
                initial={reduce ? false : { x: -10, opacity: 0 }}
                animate={{ x: selected ? 18 : 0, opacity: 1, y: selected === 'king' ? -4 : 0 }}
                transition={{ duration: reduce ? 0.01 : 0.8, ease: 'easeOut' }}
              >
                <ChessPiece type="king" color="black" selected={selected === 'king'} onClick={() => setSelected((s) => (s === 'king' ? null : 'king'))} label="Lelouch piece, representing Muhsen" />
              </motion.div>

              <motion.div
                style={{ position: 'absolute', right: '12.5%', top: '56%', transform: 'translate(50%, -50%)', zIndex: 2 }}
                initial={reduce ? false : { x: 10, opacity: 0 }}
                animate={{ x: selected ? -18 : 0, opacity: 1, y: selected === 'queen' ? -4 : 0 }}
                transition={{ duration: reduce ? 0.01 : 0.8, ease: 'easeOut' }}
              >
                <ChessPiece type="queen" color="white" selected={selected === 'queen'} onClick={() => setSelected((s) => (s === 'queen' ? null : 'queen'))} label="C.C. piece, representing Zakyra" />
              </motion.div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, padding: '0 4px' }}>
              <span className="mono" style={{ fontSize: 9, color: '#D6B8C8', letterSpacing: '0.08em' }}>black king</span>
              <span className="mono" style={{ fontSize: 9, color: '#D6B8C8', letterSpacing: '0.08em' }}>white queen</span>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginBottom: 16 }}>
            <p className="mono" style={{ fontSize: 12, letterSpacing: '0.18em', color: '#E8C9D8', marginBottom: 6 }}>{CODE_GEASS.pairTop}</p>
            <p className="mono" style={{ fontSize: 11, letterSpacing: '0.16em', color: '#DAB8CA' }}>{CODE_GEASS.pairBottom}</p>
          </div>

          <div className="soft-card" style={{ padding: '14px 16px', marginBottom: 16, background: 'rgba(255,249,252,0.85)', minHeight: 62, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p className="hand" style={{ fontSize: 24, color: '#F0D2E0', textAlign: 'center', lineHeight: 1.4 }} aria-live="polite">
              {message}
            </p>
          </div>

          <p className="serif" style={{ fontSize: 19, lineHeight: 1.85, color: '#EBD6E1', textAlign: 'center', whiteSpace: 'pre-line' }}>
            {CODE_GEASS.body}
          </p>

          <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px dashed rgba(244,184,210,0.24)' }}>
            <p className="mono" style={{ fontSize: 9, letterSpacing: '0.1em', color: '#D2B2C3', textAlign: 'center', marginBottom: 10 }}>
              optional keepsakes (add your own images)
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <PhotoFrame
                  src={CODE_GEASS.lelouchImage}
                  alt="A user-provided image representing Lelouch"
                  aspect="4 / 5"
                  fallbackNote="Lelouch"
                  style={{ borderRadius: 8 }}
                />
                <p className="mono" style={{ fontSize: 9, color: '#D6B8C8', textAlign: 'center', marginTop: 8, letterSpacing: '0.08em' }}>LELOUCH</p>
              </div>
              <div>
                <PhotoFrame
                  src={CODE_GEASS.ccImage}
                  alt="A user-provided image representing C.C."
                  aspect="4 / 5"
                  fallbackNote="C.C."
                  style={{ borderRadius: 8 }}
                />
                <p className="mono" style={{ fontSize: 9, color: '#D6B8C8', textAlign: 'center', marginTop: 8, letterSpacing: '0.08em' }}>C.C.</p>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 10 }}>
          <Bunny state="curious" size="sm" />
          <p className="hand" style={{ fontSize: 20, color: '#F0C9DB', paddingBottom: 8 }}>every universe, still you.</p>
        </div>

        <Divider symbol="âœ¦" />

        <button className="btn-pink" onClick={onNext} style={{ marginTop: 6 }}>
          next memory <span aria-hidden="true">â™¡</span>
        </button>
      </div>
    </section>
  );
}

