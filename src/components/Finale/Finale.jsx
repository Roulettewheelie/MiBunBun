import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';
import { Divider } from '../Decor';
import { SITE } from '../../data/memories';

export default function Finale({ onReplay }) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setShow(true), reduce ? 0 : 250);
    const t2 = window.setTimeout(() => setShowDetails(true), reduce ? 0 : 1200);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
  }, [reduce]);

  return (
    <section className="screen scroll-screen" aria-label="Final screen" style={{ justifyContent: 'flex-start', paddingTop: 'calc(48px + env(safe-area-inset-top, 0px))' }}>
      <div style={{ width: '100%', maxWidth: 480, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: show ? 1 : 0 }}
          transition={{ duration: reduce ? 0.01 : 0.9 }}
          style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <div aria-hidden="true" style={{ position: 'relative', width: '100%', height: 40, marginBottom: 10 }}>
            <span style={{ position: 'absolute', left: '18%', top: 4, color: '#EBC6D8', fontSize: 14 }}>✦</span>
            <span style={{ position: 'absolute', right: '20%', top: 10, color: '#EBC6D8', fontSize: 12 }}>˚</span>
            <span style={{ position: 'absolute', left: '46%', top: 0, color: '#E8C1D4', fontSize: 10 }}>⋆</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: show ? 1 : 0, y: show ? 0 : 10 }}
            transition={{ duration: reduce ? 0.01 : 0.8, delay: reduce ? 0 : 0.1 }}
            style={{ marginBottom: 24 }}
          >
            <Bunny state="carryingCarrot" size="lg" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.9 }}
            transition={{ duration: reduce ? 0.01 : 0.7, delay: reduce ? 0 : 0.3 }}
            style={{ marginBottom: 18 }}
          >
            <div
              aria-hidden="true"
              style={{
                width: 74,
                height: 74,
                borderRadius: '50%',
                background: 'radial-gradient(circle at 35% 35%, rgba(20, 12, 17, 0.72), #F4D7E4)',
                border: '1px solid rgba(244,184,210,0.30)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 10px 24px rgba(0,0,0,0.32), 0 0 0 8px rgba(244,215,228,0.25)',
                margin: '0 auto',
              }}
            >
              <span style={{ fontSize: 28, color: '#F2AFCB', lineHeight: 1 }}>♡</span>
            </div>
          </motion.div>

          <motion.p
            className="mono"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: show ? 1 : 0, y: show ? 0 : 8 }}
            transition={{ duration: reduce ? 0.01 : 0.7, delay: reduce ? 0 : 0.45 }}
            style={{ fontSize: 'clamp(14px, 3.8vw, 18px)', letterSpacing: '0.28em', color: '#F0C9DB', marginBottom: 10 }}
          >
            MUHSEN <span style={{ color: '#F0B7D0' }}>♡</span> ZAKYRA
          </motion.p>

          <motion.p
            className="mono"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: show ? 1 : 0, y: show ? 0 : 8 }}
            transition={{ duration: reduce ? 0.01 : 0.7, delay: reduce ? 0 : 0.6 }}
            style={{ fontSize: 'clamp(20px, 5.5vw, 30px)', letterSpacing: '0.12em', color: '#F0DCE6', marginBottom: 14 }}
          >
            11.04.2026 → ∞
          </motion.p>

          <motion.p
            className="serif"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: show ? 1 : 0, y: show ? 0 : 8 }}
            transition={{ duration: reduce ? 0.01 : 0.7, delay: reduce ? 0 : 0.75 }}
            style={{ fontSize: 'clamp(30px, 8vw, 46px)', lineHeight: 1.15, color: '#F3D7E5', marginBottom: 24, fontWeight: 500, textWrap: 'balance' }}
          >
            MY FOREVER LOVE
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: showDetails ? 1 : 0, y: showDetails ? 0 : 10 }}
            transition={{ duration: reduce ? 0.01 : 0.7 }}
            style={{ width: '100%', maxWidth: 360, visibility: showDetails ? 'visible' : 'hidden' }}
          >
            <div className="paper-card" style={{ padding: '20px 20px 18px', textAlign: 'left', marginBottom: 20 }}>
              <p className="mono" style={{ fontSize: 9, letterSpacing: '0.16em', color: '#DAB8CA', marginBottom: 14, textAlign: 'center' }}>DELIVERY RECEIPT</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '10px 14px', alignItems: 'baseline' }}>
                <span className="mono" style={{ fontSize: 10, color: '#D2B2C3', letterSpacing: '0.06em' }}>recipient</span>
                <span className="mono" style={{ fontSize: 12, color: '#F0DCE6' }}>zakyra</span>

                <span className="mono" style={{ fontSize: 10, color: '#D2B2C3', letterSpacing: '0.06em' }}>sender</span>
                <span className="mono" style={{ fontSize: 12, color: '#F0DCE6' }}>muhsen</span>

                <span className="mono" style={{ fontSize: 10, color: '#D2B2C3', letterSpacing: '0.06em' }}>package</span>
                <span className="mono" style={{ fontSize: 12, color: '#F0DCE6' }}>infinite love</span>

                <span className="mono" style={{ fontSize: 10, color: '#D2B2C3', letterSpacing: '0.06em' }}>delivery status</span>
                <span className="mono" style={{ fontSize: 12, color: '#F2AFCB' }}>forever ♡</span>
              </div>
            </div>

            <p className="hand" style={{ fontSize: 30, color: '#F0BFD5', lineHeight: 1.4, marginBottom: 20, textAlign: 'center', textWrap: 'balance' }}>
              merry christmas, my baby wifebun ♡
            </p>

            <Divider symbol="✦" />

            <button type="button" className="btn-pink" onClick={onReplay} style={{ marginTop: 10 }}>
              <span aria-hidden="true">♡</span> REPLAY OUR STORY <span aria-hidden="true">♡</span>
            </button>

            <p className="mono" style={{ marginTop: 18, fontSize: 9, color: '#D0B1C2', letterSpacing: '0.08em' }}>
              made with love, for {SITE.recipient.toLowerCase()}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

