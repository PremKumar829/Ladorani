import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MailOpen, PartyPopper } from 'lucide-react';
import { LetterContent } from '../types';

interface BirthdayLetterProps {
  letter: LetterContent;
  onTriggerCelebration: () => void;
}

export function BirthdayLetter({
  letter,
  onTriggerCelebration,
}: BirthdayLetterProps) {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);

  const handleBreakSeal = () => {
    setIsEnvelopeOpen(true);
    onTriggerCelebration();
  };

  return (
    <div id="letter" className="w-full">
      <AnimatePresence mode="wait">
        {!isEnvelopeOpen ? (
          <motion.div
            key="closed-envelope"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-2xl border border-[#DFD1BE] bg-[#F7F0E6] p-8 sm:p-12 text-center shadow-[0_18px_45px_-20px_rgba(42,18,24,0.14)]"
          >
            {/* Subtle envelope flap lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none mx-auto mb-6 h-px w-24 bg-[#DFD1BE]"
            />

            <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D74]">
              Sealed Letter for Sargam
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold italic text-[#2A1218] sm:text-4xl">
              Meri Pyaari Lado Rani
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#6E565C]">
              Your birthday letter is sealed inside. Tap the wax seal below to
              break it open.
            </p>

            {/* Interactive 2 Dec Wax Seal Button */}
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={handleBreakSeal}
                className="group relative flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#C81E4A] text-white shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C81E4A]"
              >
                <span className="font-editorial text-xl font-semibold leading-none">
                  2 Dec
                </span>
                <span className="mt-1 text-[10px] tracking-widest uppercase text-white/85">
                  Tap Seal
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleBreakSeal}
              className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-[#C81E4A] hover:underline cursor-pointer"
            >
              <MailOpen className="w-3.5 h-3.5" />
              <span>Unfold Birthday Letter</span>
            </button>
          </motion.div>
        ) : (
          <motion.article
            key="open-letter"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col justify-between rounded-2xl border border-[#E2D5C4] bg-[#FFFDF9] p-7 sm:p-10 shadow-[0_18px_45px_-20px_rgba(42,18,24,0.12)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#EFE6DA] pb-5">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#8A6D74]">
                  A Letter for Sargam
                </p>
                <h2 className="mt-1.5 font-editorial text-3xl font-semibold italic text-[#2A1218] sm:text-4xl">
                  {letter.salutation}
                </h2>
              </div>

              <div
                aria-label="2 December Stamp"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C81E4A]/30 bg-[#C81E4A] text-center text-[10px] font-semibold leading-tight text-white shadow-sm"
              >
                2<br />
                DEC
              </div>
            </div>

            <div className="mt-6 space-y-5 text-base leading-[1.8] text-[#452830]">
              {letter.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-6 border-t border-[#EFE6DA] pt-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs text-[#8A6D74]">{letter.closing}</p>
                <p className="mt-1 font-editorial text-2xl italic font-semibold text-[#C81E4A]">
                  {letter.signature}
                </p>
              </div>

              <button
                type="button"
                onClick={onTriggerCelebration}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81E4A] px-5 py-3 text-sm font-medium text-white hover:bg-[#A6173C] active:scale-[0.98] transition-all duration-150 min-h-[44px] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E4A]"
              >
                <PartyPopper className="w-4 h-4" />
                <span>Pop Confetti Again</span>
              </button>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}
