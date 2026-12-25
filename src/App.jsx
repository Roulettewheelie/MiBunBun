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

  const chapterName = CHAPTERS[chapter];

  const goNext = useCallback(() => {
    setTransitioning(true);
    window.setTimeout(() => {
      setChapter((c) => Math.min(c + 1, CHAPTERS.length - 1));
      setTransitioning(false);
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }, reduce ? 0 : 250);
  }, [reduce]);

  const goTo = useCallback((name) => {
    const idx = CHAPTERS.indexOf(name);
    if (idx >= 0) {
      setChapter(idx);
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  }, [reduce]);

  const replay = useCallback(() => {
    setUnlocked(false);
    setChapter(0);
    // Keep music preference, but restart from the beginning.
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      if (musicOn && musicAvailable) {
        const p = audio.play();
        if (p && typeof p.then === 'function') {
          p.then(() => { audio.volume = 0.55; }).catch(() => {});
        }
      } else {
        audio.pause();
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [musicOn, musicAvailable]);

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
      audio.pause();
      audio.src = '';
      audio.removeEventListener('canplaythrough', onCanPlay);
      audio.removeEventListener('error', onError);
    };
  }, []);

  // Fade volume helper
  const fadeTo = useCallback((target, ms = 1200) => {
    const audio = audioRef.current;
    if (!audio) return;
    const start = audio.volume;
    const startTime = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - startTime) / ms);
      audio.volume = start + (target - start) * t;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, []);

  // Handle play/pause when musicOn changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !musicAvailable) return;
    if (musicOn) {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(() => fadeTo(0.55, 1400)).catch(() => {
          // autoplay blocked or missing; keep toggle state but don't crash
          setMusicOn(false);
        });
      }
    } else {
      fadeTo(0, 400);
      window.setTimeout(() => { if (audioRef.current && !musicOn) audioRef.current.pause(); }, 450);
    }
  }, [musicOn, musicAvailable, fadeTo]);

  const handleUnlock = useCallback(() => {
    setUnlocked(true);
    // Start music on unlock (user gesture happened). Respect "muted" preference by only turning on if not explicitly off before? 
    // We default to off; unlock is a good moment to start.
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

      <AnimatePresence mode="wait">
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
          {chapterName === 'christmas' && <ChristmasTree onNext={goNext} musicOn={musicOn} />}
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

