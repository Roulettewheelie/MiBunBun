import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Intro from './components/Intro/Intro';
import PasswordPuzzle from './components/Password/PasswordPuzzle';
import ChristmasTree from './components/Christmas/ChristmasTree';
import NailsMemory from './components/Scrapbook/NailsMemory';
import PhotoMemories from './components/Scrapbook/PhotoMemories';
import LoveStatistics from './components/Discord/LoveStatistics';
import NightlyCalls from './components/Discord/NightlyCalls';
import CodeGeass from './components/Anime/CodeGeass';
import MochaMilk from './components/Bears/MochaMilk';
import LoveCalculator from './components/Calculator/LoveCalculator';
import DominoScene from './components/Domino/Domino';
import LoveLetter from './components/Letter/LoveLetter';
import Finale from './components/Finale/Finale';
import MusicToggle from './components/MusicToggle';
import { FloatingField } from './components/Decor';

const CHAPTERS = [
  'intro',
  'password',
  'christmas',
  'nails',
  'photos',
  'stats',
  'calls',
  'geass',
  'bears',
  'calculator',
  'domino',
  'letter',
  'finale',
];

export default function App() {
  const reduce = useReducedMotion();
  const [chapter, setChapter] = useState(0);
  const [musicOn, setMusicOn] = useState(false);
  const [musicAvailable, setMusicAvailable] = useState(true);
  const [musicReady, setMusicReady] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const audioRef = useRef(null);
  const mainRef = useRef(null);
  const fadeRafRef = useRef(0);
  const pauseTimerRef = useRef(0);
  const playSeqRef = useRef(0);
  const musicOnRef = useRef(false);
  const busyRef = useRef(false);

  const chapterName = CHAPTERS[chapter];
  musicOnRef.current = musicOn;

  const goNext = useCallback(() => {
    // Ignore extra taps while the chapter is still exiting, so a double-tap
    // can never skip a memory.
    if (busyRef.current) return;
    busyRef.current = true;
    setTransitioning(true);
    window.setTimeout(() => {
      setChapter((c) => Math.min(c + 1, CHAPTERS.length - 1));
      setTransitioning(false);
      // Safety net in case the exit animation callback never fires.
      window.setTimeout(() => { busyRef.current = false; }, 900);
    }, reduce ? 0 : 250);
  }, [reduce]);

  // Always land at the top of the new chapter (instantly, even though the
  // page uses smooth scrolling for in-page anchors).
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  }, [chapterName]);

  const replay = useCallback(() => {
    setUnlocked(false);
    busyRef.current = false;
    setChapter(0);
    if (pauseTimerRef.current) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = 0;
    }
    // Keep music preference, but restart from the beginning.
    const audio = audioRef.current;
    if (!audio) return;
    try { audio.currentTime = 0; } catch { /* ignore */ }
    if (musicOnRef.current && musicAvailable) {
      const p = audio.play();
      if (p && typeof p.then === 'function') p.catch(() => {});
    } else {
      audio.pause();
    }
  }, [musicAvailable]);

  // Audio setup
  useEffect(() => {
    const audio = new Audio('/assets/audio/christmas.mp3');
    audio.loop = true;
    audio.volume = 0;
    audio.preload = 'auto';
    audioRef.current = audio;

    const onCanPlay = () => { setMusicAvailable(true); setMusicReady(true); };
    const onError = () => { setMusicAvailable(false); setMusicReady(false); };
    audio.addEventListener('canplaythrough', onCanPlay, { once: true });
    audio.addEventListener('error', onError);

    return () => {
      if (fadeRafRef.current) cancelAnimationFrame(fadeRafRef.current);
      if (pauseTimerRef.current) window.clearTimeout(pauseTimerRef.current);
      fadeRafRef.current = 0;
      pauseTimerRef.current = 0;
      playSeqRef.current += 1;
      audio.pause();
      audio.src = '';
      audio.removeEventListener('canplaythrough', onCanPlay);
      audio.removeEventListener('error', onError);
    };
  }, []);

  // Fade volume helper (cancels any fade that is already running so rapid
  // toggles can't fight over the volume).
  const fadeTo = useCallback((target, ms = 1200) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeRafRef.current) cancelAnimationFrame(fadeRafRef.current);
    const start = audio.volume;
    const clamp = (v) => Math.max(0, Math.min(1, v));
    if (ms <= 0) {
      audio.volume = clamp(target);
      fadeRafRef.current = 0;
      return;
    }
    const startTime = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - startTime) / ms);
      audio.volume = clamp(start + (target - start) * t);
      if (t < 1) {
        fadeRafRef.current = requestAnimationFrame(step);
      } else {
        fadeRafRef.current = 0;
      }
    };
    fadeRafRef.current = requestAnimationFrame(step);
  }, []);

  // Handle play/pause when musicOn changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !musicAvailable) return undefined;
    const seq = playSeqRef.current + 1;
    playSeqRef.current = seq;
    if (pauseTimerRef.current) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = 0;
    }
    if (musicOn) {
      let playPromise;
      try {
        playPromise = audio.play();
      } catch {
        setMusicOn(false);
        return undefined;
      }
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(() => {
          if (seq !== playSeqRef.current) return;
          fadeTo(0.55, 1400);
        }).catch(() => {
          // autoplay blocked or missing; only react if this is still the latest request
          if (seq !== playSeqRef.current) return;
          setMusicOn(false);
        });
      } else {
        fadeTo(0.55, 1400);
      }
    } else {
      fadeTo(0, 300);
      pauseTimerRef.current = window.setTimeout(() => {
        pauseTimerRef.current = 0;
        if (seq === playSeqRef.current && !musicOnRef.current && audioRef.current) {
          audioRef.current.pause();
        }
      }, 330);
    }
    return undefined;
  }, [musicOn, musicAvailable, fadeTo]);

  const handleUnlock = useCallback(() => {
    setUnlocked(true);
    // Start music on unlock (user gesture happened).
    if (musicAvailable) {
      setMusicOn(true);
    }
    goNext();
  }, [goNext, musicAvailable]);

  const toggleMusic = useCallback(() => {
    if (!musicAvailable) return;
    setMusicOn((v) => !v);
  }, [musicAvailable]);

  const pageVariants = useMemo(() => ({
    initial: { opacity: 0, y: reduce ? 0 : 10 },
    animate: { opacity: 1, y: 0, transition: { duration: reduce ? 0.01 : 0.55, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, y: reduce ? 0 : -8, transition: { duration: reduce ? 0.01 : 0.28, ease: 'easeIn' } },
  }), [reduce]);

  const showMusicControl = chapter >= 2; // after unlock/christmas

  return (
        <div className="app" ref={mainRef}>
      <div className="ambient-orb a" aria-hidden="true" />
      <div className="ambient-orb b" aria-hidden="true" />
      <div className="ambient-orb c" aria-hidden="true" />
      <FloatingField count={chapter === 11 || chapter === 12 ? 10 : 16} seed={chapter + 3} opacity={chapter === 2 ? 0.45 : 0.28} />

      {showMusicControl && (
        <MusicToggle
          playing={musicOn}
          available={musicAvailable}
          onToggle={toggleMusic}
        />
      )}

      <AnimatePresence
        mode="wait"
        onExitComplete={() => {
          // The old chapter is fully gone and the next one has mounted.
          busyRef.current = false;
        }}
      >
        <motion.main
          key={chapterName}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{ position: 'relative', zIndex: 2 }}
        >
          {chapterName === 'intro' && <Intro onNext={goNext} />}
          {chapterName === 'password' && <PasswordPuzzle onUnlock={handleUnlock} />}
          {chapterName === 'christmas' && <ChristmasTree onNext={goNext} />}
          {chapterName === 'nails' && <NailsMemory onNext={goNext} />}
          {chapterName === 'photos' && <PhotoMemories onNext={goNext} />}
          {chapterName === 'stats' && <LoveStatistics onNext={goNext} />}
          {chapterName === 'calls' && <NightlyCalls onNext={goNext} />}
          {chapterName === 'geass' && <CodeGeass onNext={goNext} />}
          {chapterName === 'bears' && <MochaMilk onNext={goNext} />}
          {chapterName === 'calculator' && <LoveCalculator onNext={goNext} />}
          {chapterName === 'domino' && <DominoScene onNext={goNext} />}
          {chapterName === 'letter' && <LoveLetter onNext={goNext} />}
          {chapterName === 'finale' && <Finale onReplay={replay} />}
        </motion.main>
      </AnimatePresence>
    </div>
  );
}

