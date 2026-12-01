import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { AnimatedPhotoStage } from './components/AnimatedPhotoStage';
import { BirthdayLetter } from './components/BirthdayLetter';
import { ForeverEnding } from './components/ForeverEnding';
import { HoldToUnlock } from './components/HoldToUnlock';
import { InteractiveSurprises } from './components/InteractiveSurprises';
import { MemoryGallery } from './components/MemoryGallery';
import { Navbar } from './components/Navbar';
import { PartyPopperCanvas } from './components/PartyPopperCanvas';
import {
  DEFAULT_LETTER,
  DEFAULT_SLIDES,
  SPECIAL_TRACK,
} from './data/defaults';
import { RomanticMusicEngine } from './utils/musicEngine';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [celebrationTrigger, setCelebrationTrigger] = useState(0);

  const [slides] = useState(DEFAULT_SLIDES);
  const [letter] = useState(DEFAULT_LETTER);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isSlideshowRunning, setIsSlideshowRunning] = useState(false);

  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [trackElapsed, setTrackElapsed] = useState(0);
  const [trackDuration, setTrackDuration] = useState(SPECIAL_TRACK.durationSec);
  const [volume, setVolume] = useState(0.85);

  const engineRef = useRef<RomanticMusicEngine | null>(null);

  useEffect(() => {
    const engine = new RomanticMusicEngine();
    engineRef.current = engine;
    engine.setOnProgress((elapsed, duration) => {
      setTrackElapsed(elapsed);
      setTrackDuration(duration);
    });
    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  // Preload all 5 Catbox photos immediately so transitions are instant
  useEffect(() => {
    slides.forEach((slide) => {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = slide.imageUrl;
    });
  }, [slides]);

  // Smooth auto-advancing animated photo reel once unlocked
  useEffect(() => {
    if (!isUnlocked || !isSlideshowRunning || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isUnlocked, isSlideshowRunning, slides.length]);

  const handleUnlockSurprise = useCallback(() => {
    setIsUnlocked(true);
    setIsSlideshowRunning(true);
    setCelebrationTrigger((c) => c + 1);
    setIsMusicPlaying(true);
    void engineRef.current?.play(SPECIAL_TRACK, true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleTriggerCelebration = useCallback(() => {
    setCelebrationTrigger((c) => c + 1);
  }, []);

  const handleToggleMusic = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (isMusicPlaying) {
      engine.pause();
      setIsMusicPlaying(false);
    } else {
      setIsMusicPlaying(true);
      void engine.play(SPECIAL_TRACK, false);
    }
  }, [isMusicPlaying]);

  const handleSeekTrack = useCallback((sec: number) => {
    engineRef.current?.seek(sec);
    setTrackElapsed(sec);
  }, []);

  const handleChangeVolume = useCallback((vol: number) => {
    setVolume(vol);
    engineRef.current?.setVolume(vol);
  }, []);

  const getFrequencyBars = useCallback((count: number) => {
    return engineRef.current
      ? engineRef.current.getFrequencyBars(count)
      : new Array(count).fill(0.15);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2A1218]">
      <PartyPopperCanvas trigger={celebrationTrigger} />

      {!isUnlocked && <HoldToUnlock onUnlock={handleUnlockSurprise} />}

      <div
        className={`transition-opacity duration-700 ${
          isUnlocked
            ? 'opacity-100'
            : 'opacity-0 pointer-events-none h-screen overflow-hidden'
        }`}
      >
        <Navbar isPlaying={isMusicPlaying} onToggleMusic={handleToggleMusic} />

        <main id="top">
          {/* Opening Celebration Spread: Animated Photo Stack + Wax-Seal Letter */}
          <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-16">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-center max-w-2xl mx-auto mb-10 lg:mb-14"
            >
              <p className="text-xs tracking-[0.22em] uppercase text-[#8A6D74]">
                Happy Birthday · Lado Rani
              </p>
              <h1
                className="mt-2 font-editorial text-4xl font-semibold tracking-tight text-[#2A1218] sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                For My Dearest{' '}
                <span className="italic font-medium text-[#C81E4A]">Sargam</span>
              </h1>
            </motion.div>

            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <AnimatedPhotoStage
                  slides={slides}
                  activeSlideIndex={activeSlideIndex}
                  onSelectSlide={setActiveSlideIndex}
                  isSlideshowRunning={isSlideshowRunning}
                  onToggleSlideshow={() => setIsSlideshowRunning((p) => !p)}
                  track={SPECIAL_TRACK}
                  isMusicPlaying={isMusicPlaying}
                  onToggleMusic={handleToggleMusic}
                  trackElapsed={trackElapsed}
                  trackDuration={trackDuration}
                  onSeekTrack={handleSeekTrack}
                  volume={volume}
                  onChangeVolume={handleChangeVolume}
                  getFrequencyBars={getFrequencyBars}
                />
              </div>

              <div className="lg:col-span-7">
                <BirthdayLetter
                  letter={letter}
                  onTriggerCelebration={handleTriggerCelebration}
                />
              </div>
            </div>
          </section>

          <InteractiveSurprises
            onTriggerCelebration={handleTriggerCelebration}
          />

          <MemoryGallery
            slides={slides}
            onSelectSlide={setActiveSlideIndex}
          />

          <ForeverEnding onTriggerCelebration={handleTriggerCelebration} />
        </main>

        <footer className="border-t border-[#E6DACB] bg-[#FAF6F0] py-7">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 text-xs text-[#8A6D74] sm:px-8">
            <p>Made with love for Sargam (Lado Rani)</p>
            <a href="#top" className="hover:text-[#2A1218] transition-colors">
              Back to Top
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
