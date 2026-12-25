import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';
import { WRONG_ANSWER_LINES } from '../../data/memories';
import { validateAnniversaryDate } from './dateValidator';

export default function PasswordPuzzle({ onUnlock }) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState('');
  const [status, setStatus] = useState('idle'); // idle | wrong | correct | unlocking
  const [wrongIndex, setWrongIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [shake, setShake] = useState(0);
  const [bunnyState, setBunnyState] = useState('curious');
  const inputRef = useRef(null);
  const timers = useRef([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const schedule = (fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timers.current.push(id);
    return id;
  };

  useEffect(() => {
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, []);

  useEffect(() => {
    // gentle entrance focus delay for mobile (avoid jumpy autofocus)
    const id = window.setTimeout(() => {
      // don't autofocus on very small/touch-first contexts aggressively; only if user already interacted is ideal,
      // but this is a single primary input screen on "desktop"; on mobile we skip to avoid keyboard jump.
      const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      if (!coarse && inputRef.current) inputRef.current.focus({ preventScroll: true });
    }, 700);
    return () => window.clearTimeout(id);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    if (status === 'correct' || status === 'unlocking') return;

    // Drop any bunny animations still queued from an earlier attempt, so they
    // can't override the state of this new attempt (e.g. a late "curious"
    // frame interrupting the happy/success sequence).
    clearTimers();

    const result = validateAnniversaryDate(value);
    if (result.ok) {
      setStatus('correct');
      setMessage('');
      setBunnyState('surprised');
      schedule(() => setBunnyState('happy'), reduce ? 0 : 500);
      schedule(() => {
        setStatus('unlocking');
        setBunnyState('pulling');
      }, reduce ? 0 : 1200);
      schedule(() => {
        setBunnyState('celebrating');
      }, reduce ? 0 : 1900);
      schedule(() => {
        onUnlock();
      }, reduce ? 0 : 2900);
    } else {
      setStatus('wrong');
      setMessage(WRONG_ANSWER_LINES[wrongIndex % WRONG_ANSWER_LINES.length]);
      setWrongIndex((i) => i + 1);
      setShake((n) => n + 1);
      setBunnyState('pulling');
      schedule(() => setBunnyState('pullingFail'), reduce ? 0 : 350);
      schedule(() => setBunnyState('falling'), reduce ? 0 : 700);
      schedule(() => setBunnyState('curious'), reduce ? 0 : 1700);
    }
  };

  return (
    <section className="screen" aria-label="The carrot puzzle" style={{ justifyContent: 'flex-start', paddingTop: 'calc(36px + env(safe-area-inset-top, 0px))' }}>
      <div style={{ width: '100%', maxWidth: 440, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <p className="chapter-title" style={{ marginBottom: 18 }}>a tiny puzzle</p>

        <div style={{ position: 'relative', width: '100%', height: 170, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', marginBottom: 8 }}>
          <div aria-hidden="true" style={{ position: 'absolute', bottom: 24, left: '8%', right: '8%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(244,184,210,0.55) 20%, rgba(244,184,210,0.55) 80%, transparent)' }} />

          {/* carrot */}
          <motion.div
            aria-hidden="true"
            style={{ position: 'absolute', right: '16%', bottom: 26, transformOrigin: 'bottom center' }}
            animate={
              status === 'unlocking' || status === 'correct'
                ? { y: status === 'unlocking' ? -60 : 0, rotate: status === 'unlocking' ? -12 : 0, opacity: 1 }
                : status === 'wrong'
                  ? { x: [0, -2, 2, -2, 0], rotate: [0, -4, 4, -2, 0] }
                  : { y: [0, -2, 0] }
            }
            transition={{ duration: status === 'wrong' ? 0.35 : 0.8, repeat: status === 'idle' && !reduce ? Infinity : 0, repeatDelay: 2.2 }}
          >
            <div style={{ fontFamily: '"DM Mono", monospace', color: '#9EBA8A', fontSize: 12, lineHeight: 1.05, whiteSpace: 'pre', textAlign: 'center' }}>
              {` \\|/ \n /|\\ `}
            </div>
            <div style={{ width: 14, height: 28, background: 'linear-gradient(180deg, #F2BEA8, #E79F86)', borderRadius: '5px 5px 10px 10px', margin: '0 auto', border: '1px solid rgba(244,184,210,0.25)', position: 'relative' }}>
              <span style={{ position: 'absolute', top: 6, left: 3, width: 8, height: 1, background: 'rgba(0,0,0,0.28)', transform: 'rotate(-20deg)' }} />
              <span style={{ position: 'absolute', top: 12, right: 2, width: 7, height: 1, background: 'rgba(0,0,0,0.28)', transform: 'rotate(-20deg)' }} />
            </div>
            <div style={{ width: 28, height: 8, background: '#5A3346', borderRadius: '50%', margin: '-2px auto 0', border: '1px solid rgba(244,184,210,0.22)' }} />
          </motion.div>

          {/* bunny */}
          <motion.div
            style={{ marginBottom: 22, marginRight: 40, position: 'relative' }}
            animate={status === 'wrong' ? { x: [0, -6, 8, -12, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            {status === 'correct' && (
              <motion.span
                initial={{ opacity: 0, y: 0, scale: 0.6 }}
                animate={{ opacity: [0, 1, 0], y: -28, scale: 1 }}
                transition={{ duration: 1.2 }}
                style={{ position: 'absolute', top: -10, right: -6, color: '#F2AFCB', fontSize: 18 }}
                aria-hidden="true"
              >
                ♡
              </motion.span>
            )}
            <Bunny state={bunnyState} size="lg" />
          </motion.div>
        </div>

        <AnimatePresence>
          {message && status === 'wrong' && (
            <motion.div
              key={message + shake}
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              className="hand"
              style={{
                marginBottom: 14,
                padding: '8px 16px',
                background: 'rgba(42, 26, 36, 0.96)',
                border: '1px solid rgba(244,184,210,0.28)',
                borderRadius: 14,
                color: '#F0D2E0',
                fontSize: 22,
                textAlign: 'center',
              }}
              role="status"
              aria-live="polite"
            >
              {message}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="paper-card"
          style={{ width: '100%', padding: '26px 22px 24px', maxWidth: 400 }}
          animate={status === 'wrong' ? { x: [0, -5, 5, -4, 4, 0] } : status === 'unlocking' ? { scale: [1, 1.01, 0.98], opacity: [1, 1, 0] } : {}}
          transition={{ duration: status === 'wrong' ? 0.4 : 0.8 }}
        >
          <div style={{ textAlign: 'center', marginBottom: 18 }}>
            <p className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: '#E6C2D5', marginBottom: 10 }}>♡ A LITTLE QUESTION ♡</p>
            <h1 className="serif" style={{ fontSize: 'clamp(26px, 6.5vw, 34px)', lineHeight: 1.2, color: '#FFF1F6', fontWeight: 500, textWrap: 'balance' }}>
              When did we first meet?
            </h1>
          </div>

          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <label htmlFor="anniversary-date" className="sr-only">Our special day</label>
            <input
              ref={inputRef}
              id="anniversary-date"
              name="anniversary-date"
              type="text"
              inputMode="text"
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder="our special day..."
              value={value}
              onChange={(e) => setValue(e.target.value)}
              disabled={status === 'correct' || status === 'unlocking'}
              aria-describedby="date-hint"
              style={{
                width: '100%',
                minHeight: 50,
                padding: '12px 16px',
                fontSize: 16,
                fontFamily: '"DM Mono", monospace',
                color: '#F8EEF2',
                background: 'rgba(18, 10, 15, 0.72)',
                border: '1px solid rgba(244,184,210,0.28)',
                borderRadius: 12,
                outline: 'none',
                boxShadow: 'inset 0 1px 4px rgba(244,184,210,0.08)',
              }}
            />
            <p id="date-hint" className="mono" style={{ fontSize: 10, color: '#D8B3C6', textAlign: 'center', letterSpacing: '0.04em', marginTop: -4 }}>
              the day our story began
            </p>

            <button
              type="submit"
              className="btn-pink"
              disabled={status === 'correct' || status === 'unlocking'}
              style={{ width: '100%', marginTop: 4 }}
            >
              {status === 'correct' || status === 'unlocking' ? (
                <><span aria-hidden="true">♡</span> CORRECT <span aria-hidden="true">♡</span></>
              ) : (
                <><span aria-hidden="true">♡</span> UNLOCK <span aria-hidden="true">♡</span></>
              )}
            </button>
          </form>

          <AnimatePresence>
            {status === 'correct' && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="hand"
                style={{ textAlign: 'center', color: '#F2AFCB', fontSize: 24, marginTop: 16 }}
                role="status"
                aria-live="polite"
              >
                you remembered ♡
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        <p className="mono" style={{ marginTop: 18, fontSize: 10, color: '#CFA9BC', letterSpacing: '0.08em', textAlign: 'center' }}>
          hint: november 2026
        </p>
      </div>
    </section>
  );
}


