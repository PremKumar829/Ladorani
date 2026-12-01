import { useEffect, useRef, useState } from 'react';
import { Fingerprint } from 'lucide-react';

interface HoldToUnlockProps {
  onUnlock: () => void;
}

const HOLD_DURATION_MS = 1400;
const RING_RADIUS = 62;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function HoldToUnlock({ onUnlock }: HoldToUnlockProps) {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const progressRef = useRef(0);
  const unlockedRef = useRef(false);

  const stopAnimation = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const startHold = () => {
    if (unlockedRef.current) return;
    setIsHolding(true);
    stopAnimation();

    const startProgress = progressRef.current;
    const remainingMs = HOLD_DURATION_MS * (1 - startProgress);
    startTimeRef.current = performance.now();

    const step = (now: number) => {
      if (startTimeRef.current === null || unlockedRef.current) return;
      const elapsed = now - startTimeRef.current;
      const next = Math.min(
        1,
        startProgress + (elapsed / Math.max(1, remainingMs)) * (1 - startProgress)
      );
      progressRef.current = next;
      setProgress(next);

      if (next >= 1) {
        unlockedRef.current = true;
        setIsCompleted(true);
        setIsHolding(false);
        stopAnimation();
        window.setTimeout(() => {
          onUnlock();
        }, 220);
        return;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const cancelHold = () => {
    if (unlockedRef.current) return;
    setIsHolding(false);
    stopAnimation();

    const startProgress = progressRef.current;
    if (startProgress <= 0) return;
    const drainStart = performance.now();
    const drainDuration = 320 * startProgress;

    const drain = (now: number) => {
      const elapsed = now - drainStart;
      const next = Math.max(0, startProgress * (1 - elapsed / Math.max(1, drainDuration)));
      progressRef.current = next;
      setProgress(next);
      if (next > 0) {
        rafRef.current = requestAnimationFrame(drain);
      } else {
        stopAnimation();
      }
    };

    rafRef.current = requestAnimationFrame(drain);
  };

  useEffect(() => {
    return () => stopAnimation();
  }, []);

  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);

  return (
    <div className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center bg-[#180B0F] px-6 text-center select-none">
      {/* Soft candlelight glow behind sensor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#C81E4A]/20 blur-3xl transition-transform duration-300"
        style={{
          transform: `scale(${1 + progress * 0.45})`,
        }}
      />

      <div className="relative z-10 flex max-w-sm flex-col items-center">
        <p className="text-xs tracking-[0.2em] uppercase text-[#E5C9B6]">
          For My Lado Rani
        </p>

        <h1
          className="mt-4 font-editorial text-4xl font-medium tracking-tight text-[#FAF6F0] sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          A Birthday Surprise for Sargam
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[#D7BFC5]">
          Touch and hold your finger on the circle below to open your letter,
          animated memories, and song.
        </p>

        {/* Circular Fingerprint Hold Sensor */}
        <div className="relative mt-10 flex items-center justify-center">
          <svg
            width="148"
            height="148"
            viewBox="0 0 148 148"
            className="-rotate-90 pointer-events-none"
            aria-hidden="true"
          >
            <circle
              cx="74"
              cy="74"
              r={RING_RADIUS}
              fill="none"
              stroke="rgba(250,246,240,0.14)"
              strokeWidth="3"
            />
            <circle
              cx="74"
              cy="74"
              r={RING_RADIUS}
              fill="none"
              stroke="#E11D48"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>

          <button
            type="button"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              startHold();
            }}
            onPointerUp={cancelHold}
            onPointerCancel={cancelHold}
            onContextMenu={(e) => e.preventDefault()}
            onKeyDown={(e) => {
              if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
                e.preventDefault();
                startHold();
              }
            }}
            onKeyUp={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                cancelHold();
              }
            }}
            aria-label="Press and hold to unlock birthday surprise"
            className="touch-none select-none absolute flex h-28 w-28 items-center justify-center rounded-full border border-[#FAF6F0]/15 bg-[#251117] text-[#FAF6F0] transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E11D48] cursor-pointer"
            style={{
              transform: isHolding ? 'scale(0.94)' : 'scale(1)',
            }}
          >
            <Fingerprint
              strokeWidth={1.5}
              className={`h-12 w-12 transition-colors duration-200 ${
                isCompleted
                  ? 'text-[#FB7185]'
                  : isHolding
                  ? 'text-[#F43F5E]'
                  : 'text-[#FAF6F0]'
              }`}
            />
          </button>
        </div>

        <p className="mt-7 font-mono text-xs tracking-wide text-[#D7BFC5] tabular-nums">
          {isCompleted
            ? 'Opening Your Surprise...'
            : isHolding
            ? `Unlocking... ${Math.round(progress * 100)}%`
            : 'Press & Hold Circle to Unlock'}
        </p>
      </div>
    </div>
  );
}
