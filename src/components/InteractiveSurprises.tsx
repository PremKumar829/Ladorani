import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Flame, Gift, Heart, Mail, MailOpen, Sparkles } from 'lucide-react';
import { LOVE_REASONS, OPEN_WHEN_NOTES } from '../data/defaults';

interface InteractiveSurprisesProps {
  onTriggerCelebration: () => void;
}

export function InteractiveSurprises({
  onTriggerCelebration,
}: InteractiveSurprisesProps) {
  // 1. Interactive Cake Candle State
  const [candleBlown, setCandleBlown] = useState(false);

  // 2. Flip Cards State
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  // 3. Open When Envelopes State
  const [openEnvelopeId, setOpenEnvelopeId] = useState<string | null>(
    OPEN_WHEN_NOTES[0].id
  );

  // 4. Scratch Card Canvas State
  const scratchCanvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const [scratchRevealed, setScratchRevealed] = useState(false);
  const scratchedPixelsRef = useRef(0);

  useEffect(() => {
    const canvas = scratchCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 360;
    const h = 170;
    canvas.width = w;
    canvas.height = h;

    // Paint champagne-gold metallic scratch coat
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#D9B372');
    grad.addColorStop(0.5, '#C4934E');
    grad.addColorStop(1, '#B5813C');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle shimmer pattern
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    for (let i = 0; i < 40; i++) {
      ctx.beginPath();
      ctx.arc((i * 37) % w, (i * 53) % h, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#3B2210';
    ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Scratch Here, Lado Rani', w / 2, h / 2 - 4);
    ctx.font = '400 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Slide your finger to reveal your gift', w / 2, h / 2 + 18);
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = scratchCanvasRef.current;
    if (!canvas || scratchRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    scratchedPixelsRef.current += 1;
    if (scratchedPixelsRef.current >= 28 && !scratchRevealed) {
      setScratchRevealed(true);
      onTriggerCelebration();
    }
  };

  const handleBlowCandle = () => {
    setCandleBlown((prev) => {
      if (!prev) {
        onTriggerCelebration();
      }
      return true;
    });
  };

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="surprises"
      className="border-t border-[#E6DACB] bg-[#FAF6F0] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-16 sm:space-y-20">
        {/* Row 1: Interactive Cake Candle Blow + Gold Scratch Gift Card */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Interactive Birthday Cake */}
          <div className="lg:col-span-6 flex flex-col items-center justify-between rounded-2xl border border-[#E2D5C4] bg-[#FFFDF9] p-7 sm:p-9 text-center shadow-[0_14px_35px_-18px_rgba(42,18,24,0.1)]">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D74]">
                Make a Birthday Wish
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#2A1218]">
                {candleBlown
                  ? 'Wish Sealed for Sargam'
                  : 'Blow Out Your Candle'}
              </h2>
            </div>

            {/* Minimal Editorial SVG Birthday Cake */}
            <div className="my-6 flex flex-col items-center">
              <div className="relative flex flex-col items-center">
                {/* Flame or Smoke */}
                <div className="h-9 flex items-end justify-center">
                  {!candleBlown ? (
                    <div className="animate-candle h-8 w-5 rounded-full bg-gradient-to-t from-[#F59E0B] via-[#FDE047] to-[#FFFBEB] shadow-[0_0_20px_rgba(245,158,11,0.75)]" />
                  ) : (
                    <motion.div
                      initial={{ opacity: 0.8, y: 0 }}
                      animate={{ opacity: 0, y: -22 }}
                      transition={{ duration: 1.4 }}
                      className="text-xs italic text-[#8A6D74]"
                    >
                      Wish floating up...
                    </motion.div>
                  )}
                </div>

                {/* Candle */}
                <div className="h-11 w-2.5 rounded-t-sm bg-gradient-to-b from-[#FCE7F3] to-[#C81E4A]" />

                {/* Top Cake Tier */}
                <div className="h-10 w-36 rounded-t-xl border-b-4 border-[#FDE2E7] bg-[#C81E4A] shadow-inner" />
                {/* Bottom Cake Tier */}
                <div className="h-12 w-48 rounded-t-xl rounded-b-lg border-b-4 border-[#E6DACB] bg-[#5C1729]" />
                {/* Cake Stand Plate */}
                <div className="h-2.5 w-56 rounded-full bg-[#DFD1BE]" />
              </div>
            </div>

            <div className="w-full max-w-xs">
              <p className="mb-4 text-xs leading-relaxed text-[#6E565C]">
                {candleBlown
                  ? 'Jo bhi maanga hai, woh sab tumhe zaroor milega, meri Lado Rani.'
                  : 'Aankhein band karke apni pyaari si wish maango aur tap karo.'}
              </p>

              <button
                type="button"
                onClick={() => {
                  if (candleBlown) {
                    setCandleBlown(false);
                  } else {
                    handleBlowCandle();
                  }
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C81E4A] px-5 py-3 text-sm font-medium text-white hover:bg-[#A6173C] active:scale-[0.98] transition-all min-h-[44px] cursor-pointer"
              >
                <Flame className="w-4 h-4" />
                <span>
                  {candleBlown ? 'Relight Candle' : 'Blow Candle & Wish'}
                </span>
              </button>
            </div>
          </div>

          {/* Scratch-to-Reveal Secret Gift Card */}
          <div className="lg:col-span-6 flex flex-col items-center justify-between rounded-2xl border border-[#E2D5C4] bg-[#FFFDF9] p-7 sm:p-9 text-center shadow-[0_14px_35px_-18px_rgba(42,18,24,0.1)]">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D74]">
                Secret Birthday Card
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#2A1218]">
                Scratch to Reveal Gift
              </h2>
              <p className="mt-2 text-xs text-[#6E565C]">
                Apni finger se golden card ko scratch karo, Lado Rani.
              </p>
            </div>

            {/* Interactive Scratch Pad */}
            <div className="relative my-6 w-full max-w-[360px] overflow-hidden rounded-xl border border-[#DFD1BE] bg-[#FAF6F0]">
              <div className="flex h-[170px] flex-col items-center justify-center p-5 text-center">
                <Gift className="w-7 h-7 text-[#C81E4A] mb-2" />
                <p className="font-editorial text-2xl font-semibold text-[#2A1218]">
                  A Special Surprise Date
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#6E565C]">
                  Tumhara favorite dinner, gifts, aur poora din sirf hum dono ke
                  naam!
                </p>
              </div>

              {!scratchRevealed && (
                <canvas
                  ref={scratchCanvasRef}
                  onPointerDown={(e) => {
                    isDrawingRef.current = true;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    scratchAt(e.clientX, e.clientY);
                  }}
                  onPointerMove={(e) => {
                    if (isDrawingRef.current) {
                      scratchAt(e.clientX, e.clientY);
                    }
                  }}
                  onPointerUp={() => {
                    isDrawingRef.current = false;
                  }}
                  onPointerCancel={() => {
                    isDrawingRef.current = false;
                  }}
                  className="touch-none absolute inset-0 h-full w-full cursor-pointer"
                />
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setScratchRevealed(true);
                onTriggerCelebration();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C81E4A] hover:underline min-h-[40px] cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {scratchRevealed
                  ? 'Gift Unlocked!'
                  : 'Or Tap to Reveal Immediately'}
              </span>
            </button>
          </div>
        </div>

        {/* Row 2: 5 Reasons I Love You Flip Cards */}
        <div>
          <div className="text-center max-w-xl mx-auto">
            <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D74]">
              Tap Any Card to Flip
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#2A1218] sm:text-4xl">
              5 Reasons I Adore You, Sargam
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {LOVE_REASONS.map((reason) => {
              const isFlipped = Boolean(flippedIds[reason.id]);
              return (
                <button
                  key={reason.id}
                  type="button"
                  onClick={() => toggleFlip(reason.id)}
                  aria-pressed={isFlipped}
                  className="perspective-1000 h-52 w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C81E4A]"
                >
                  <div
                    className={`transform-style-3d relative h-full w-full transition-transform duration-500 ${
                      isFlipped ? 'rotate-y-180' : ''
                    }`}
                  >
                    {/* Front Face */}
                    <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#E2D5C4] bg-[#FFFDF9] p-5 shadow-sm">
                      <span className="font-mono text-xs text-[#C81E4A]">
                        {reason.number}
                      </span>
                      <div>
                        <h3 className="font-editorial text-2xl font-semibold text-[#2A1218]">
                          {reason.frontTitle}
                        </h3>
                        <p className="mt-2 text-xs text-[#8A6D74]">
                          Tap to read why
                        </p>
                      </div>
                    </div>

                    {/* Back Face */}
                    <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#C81E4A]/30 bg-[#C81E4A] p-5 text-white shadow-sm">
                      <Heart className="w-4 h-4 fill-current text-white/85" />
                      <p className="text-sm leading-relaxed text-white">
                        {reason.backMessage}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 3: "Open When..." Mini Envelopes */}
        <div className="rounded-2xl border border-[#E2D5C4] bg-[#FFFDF9] p-6 sm:p-10">
          <div className="text-center max-w-lg mx-auto">
            <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D74]">
              Little Notes Anytime
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#2A1218]">
              Open When Envelopes
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {OPEN_WHEN_NOTES.map((note) => {
              const isOpen = openEnvelopeId === note.id;
              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() =>
                    setOpenEnvelopeId(isOpen ? null : note.id)
                  }
                  className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors min-h-[48px] cursor-pointer ${
                    isOpen
                      ? 'border-[#C81E4A] bg-[#C81E4A] text-white'
                      : 'border-[#E6DACB] bg-[#FAF6F0] text-[#2A1218] hover:border-[#C81E4A]'
                  }`}
                >
                  <span className="text-sm font-medium">{note.prompt}</span>
                  {isOpen ? (
                    <MailOpen className="w-4 h-4 shrink-0" />
                  ) : (
                    <Mail className="w-4 h-4 shrink-0 text-[#C81E4A]" />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {openEnvelopeId && (
              <motion.div
                key={openEnvelopeId}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="mt-5 rounded-xl border border-[#EFE6DA] bg-[#FAF6F0] p-5 sm:p-6 text-center"
              >
                <p className="font-editorial text-xl italic leading-relaxed text-[#2A1218] sm:text-2xl">
                  &ldquo;
                  {
                    OPEN_WHEN_NOTES.find((n) => n.id === openEnvelopeId)
                      ?.message
                  }
                  &rdquo;
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
