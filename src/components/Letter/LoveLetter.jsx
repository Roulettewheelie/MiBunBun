import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';
import { SectionHeading, Divider } from '../Decor';
import { LETTER_PARAGRAPHS } from '../../data/memories';

export default function LoveLetter({ onNext }) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setShow(true), reduce ? 0 : 250);
    return () => window.clearTimeout(t);
  }, [reduce]);

  return (
    <section className="screen screen-top scroll-screen" aria-label="The final love letter" style={{ paddingBottom: 'calc(48px + env(safe-area-inset-bottom, 0px))' }}>
      <div style={{ width: '100%', maxWidth: 620, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <SectionHeading label="for you" title="To My Forever Love, Zakyra â™¡" note="read this slowly, baby" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: show ? 1 : 0, y: show ? 0 : 16 }}
          transition={{ duration: reduce ? 0.01 : 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ width: '100%' }}
        >
          <article
            className="paper-card"
            style={{
              padding: '28px 22px 24px',
              background: 'linear-gradient(180deg, #35212D 0%, #1B1017 100%)',
              overflow: 'visible',
            }}
          >
            <div aria-hidden="true" style={{ position: 'absolute', top: 14, right: 18, color: '#E8C9D7', fontSize: 16 }}>â™¡</div>
            <div aria-hidden="true" style={{ position: 'absolute', top: 18, left: 18, color: '#D8BACA', fontSize: 12 }}>âœ¦</div>
            <div aria-hidden="true" style={{ position: 'absolute', bottom: 16, left: 20, color: '#D8BACA', fontSize: 12 }}>Ëš</div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 22, paddingBottom: 14, borderBottom: '1px solid rgba(244,184,210,0.18)' }}>
              <p className="mono" style={{ fontSize: 9, letterSpacing: '0.16em', color: '#DAB8CA' }}>A LETTER FOR KYRA</p>
              <p className="mono" style={{ fontSize: 9, letterSpacing: '0.1em', color: '#D0B1C2' }}>christmas 2026</p>
            </div>

            <div style={{ padding: '0 2px' }}>
              {LETTER_PARAGRAPHS.map((para, i) => {
                const isGreeting = i === 0;
                const isSignoff = para === 'forever yours,';
                const isSignature = para === 'Muhsen â™¡';
                const isSmall = para === 'and also...';
                return (
                  <p
                    key={i}
                    className="serif"
                    style={{
                      fontSize: isGreeting ? 24 : (isSignature ? 26 : 19),
                      lineHeight: 1.9,
                      color: isSignature ? '#F0BFD5' : '#EBD6E1',
                      marginBottom: (isSignoff || isGreeting || isSmall) ? 10 : 18,
                      marginTop: isSignoff ? 10 : 0,
                      whiteSpace: 'pre-wrap',
                      fontStyle: isSignature ? 'italic' : 'normal',
                      letterSpacing: '0.005em',
                    }}
                  >
                    {para}
                  </p>
                );
              })}
            </div>

            <div style={{ marginTop: 26, paddingTop: 18, borderTop: '1px solid rgba(244,184,210,0.18)', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
                <Bunny state="sleeping" size="sm" />
                <p className="hand" style={{ fontSize: 18, color: '#D8B8C9', paddingBottom: 6 }}>the bunny is sleepy now...</p>
              </div>
              <div aria-hidden="true" style={{ color: '#DDBBCF', fontSize: 18, paddingBottom: 4 }}>â™¡</div>
            </div>
          </article>
        </motion.div>

        <p className="hand" style={{ marginTop: 20, fontSize: 22, color: '#F0C9DB', textAlign: 'center' }}>
          made with all my love
        </p>

        <Divider symbol="â™¡" />

        <button className="btn-pink" onClick={onNext} style={{ marginTop: 6 }}>
          one more thing <span aria-hidden="true">â™¡</span>
        </button>
      </div>
    </section>
  );
}

