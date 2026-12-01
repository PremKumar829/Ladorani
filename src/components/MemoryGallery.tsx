import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, Heart, X } from 'lucide-react';
import { MemorySlide } from '../types';
import { ResilientImage } from './ResilientImage';

interface MemoryGalleryProps {
  slides: MemorySlide[];
  onSelectSlide: (index: number) => void;
}

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
}

export function MemoryGallery({ slides, onSelectSlide }: MemoryGalleryProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [hearts, setHearts] = useState<
    Record<string, FloatingHeart[]>
  >({});
  const lastTapRef = useRef<Record<string, number>>({});

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % slides.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + slides.length) % slides.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, slides.length]);

  const triggerCardHeart = (
    slideId: string,
    clientX: number,
    clientY: number,
    target: HTMLElement
  ) => {
    const rect = target.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const id = Date.now() + Math.random();
    setHearts((prev) => ({
      ...prev,
      [slideId]: [...(prev[slideId] || []).slice(-5), { id, x, y }],
    }));
    window.setTimeout(() => {
      setHearts((prev) => ({
        ...prev,
        [slideId]: (prev[slideId] || []).filter((h) => h.id !== id),
      }));
    }, 900);
  };

  const activeSlide = lightboxIdx !== null ? slides[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      className="border-t border-[#E6DACB] bg-[#F4ECE1]/65 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D74]">
            Our Keepsake Album · Double-Tap Any Photo
          </p>
          <h2
            className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#2A1218] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Every Picture Tells Our Story
          </h2>
        </div>

        {/* Floating Archival Polaroid Grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {slides.map((slide, idx) => (
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl border border-[#E2D5C4] bg-white p-2.5 shadow-[0_12px_30px_-15px_rgba(42,18,24,0.14)]"
            >
              <div
                onPointerUp={(e) => {
                  const now = performance.now();
                  const prev = lastTapRef.current[slide.id] || 0;
                  if (now - prev < 320) {
                    triggerCardHeart(
                      slide.id,
                      e.clientX,
                      e.clientY,
                      e.currentTarget
                    );
                    lastTapRef.current[slide.id] = 0;
                  } else {
                    lastTapRef.current[slide.id] = now;
                  }
                }}
                onDoubleClick={(e) =>
                  triggerCardHeart(
                    slide.id,
                    e.clientX,
                    e.clientY,
                    e.currentTarget
                  )
                }
                className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#1C0E12] select-none cursor-pointer"
              >
                <ResilientImage
                  src={slide.imageUrl}
                  alt={slide.title}
                  fallbackTitle={slide.title}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectSlide(idx);
                    setLightboxIdx(idx);
                  }}
                  aria-label={`Open ${slide.title} fullscreen`}
                  className="absolute right-2.5 top-2.5 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-black/50 text-white backdrop-blur-sm hover:bg-[#C81E4A] transition-colors cursor-pointer"
                >
                  <Expand className="w-3.5 h-3.5" />
                </button>

                <AnimatePresence>
                  {(hearts[slide.id] || []).map((h) => (
                    <motion.div
                      key={h.id}
                      initial={{ opacity: 0, scale: 0.3, y: 0 }}
                      animate={{
                        opacity: [0, 1, 1, 0],
                        scale: [0.4, 1.3, 1.1, 0.9],
                        y: -48,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.85 }}
                      style={{ left: h.x - 16, top: h.y - 16 }}
                      className="pointer-events-none absolute z-20 text-[#F43F5E]"
                    >
                      <Heart className="h-8 w-8 fill-current drop-shadow" />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSelectSlide(idx);
                  setLightboxIdx(idx);
                }}
                className="mt-2.5 w-full truncate px-1 text-left font-editorial text-lg font-medium text-[#2A1218] hover:text-[#C81E4A] transition-colors cursor-pointer"
              >
                {slide.title}
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeSlide && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeSlide.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#14090C]/95 p-4 sm:p-8 backdrop-blur-md"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs text-[#E5C9B6] tabular-nums">
              {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
              {String(slides.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo viewer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
            <button
              type="button"
              onClick={() =>
                setLightboxIdx(
                  (lightboxIdx - 1 + slides.length) % slides.length
                )
              }
              aria-label="Previous photo"
              className="absolute left-1 sm:left-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-black/60 text-white border border-white/15 hover:bg-[#C81E4A] hover:border-[#C81E4A] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="max-h-[74vh] max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#1C0E12]">
              <ResilientImage
                src={activeSlide.imageUrl}
                alt={activeSlide.title}
                fallbackTitle={activeSlide.title}
                className="max-h-[74vh] w-auto object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxIdx((lightboxIdx + 1) % slides.length)
              }
              aria-label="Next photo"
              className="absolute right-1 sm:right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-black/60 text-white border border-white/15 hover:bg-[#C81E4A] hover:border-[#C81E4A] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="mx-auto max-w-xl text-center">
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#FAF6F0]">
              {activeSlide.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#D7BFC5]">
              {activeSlide.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
