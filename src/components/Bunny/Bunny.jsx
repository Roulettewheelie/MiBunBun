import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BUNNY_FRAMES } from './bunnyFrames';

/**
 * Bunny sprite renderer. Frames are fixed-width ASCII for stable animation.
 * States: idle, hop, earTwitch, curious, surprised, digging, pulling, pullingFail, falling, happy, celebrating, carryingCarrot, sleeping
 */
const STATE_FRAMES = {
  idle: ['idle', 'idle', 'idle', 'blink', 'idle', 'idle', 'earTwitchL', 'idle', 'earTwitchR', 'idle'],
  hop: ['hopUp', 'hopDown'],
  earTwitch: ['earTwitchL', 'idle', 'earTwitchR', 'idle'],
  curious: ['curious', 'curious', 'idle', 'curious'],
  surprised: ['surprised'],
  digging: ['digging', 'idle', 'digging', 'idle'],
  pulling: ['pulling', 'digging', 'pulling'],
  pullingFail: ['pullingFail'],
  falling: ['falling'],
  happy: ['happy'],
  celebrating: ['celebrating', 'happy', 'celebrating', 'happy'],
  carryingCarrot: ['carryingCarrot', 'carryingCarrot', 'happy'],
  sleeping: ['sleeping', 'sleeping2'],
};

const STATE_INTERVAL = {
  idle: 900,
  hop: 180,
  earTwitch: 260,
  curious: 700,
  surprised: 1200,
  digging: 220,
  pulling: 260,
  pullingFail: 900,
  falling: 900,
  happy: 800,
  celebrating: 280,
  carryingCarrot: 800,
  sleeping: 1200,
};

export default function Bunny({
  state = 'idle',
  size = 'md',
  className = '',
  style,
  tint = '#F0BFD5',
  bounce = false,
  label = 'a tiny ascii bunny',
}) {
  const reduce = useReducedMotion();
  const frames = STATE_FRAMES[state] || STATE_FRAMES.idle;
  const interval = STATE_INTERVAL[state] || 800;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [state]);

  useEffect(() => {
    if (reduce) return undefined;
    if (frames.length <= 1) return undefined;
    const t = window.setInterval(() => {
      setIndex((i) => (i + 1) % frames.length);
    }, interval);
    return () => window.clearInterval(t);
  }, [frames, interval, reduce, state]);

  const frame = BUNNY_FRAMES[frames[reduce ? 0 : index % frames.length]] || BUNNY_FRAMES.idle;

  const fontSize = useMemo(() => {
    if (size === 'sm') return 'clamp(14px, 3.8vw, 18px)';
    if (size === 'lg') return 'clamp(22px, 6vw, 30px)';
    return 'clamp(18px, 4.8vw, 24px)';
  }, [size]);

  const content = (
    <pre
      className={`bunny-ascii ${className}`}
      aria-label={label}
      role="img"
      style={{
        margin: 0,
        display: 'inline-block',
        fontFamily: '"DM Mono", "Courier New", monospace',
        fontSize,
        lineHeight: 1.15,
        letterSpacing: '0.01em',
        color: tint,
        whiteSpace: 'pre',
        userSelect: 'none',
        textAlign: 'left',
        minWidth: '8ch',
        textShadow: '0 0 18px rgba(240,175,203,0.18), 0 2px 10px rgba(0,0,0,0.5)',
        ...style,
      }}
    >
      {frame}
    </pre>
  );

  if (bounce && !reduce) {
    return (
      <motion.div
        animate={{ y: [0, -4, 0, -2, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ display: 'inline-block' }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
}
