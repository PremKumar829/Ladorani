import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Heart, PartyPopper, Sparkles } from 'lucide-react';
import { LOVE_COUPONS } from '../data/defaults';

interface ForeverEndingProps {
  onTriggerCelebration: () => void;
}

const STAR_COORDS = [
  { cx: 48, cy: 36, r: 1.5, delay: '0s' },
  { cx: 88, cy: 24, r: 2, delay: '0.6s' },
  { cx: 140, cy: 48, r: 1.4, delay: '1.1s' },
  { cx: 210, cy: 22, r: 2.2, delay: '0.3s' },
  { cx: 268, cy: 42, r: 1.6, delay: '0.9s' },
  { cx: 315, cy: 28, r: 1.8, delay: '1.4s' },
  { cx: 70, cy: 96, r: 1.8, delay: '0.4s' },
  { cx: 290, cy: 98, r: 1.7, delay: '1.2s' },
  { cx: 112, cy: 132, r: 1.4, delay: '0.7s' },
  { cx: 248, cy: 130, r: 1.9, delay: '0.2s' },
];

export function ForeverEnding({ onTriggerCelebration }: ForeverEndingProps) {
  const [starWishRevealed, setStarWishRevealed] = useState(false);
  const [claimedCoupons, setClaimedCoupons] = useState<Record<string, boolean>>(
    {}
  );
  const [foreverAccepted, setForeverAccepted] = useState(false);
  const [dodgeOffset, setDodgeOffset] = useState({ x: 0, y: 0 });

  const handleClaimCoupon = (id: string) => {
    if (!claimedCoupons[id]) {
      setClaimedCoupons((prev) => ({ ...prev, [id]: true }));
      onTriggerCelebration();
    }
  };

  const handleDodge = () => {
    const x = (Math.random() > 0.5 ? 1 : -1) * (50 + Math.random() * 65);
    const y = (Math.random() > 0.5 ? 1 : -1) * (16 + Math.random() * 24);
    setDodgeOffset({ x, y });
  };

  const handleAcceptForever = () => {
    setForeverAccepted(true);
    onTriggerCelebration();
  };

  return (
    <section
      id="forever"
      className="border-t border-[#E6DACB] bg-[#FAF6F0] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-14 sm:space-y-18">
        {/* 1. Love Promise Coupons */}
        <div>
          <div className="text-center max-w-xl mx-auto">
            <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D74]">
              Redeem Anytime
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#2A1218] sm:text-4xl">
              Love Coupons for Lado Rani
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {LOVE_COUPONS.map((coupon) => {
              const isClaimed = Boolean(claimedCoupons[coupon.id]);
              return (
                <div
                  key={coupon.id}
                  className="flex flex-col justify-between rounded-2xl border border-dashed border-[#D6C3AC] bg-[#FFFDF9] p-6 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#8A6D74]">
                        Valid Forever
                      </span>
                      {isClaimed && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C81E4A]">
                          <Check className="w-3.5 h-3.5" />
                          Claimed
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#2A1218]">
                      {coupon.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E565C]">
                      {coupon.detail}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleClaimCoupon(coupon.id)}
                    className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition-all min-h-[44px] cursor-pointer ${
                      isClaimed
                        ? 'border border-[#C81E4A]/30 bg-[#C81E4A]/10 text-[#C81E4A]'
                        : 'bg-[#2A1218] text-white hover:bg-[#C81E4A]'
                    }`}
                  >
                    {isClaimed ? 'Claimed by Lado Rani' : 'Claim This Promise'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Star Constellation + Playful Forever Question */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sargam Among the Stars */}
          <div className="lg:col-span-6 relative overflow-hidden rounded-2xl border border-[#2D1720] bg-[#160A0F] p-7 sm:p-9 text-center text-[#FAF6F0]">
            <svg
              viewBox="0 0 360 160"
              aria-hidden="true"
              className="mx-auto w-full max-w-sm"
            >
              {/* Constellation Heart Lines */}
              <path
                d="M180 128 C135 98, 108 68, 130 46 C146 30, 170 40, 180 56 C190 40, 214 30, 230 46 C252 68, 225 98, 180 128 Z"
                fill="none"
                stroke="rgba(250, 246, 240, 0.22)"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              {STAR_COORDS.map((s, idx) => (
                <circle
                  key={idx}
                  cx={s.cx}
                  cy={s.cy}
                  r={s.r}
                  fill="#FDE68A"
                  className="animate-twinkle"
                  style={{ animationDelay: s.delay }}
                />
              ))}
              <text
                x="180"
                y="88"
                textAnchor="middle"
                fill="#FAF6F0"
                className="font-editorial italic"
                fontSize="24"
              >
                Sargam
              </text>
            </svg>

            <h3 className="mt-2 font-editorial text-2xl font-medium text-[#FAF6F0]">
              Written in the Night Sky
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#D7BFC5]">
              {starWishRevealed
                ? 'Hazaaron taaron ke beech sabse zyada sirf tum chamakti ho, meri Lado Rani.'
                : 'Tap below to reveal the midnight star wish dedicated to your name.'}
            </p>

            <button
              type="button"
              onClick={() => {
                setStarWishRevealed(true);
                onTriggerCelebration();
              }}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-[#FAF6F0]/25 bg-white/10 px-5 py-2.5 text-xs font-medium text-[#FAF6F0] hover:bg-[#C81E4A] hover:border-[#C81E4A] transition-colors min-h-[44px] cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {starWishRevealed ? 'Shine Again' : 'Reveal Star Wish'}
              </span>
            </button>
          </div>

          {/* Playful Forever Question */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center rounded-2xl border border-[#E2D5C4] bg-[#FFFDF9] p-7 sm:p-10 text-center shadow-sm">
            <Heart className="h-8 w-8 text-[#C81E4A] fill-current mb-4" />

            <h3 className="font-editorial text-3xl font-semibold text-[#2A1218] sm:text-4xl">
              {foreverAccepted
                ? 'Forever Locked, Lado Rani!'
                : 'Will You Stay My Lado Rani Forever?'}
            </h3>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6E565C]">
              {foreverAccepted
                ? 'Thank you for being the best part of my life, Sargam. Happy Birthday once again!'
                : 'Har janamdin aur har lamhe mein sirf tumhara saath chahiye.'}
            </p>

            {foreverAccepted ? (
              <button
                type="button"
                onClick={onTriggerCelebration}
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#C81E4A] px-6 py-3 text-sm font-medium text-white hover:bg-[#A6173C] min-h-[44px] cursor-pointer"
              >
                <PartyPopper className="w-4 h-4" />
                <span>Celebration Shower</span>
              </button>
            ) : (
              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={handleAcceptForever}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C81E4A] px-6 py-3 text-sm font-medium text-white hover:bg-[#A6173C] active:scale-[0.98] transition-all min-h-[44px] cursor-pointer"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  <span>Yes, Always</span>
                </button>

                <motion.button
                  type="button"
                  animate={{ x: dodgeOffset.x, y: dodgeOffset.y }}
                  transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                  onMouseEnter={handleDodge}
                  onPointerDown={handleDodge}
                  className="inline-flex items-center rounded-xl border border-[#DFD1BE] bg-[#FAF6F0] px-5 py-3 text-sm font-medium text-[#6E565C] min-h-[44px] cursor-pointer"
                >
                  Let me think
                </motion.button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
