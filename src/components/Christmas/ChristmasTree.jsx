import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';

const TREE_ROWS = [
  '                  ✦                  ',
  '                 /★\\                 ',
  '                /.*.\\                ',
  "               /o'~'o\\               ",
  "              /.*.~.*.\\              ",
  "             /o'~'.'.~'o\\             ",
  "        ~*~'/.*.o.~.o.*.\\'~*~        ",
  "           /o'.~.*.'.*.~.'o\\           ",
  "          /.*.o'.~.~.~.'o.*.\\          ",
  "      ~*~'/o'.~.*.o.o.*.~.'o\\'~*~      ",
  "         /.*.'.o.~.*.~.o.'.*.\\         ",
  "        /o'~.*.'.~.'.~.'.*.~'o\\        ",
  "    ~*~'/.*.o'.~.o.*.o.~.'o.*.\\'~*~    ",
  "       /o'.'.~.*.'.'.'.*.~.'.'o\\       ",
  "      /.*.o'~.'.o.~.~.o.'.~'o.*.\\      ",
  "  ~*~'/o'.~.*.'.~.o.*.o.~.'.*.~.'o\\'~*~  ",
  "     /.*.'.o'.~.*.'.'.*.~.'o.'.*.\\     ",
  "    /o'~.'.*.~.'o'.~.'o'~.*.'.~'o\\    ",
  '               [|||||]               ',
  '              /_______\\              ',
];

function buildTree() {
  // ASCII pine silhouette with garland, ornaments, and lights.
  return TREE_ROWS.map((text, i) => {
    let kind = 'mid';
    if (i === 0) kind = 'starTop';
    else if (i === 1) kind = 'star';
    else if (i < 5) kind = 'top';
    else if (i < 12) kind = 'mid';
    else if (i < 18) kind = 'low';
    else kind = 'base';
    return { text, kind };
  });
}

const TREE = buildTree();

function colorFor(ch, kind, lit) {
  if (kind === 'starTop') return '#FFF0B8';
  if (kind === 'star') {
    if (ch === '★') return '#FFE38A';
    return '#F7D7A1';
  }
  if (kind === 'base') {
    if (ch === '[' || ch === ']' || ch === '|') return '#D5A06E';
    if (ch === '_' || ch === '/' || ch === '\\') return '#D8B6C8';
    return '#E6C8D8';
  }

  if (ch === '/' || ch === '\\') return '#F2C8DA'; // tree edge
  if (ch === '~') return lit ? '#FFB7D8' : '#D89BB8'; // garland
  if (ch === "'") return lit ? '#FFD6E8' : '#DFAFC8'; // needles/detail
  if (ch === '.') return lit ? '#FFF3C9' : '#E9CAD8'; // snow sparkle
  if (ch === 'o') return lit ? '#FFCC8F' : '#F0B7CF'; // ornaments
  if (ch === '*') return lit ? '#FFF2A8' : '#F2C6D8'; // lights
  return '#EBC7D9';
}

function SnowDots({ reduce }) {
  const dots = [
    { left: '10%', top: '12%', size: 10, delay: 0 },
    { left: '84%', top: '16%', size: 8, delay: 0.8 },
    { left: '16%', top: '68%', size: 7, delay: 1.2 },
    { left: '86%', top: '64%', size: 10, delay: 0.4 },
    { left: '50%', top: '4%', size: 7, delay: 1.6 },
    { left: '28%', top: '10%', size: 5, delay: 0.3 },
    { left: '72%', top: '74%', size: 6, delay: 1.1 },
  ];
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {dots.map((d, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 30% 30%, rgba(255,245,250,0.95), rgba(244,184,210,0.25))',
            boxShadow: '0 0 14px rgba(244,184,210,0.35)',
            opacity: 0.75,
            animation: reduce ? 'none' : `softFloat ${3.4 + i * 0.35}s ease-in-out ${d.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function TreeArt({ stage }) {
  const reduce = useReducedMotion();
  const visibleCount = useMemo(() => {
    if (stage <= 0) return 2;
    if (stage === 1) return 8;
    if (stage === 2) return 14;
    if (stage === 3) return 18;
    return TREE.length;
  }, [stage]);

  return (
    <div
      className="tree-scene"
      aria-label="A pink ASCII Christmas tree"
      role="img"
      style={{ position: 'relative', width: '100%', maxWidth: 560, padding: '20px 8px 10px', perspective: '1000px', overflow: 'hidden' }}
    >
      <SnowDots reduce={reduce} />

      {/* warm glow behind the tree */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%',
          top: '8%',
          width: 360,
          height: 360,
          transform: 'translateX(-50%)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,224,160,0.22) 0%, rgba(255,150,200,0.16) 28%, rgba(255,150,200,0.0) 72%)',
          filter: 'blur(2px)',
          pointerEvents: 'none',
        }}
      />
      {/* garland glow layer */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%',
          top: '28%',
          width: 320,
          height: 220,
          transform: 'translateX(-50%)',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(255,170,210,0.16) 0%, rgba(255,170,210,0.0) 70%)',
          filter: 'blur(8px)',
          pointerEvents: 'none',
          opacity: stage >= 3 ? 1 : 0.35,
          transition: 'opacity 600ms ease',
        }}
      />

      <motion.pre
        className="mono"
        // rotateX is set here (not just inline) so the animated rotateZ / y
        // values don't replace the inline transform and flatten the 3D tilt.
        animate={reduce ? { rotateX: 10 } : { rotateX: 10, rotateZ: [-0.35, 0.35, -0.35], y: [0, -3, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          margin: 0,
          fontSize: 'clamp(8px, 2.35vw, 15px)',
          lineHeight: 1.16,
          letterSpacing: '0.01em',
          textAlign: 'center',
          userSelect: 'none',
          color: '#E7C2D5',
          transformStyle: 'preserve-3d',
          transform: 'rotateX(10deg)',
          textShadow: '0 12px 28px rgba(0,0,0,0.42)',
          position: 'relative',
          zIndex: 2,
          whiteSpace: 'pre',
        }}
      >
        {TREE.map((row, rIdx) => {
          const show = rIdx < visibleCount;
          const isStar = row.kind === 'starTop' || row.kind === 'star';
          const lit = stage >= 3;
          return (
            <div
              key={rIdx}
              style={{
                height: '1.16em',
                opacity: show ? 1 : 0,
                transform: show ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.985)',
                filter: show ? 'blur(0px)' : 'blur(2px)',
                transition: 'opacity 560ms cubic-bezier(.22,1,.36,1), transform 700ms cubic-bezier(.22,1,.36,1), filter 560ms ease',
                transitionDelay: `${Math.min(rIdx * 28, 260)}ms`,
              }}
            >
              {row.text.split('').map((ch, i) => {
                const color = colorFor(ch, row.kind, lit);
                const twinkle = lit && (ch === "'" || ch === '.' || ch === '*' || ch === 'o' || ch === '~');
                const starGlow = isStar && (ch === '★' || ch === '✦') && stage >= 4;
                const ornamentGlow = lit && ch === 'o';
                return (
                  <span
                    key={i}
                    style={{
                      display: 'inline-block',
                      width: '0.62em',
                      color,
                      textShadow: starGlow
                        ? '0 0 10px rgba(255,235,170,0.95), 0 0 24px rgba(255,214,120,0.60), 0 0 42px rgba(255,190,120,0.28)'
                        : ornamentGlow
                          ? '0 0 10px rgba(255,200,150,0.55), 0 0 18px rgba(255,170,200,0.25)'
                          : twinkle
                            ? '0 0 8px rgba(255,215,235,0.55)'
                            : '0 1px 2px rgba(0,0,0,0.25)',
                      animation: twinkle && !reduce ? `twinkle ${2.0 + (i % 5) * 0.35}s ease-in-out ${(i % 7) * 0.14}s infinite` : 'none',
                      transform: starGlow ? 'scale(1.18)' : 'none',
                    }}
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                );
              })}
            </div>
          );
        })}
      </motion.pre>

      {/* floor glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 10,
          width: '74%',
          height: 30,
          transform: 'translateX(-50%)',
          borderRadius: '999px',
          background: 'radial-gradient(ellipse at center, rgba(240,175,203,0.26) 0%, rgba(240,175,203,0.08) 35%, transparent 72%)',
          filter: 'blur(2px)',
          zIndex: 1,
        }}
      />
    </div>
  );
}

function Present({ onOpen, opened }) {
  const reduce = useReducedMotion();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, marginTop: 10 }}>
      <motion.button
        type="button"
        onClick={onOpen}
        aria-label={opened ? 'Present opened' : 'Open the present'}
        disabled={opened}
        style={{ background: 'none', border: 'none', padding: 8, cursor: opened ? 'default' : 'pointer', position: 'relative' }}
        animate={opened ? { scale: [1, 1.04, 0.96, 1], y: [0, -6, 0] } : (!reduce ? { y: [0, -6, 0], rotate: [0, -0.6, 0.6, 0] } : {})}
        transition={opened ? { duration: 0.7 } : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        whileTap={opened ? {} : { scale: 0.98 }}
      >
        <div style={{ position: 'relative', width: 150, height: 128, filter: 'drop-shadow(0 16px 24px rgba(0,0,0,0.35))' }}>
          <motion.div
            animate={opened ? { y: -44, rotate: -14, x: 12, opacity: 0.95 } : { y: 0, rotate: 0, x: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'absolute', left: 12, top: 24, width: 126, height: 30, background: 'linear-gradient(180deg, #6A3A55 0%, #412233 100%)', border: '1px solid rgba(244,184,210,0.30)', borderRadius: '8px 8px 4px 4px', zIndex: 3, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.16)' }}
          >
            <div style={{ position: 'absolute', left: '50%', top: -2, transform: 'translateX(-50%)', width: 18, height: 34, background: 'linear-gradient(180deg, rgba(255,236,244,0.32), rgba(255,236,244,0.12))', borderLeft: '1px solid rgba(244,184,210,0.25)', borderRight: '1px solid rgba(244,184,210,0.25)' }} />
            <div style={{ position: 'absolute', left: '50%', top: -12, transform: 'translateX(-50%)', width: 38, height: 18 }}>
              <span style={{ position: 'absolute', left: 0, top: 4, width: 18, height: 11, border: '1px solid rgba(244,184,210,0.3)', borderRadius: '10px 10px 2px 10px', background: 'rgba(255,240,246,0.16)', transform: 'rotate(-15deg)' }} />
              <span style={{ position: 'absolute', right: 0, top: 4, width: 18, height: 11, border: '1px solid rgba(244,184,210,0.3)', borderRadius: '10px 10px 10px 2px', background: 'rgba(255,240,246,0.16)', transform: 'rotate(15deg)' }} />
            </div>
          </motion.div>

          <div style={{ position: 'absolute', left: 18, top: 50, width: 114, height: 72, background: 'linear-gradient(180deg, #553046 0%, #2F1A27 100%)', border: '1px solid rgba(244,184,210,0.28)', borderRadius: '4px 4px 10px 10px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12)' }}>
            <div style={{ position: 'absolute', left: '50%', top: 0, transform: 'translateX(-50%)', width: 18, height: '100%', background: 'linear-gradient(180deg, rgba(255,236,244,0.26), rgba(255,236,244,0.10))', borderLeft: '1px solid rgba(244,184,210,0.25)', borderRight: '1px solid rgba(244,184,210,0.25)' }} />
            <div style={{ position: 'absolute', left: 10, bottom: 10, width: 28, height: 20, background: 'rgba(40,24,34,0.96)', border: '1px solid rgba(244,184,210,0.22)', borderRadius: 2, transform: 'rotate(-5deg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: '"Caveat", cursive', fontSize: 14, color: '#F0BFD5', lineHeight: 1 }}>for you</span>
            </div>
            <div style={{ position: 'absolute', right: 10, top: 10, color: '#E2BFD2', fontSize: 10 }} aria-hidden="true">♡</div>
          </div>

          {opened && (
            <>
              {[...Array(10)].map((_, i) => (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  initial={{ opacity: 0, x: 75, y: 45, scale: 0.4 }}
                  animate={{ opacity: [0, 1, 0], x: 75 + (i - 4.5) * 18, y: [45, -12 - (i % 4) * 14, -42], scale: [0.4, 1.05, 0.85] }}
                  transition={{ duration: 1.5, delay: i * 0.04, ease: 'easeOut' }}
                  style={{ position: 'absolute', color: ['#F2C4D8', '#F0D8A8', '#E8BBD0', '#F6E8F0'][i % 4], fontSize: 14 + (i % 2) * 2, pointerEvents: 'none' }}
                >
                  {['♡', '✦', '˚', '✧', '♡', '⋆', '✦', '♡', '˚', '✧'][i]}
                </motion.span>
              ))}
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: [0, 0.9, 0], scale: [0.6, 1.2, 1.6] }}
                transition={{ duration: 1.2 }}
                style={{ position: 'absolute', left: '50%', top: '35%', width: 140, height: 140, marginLeft: -70, marginTop: -70, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,232,190,0.75) 0%, rgba(255,190,220,0.18) 30%, rgba(255,240,245,0.0) 72%)', pointerEvents: 'none', zIndex: 4 }}
              />
            </>
          )}
        </div>
      </motion.button>

      {!opened && (
        <p className="hand" style={{ fontSize: 24, color: '#F0D2E0', textAlign: 'center' }}>
          tap the present, baby ♡
        </p>
      )}
    </div>
  );
}

export default function ChristmasTree({ onNext }) {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(0);
  const [presentVisible, setPresentVisible] = useState(false);
  const [opened, setOpened] = useState(false);
  const [showNext, setShowNext] = useState(false);

  useEffect(() => {
    const timers = [];
    const t = (fn, ms) => timers.push(window.setTimeout(fn, ms));
    const step = reduce ? 50 : 700;
    t(() => setStage(1), step);
    t(() => setStage(2), step * 2.2);
    t(() => setStage(3), step * 3.4);
    t(() => setStage(4), step * 4.6);
    t(() => setPresentVisible(true), step * 5.6);
    return () => timers.forEach(clearTimeout);
  }, [reduce]);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    window.setTimeout(() => setShowNext(true), reduce ? 0 : 1200);
  };

  return (
    <section className="screen" aria-label="Christmas tree reveal" style={{ justifyContent: 'flex-start', paddingTop: 'calc(34px + env(safe-area-inset-top, 0px))' }}>
      <div style={{ width: '100%', maxWidth: 600, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <motion.p className="chapter-title" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0.01 : 0.6 }} style={{ marginBottom: 10 }}>
          a little christmas surprise
        </motion.p>

        <div className="scene-stage" style={{ width: '100%', padding: '16px 10px 8px', marginBottom: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
            <TreeArt stage={stage} />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: stage >= 4 ? 1 : 0, y: stage >= 4 ? 0 : 8 }}
          transition={{ duration: reduce ? 0.01 : 0.6 }}
          style={{ display: 'flex', alignItems: 'flex-end', gap: 12, marginTop: 6, marginBottom: 6, width: '100%', justifyContent: 'center' }}
        >
          <Bunny state={opened ? 'happy' : 'idle'} size="sm" />
          <div className="soft-card" style={{ padding: '10px 14px', maxWidth: 240 }}>
            <p className="hand" style={{ fontSize: 20, color: '#F0D2E0', lineHeight: 1.3, textAlign: 'center' }}>
              i found something for you, kyra!! ♡
            </p>
          </div>
        </motion.div>

        <AnimatePresence>
          {presentVisible && (
            <motion.div initial={{ opacity: 0, y: 16, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: reduce ? 0.01 : 0.7, ease: [0.22, 1, 0.36, 1] }}>
              <Present onOpen={handleOpen} opened={opened} />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showNext && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0.01 : 0.5 }} style={{ marginTop: 22 }}>
              <button className="btn-pink" onClick={onNext}>
                <span aria-hidden="true">♡</span> open our memories <span aria-hidden="true">♡</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
