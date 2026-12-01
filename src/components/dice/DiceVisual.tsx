import { motion } from "framer-motion";
import { useI18n } from "@/i18n/useI18n";
import { DICE_META } from "@/lib/diceUtils";
import { cn } from "@/lib/utils";
import type { DiceType } from "@/types/dice";

interface DiceVisualProps {
  diceType: DiceType;
  value: number;
  isRolling: boolean;
  onRoll: () => void;
}

const PIP_POSITIONS: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

export function DiceVisual({ diceType, value, isRolling, onRoll }: DiceVisualProps) {
  const { t } = useI18n();
  const meta = DICE_META[diceType];
  const shownValue = Math.min(value, 9);

  return (
    <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
      <div
        className="absolute h-52 w-52 rounded-full blur-3xl transition-colors duration-500 sm:h-64 sm:w-64"
        style={{ backgroundColor: meta.softColor }}
      />
      <motion.button
        type="button"
        onClick={onRoll}
        disabled={isRolling}
        aria-label={isRolling ? t("common.rolling") : t("common.rollDice")}
        title={isRolling ? t("common.rolling") : t("common.clickDiceHint")}
        className="group relative flex h-48 w-48 cursor-pointer items-center justify-center rounded-[2.25rem] border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg)] disabled:cursor-not-allowed sm:h-56 sm:w-56"
        animate={
          isRolling
            ? { rotate: [0, -9, 8, -5, 0], scale: [1, 1.06, 0.97, 1.04, 1], y: [0, -8, 0, -4, 0] }
            : { rotate: 0, scale: 1, y: 0 }
        }
        whileHover={isRolling ? undefined : { rotate: -2, scale: 1.03 }}
        whileTap={isRolling ? undefined : { scale: 0.96 }}
        transition={isRolling ? { duration: 0.65, repeat: Infinity, ease: "easeInOut" } : { type: "spring", stiffness: 220, damping: 18 }}
      >
        {diceType === 6 ? (
          <span
            className="grid h-full w-full grid-cols-3 grid-rows-3 gap-3 rounded-[2.25rem] border border-white/40 bg-gradient-to-br from-white to-slate-200 p-6 shadow-[0_28px_60px_rgba(15,23,42,0.28),inset_0_2px_0_rgba(255,255,255,0.9)] sm:gap-4 sm:p-7 dark:from-slate-100 dark:to-slate-300"
            aria-label={`D6: ${value}`}
          >
            {Array.from({ length: 9 }, (_, index) => (
              <span key={index} className="flex items-center justify-center">
                {PIP_POSITIONS[shownValue]?.includes(index) && (
                  <motion.span
                    initial={false}
                    animate={{ scale: isRolling ? [0.7, 1] : 1 }}
                    className="h-4 w-4 rounded-full bg-slate-900 shadow-inner sm:h-5 sm:w-5"
                  />
                )}
              </span>
            ))}
          </span>
        ) : (
          <span className="relative block h-full w-full" aria-label={`D${diceType}: ${value}`}>
            <svg viewBox="0 0 200 200" className="h-full w-full drop-shadow-[0_28px_28px_rgba(15,23,42,0.25)]">
              <defs>
                <linearGradient id={`dice-gradient-${diceType}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="35%" stopColor={meta.color} />
                  <stop offset="100%" stopColor={meta.color} stopOpacity="0.72" />
                </linearGradient>
              </defs>
              {diceType === 4 ? (
                <polygon points="100,12 188,174 12,174" fill={`url(#dice-gradient-${diceType})`} stroke="white" strokeOpacity="0.6" strokeWidth="2" />
              ) : diceType === 16 ? (
                <polygon points="100,8 153,28 184,72 188,126 159,170 105,192 53,178 18,140 10,88 34,42 72,18" fill={`url(#dice-gradient-${diceType})`} stroke="white" strokeOpacity="0.55" strokeWidth="2" />
              ) : (
                <polygon points="100,7 155,39 188,98 166,160 105,194 43,170 12,108 30,47 68,18" fill={`url(#dice-gradient-${diceType})`} stroke="white" strokeOpacity="0.55" strokeWidth="2" />
              )}
              <polygon points="100,7 155,39 188,98 100,105 12,108 30,47 68,18" fill="white" fillOpacity="0.08" />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center pt-2 text-6xl font-black tracking-tighter text-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.25)]">
              {value}
            </span>
          </span>
        )}
      </motion.button>
      <span className={cn("absolute -bottom-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold tracking-[0.16em] text-[var(--muted)] shadow-sm")}>
        D{diceType}
      </span>
    </div>
  );
}
