import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MemorySlide, RomanticTrack } from '../types';
import { ResilientImage } from './ResilientImage';

interface AnimatedPhotoStageProps {
  slides: MemorySlide[];
  activeSlideIndex: number;
  onSelectSlide: (index: number) => void;
  isSlideshowRunning: boolean;
  onToggleSlideshow: () => void;
  track: RomanticTrack;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  trackElapsed: number;
  trackDuration: number;
  onSeekTrack: (sec: number) => void;
  volume: number;
  onChangeVolume: (vol: number) => void;
  getFrequencyBars: (count: number) => number[];
}

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
}

function formatTime(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function AnimatedPhotoStage({
  slides,
  activeSlideIndex,
  onSelectSlide,
  isSlideshowRunning,
  onToggleSlideshow,
  track,
  isMusicPlaying,
  onToggleMusic,
  trackElapsed,
  trackDuration,
  onSeekTrack,
  volume,
  onChangeVolume,
  getFrequencyBars,
}: AnimatedPhotoStageProps) {
  const [bars, setBars] = useState<number[]>(() => new Array(10).fill(0.18));
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const lastTapRef = useRef<number>(0);
  const stageBoxRef = useRef<HTMLDivElement>(null);

  const safeIdx = slides.length > 0 ? activeSlideIndex % slides.length : 0;
  const activeSlide = slides[safeIdx];
  const nextSlide1 = slides[(safeIdx + 1) % slides.length];
  const nextSlide2 = slides[(safeIdx + 2) % slides.length];

  useEffect(() => {
    if (!isMusicPlaying) {
      setBars(new Array(10).fill(0.16));
      return;
    }
    let rafId = 0;
    let lastTs = 0;
    const loop = (ts: number) => {
      if (ts - lastTs >= 55) {
        setBars(getFrequencyBars(10));
        lastTs = ts;
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [isMusicPlaying, getFrequencyBars]);

  const spawnHeartAt = (clientX: number, clientY: number) => {
    const rect = stageBoxRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const id = Date.now() + Math.random();
    setHearts((prev) => [...prev.slice(-8), { id, x, y }]);
    window.setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    }, 950);
  };

  const handlePhotoTap = (clientX: number, clientY: number) => {
    const now = performance.now();
    if (now - lastTapRef.current < 320) {
      spawnHeartAt(clientX, clientY);
      lastTapRef.current = 0;
    } else {
      lastTapRef.current = now;
    }
  };

  const handlePrev = () => {
    onSelectSlide((safeIdx - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    onSelectSlide((safeIdx + 1) % slides.length);
  };

  return (
    <div className="flex flex-col items-center">
      {/* Stacked Animated Archival Photo Deck */}
      <div className="relative w-full max-w-[440px] px-2 pt-2 pb-4">
        {nextSlide2 && (
          <div
            aria-hidden="true"
            className="absolute inset-x-6 top-4 bottom-6 rounded-2xl border border-[#E6DACB] bg-[#F5EFE6] opacity-70 transition-transform duration-500"
            style={{ transform: 'rotate(-2.5deg) translateY(6px)' }}
          />
        )}
        {nextSlide1 && (
          <div
            aria-hidden="true"
            className="absolute inset-x-4 top-3 bottom-5 rounded-2xl border border-[#E6DACB] bg-[#FCF9F4] opacity-85 transition-transform duration-500"
            style={{ transform: 'rotate(2deg) translateY(3px)' }}
          />
        )}

        {/* Active Animated Photo Card */}
        <div className="relative z-10 overflow-hidden rounded-2xl border border-[#E2D5C4] bg-white p-3 sm:p-4 shadow-[0_20px_50px_-15px_rgba(42,18,24,0.16)]">
          <div
            ref={stageBoxRef}
            onPointerUp={(e) => handlePhotoTap(e.clientX, e.clientY)}
            onDoubleClick={(e) => spawnHeartAt(e.clientX, e.clientY)}
            title="Double-tap photo for hearts"
            className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#1C0E12] select-none cursor-pointer"
          >
            <AnimatePresence mode="wait">
              {activeSlide && (
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <div
                    className={`h-full w-full ${
                      isSlideshowRunning ? `photo-anim-${safeIdx % 2}` : ''
                    }`}
                  >
                    <ResilientImage
                      src={activeSlide.imageUrl}
                      alt={activeSlide.title}
                      fallbackTitle={activeSlide.title}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Scrim + Synced Shayari Flow */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 pt-12 pb-3.5">
              <AnimatePresence mode="wait">
                {activeSlide && (
                  <motion.p
                    key={`shayari-${activeSlide.id}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.5 }}
                    className="font-editorial text-base italic leading-snug text-[#FAF6F0] sm:text-lg"
                  >
                    {activeSlide.shayari}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Double-Tap Heart Bloom */}
            <AnimatePresence>
              {hearts.map((h) => (
                <motion.div
                  key={h.id}
                  initial={{ opacity: 0, scale: 0.3, y: 0 }}
                  animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1.35, 1.15, 0.9], y: -56 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  style={{ left: h.x - 20, top: h.y - 20 }}
                  className="pointer-events-none absolute z-30 text-[#F43F5E]"
                >
                  <Heart className="h-10 w-10 fill-current drop-shadow-md" />
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Top counter & auto-play toggle */}
            <div className="absolute inset-x-3 top-3 z-20 flex items-center justify-between">
              <span className="rounded-md bg-black/45 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-sm tabular-nums">
                {String(safeIdx + 1).padStart(2, '0')} /{' '}
                {String(slides.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSlideshow();
                }}
                aria-label={
                  isSlideshowRunning
                    ? 'Pause photo animation'
                    : 'Play photo animation'
                }
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-black/45 px-2.5 text-[11px] font-medium text-white backdrop-blur-sm hover:bg-black/65 transition-colors cursor-pointer"
              >
                {isSlideshowRunning ? (
                  <>
                    <Pause className="w-3 h-3" />
                    <span>Auto</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    <span>Paused</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Caption & Photo Navigation */}
          {activeSlide && (
            <div className="mt-4 flex items-end justify-between gap-3 px-1">
              <div className="min-w-0">
                <h3 className="font-editorial text-2xl font-semibold text-[#2A1218] truncate">
                  {activeSlide.title}
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#6E565C]">
                  {activeSlide.caption} <span aria-hidden="true">·</span> Double-tap photo
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6DACB] bg-[#FAF6F0] text-[#2A1218] hover:border-[#C81E4A] hover:text-[#C81E4A] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6DACB] bg-[#FAF6F0] text-[#2A1218] hover:border-[#C81E4A] hover:text-[#C81E4A] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 5 Mini Animated Thumbnails */}
      <div className="mt-2 flex items-center justify-center gap-2.5">
        {slides.map((slide, idx) => {
          const isCurrent = idx === safeIdx;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => onSelectSlide(idx)}
              aria-label={`View photo ${idx + 1}: ${slide.title}`}
              className={`overflow-hidden rounded-lg border transition-all duration-200 cursor-pointer ${
                isCurrent
                  ? 'h-12 w-12 border-[#C81E4A] scale-105 shadow-sm'
                  : 'h-10 w-10 border-[#E2D5C4] opacity-65 hover:opacity-100'
              }`}
            >
              <ResilientImage
                src={slide.imageUrl}
                alt={slide.title}
                className="h-full w-full object-cover object-top"
              />
            </button>
          );
        })}
      </div>

      {/* Minimal Single-Song Player Bar */}
      <div className="mt-5 w-full max-w-[440px] rounded-xl border border-[#E6DACB] bg-[#FFFDF9] p-3.5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={isMusicPlaying ? 'Pause song' : 'Play song'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#C81E4A] text-white hover:bg-[#A6173C] transition-colors cursor-pointer"
          >
            {isMusicPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-xs font-semibold text-[#2A1218]">
                {track.title}
              </p>
              <span className="font-mono text-[11px] text-[#6E565C] tabular-nums shrink-0">
                {formatTime(trackElapsed)} / {formatTime(trackDuration)}
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={Math.max(1, trackDuration)}
              value={Math.min(trackElapsed, trackDuration)}
              onChange={(e) => onSeekTrack(Number(e.target.value))}
              aria-label="Seek song"
              className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#EAE0D3] accent-[#C81E4A]"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div aria-hidden="true" className="hidden sm:flex h-5 items-end gap-0.5">
              {bars.map((val, i) => (
                <span
                  key={i}
                  className="w-0.5 rounded-full bg-[#C81E4A]"
                  style={{
                    height: '18px',
                    transform: `scaleY(${Math.max(0.2, val)})`,
                    transformOrigin: 'bottom',
                    opacity: isMusicPlaying ? 0.9 : 0.3,
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => onChangeVolume(volume > 0 ? 0 : 0.85)}
              aria-label={volume === 0 ? 'Unmute song' : 'Mute song'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#6E565C] hover:text-[#2A1218] transition-colors cursor-pointer"
            >
              {volume === 0 ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
