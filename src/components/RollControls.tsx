import { motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { DiceSelector } from "@/components/DiceSelector";
import { useSettings } from "@/context/SettingsContext";
import { useI18n } from "@/i18n/useI18n";
import { cn } from "@/lib/utils";
import type { DiceType } from "@/types/dice";

interface RollControlsProps {
  diceType: DiceType;
  onDiceTypeChange: (type: DiceType) => void;
  isRolling: boolean;
  progress: number;
  onRoll: () => void;
}

export function RollControls({
  diceType,
  onDiceTypeChange,
  isRolling,
  progress,
  onRoll,
}: RollControlsProps) {
  const { t } = useI18n();
  const { settings } = useSettings();
  const hideButton = isRolling && settings.buttonAnimation === "hide";

  return (
    <section className="panel p-5 sm:p-6" aria-labelledby="roll-controls-title">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">{t("common.stepOne")}</p>
          <h2 id="roll-controls-title" className="section-title">
            {t("common.chooseYourDice")}
          </h2>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <Icon name="layers" size={18} />
        </span>
      </div>

      <DiceSelector diceType={diceType} onChange={onDiceTypeChange} disabled={isRolling} />

      <div className="mt-7">
        <p className="eyebrow">{t("common.stepTwo")}</p>
        <h2 className="section-title mb-4">{t("common.makeYourMove")}</h2>

        <div className={cn("relative", hideButton && "min-h-14")}>
          <motion.div
            animate={isRolling && settings.buttonAnimation === "move" ? { x: -5, scale: 0.98 } : { x: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
          >
            <button
              type="button"
              onClick={onRoll}
              disabled={isRolling}
              className={cn(
                "primary-button group relative h-14 w-full overflow-hidden text-base",
                hideButton && "invisible",
              )}
            >
              <span className="relative z-10 flex items-center justify-center gap-2.5">
                <Icon
                  name={isRolling ? "rotate" : "sparkles"}
                  size={20}
                  className={isRolling ? "animate-spin" : "transition-transform group-hover:rotate-12"}
                />
                {isRolling ? t("common.rolling") : t("common.rollDice")}
              </span>
              {isRolling && (
                <span
                  className="absolute inset-y-0 left-0 bg-white/20 transition-[width] duration-75"
                  style={{ width: `${progress * 100}%` }}
                />
              )}
            </button>
          </motion.div>

          {hideButton && (
            <div className="absolute inset-0 flex items-center justify-center gap-2 text-sm font-medium text-[var(--muted)]">
              <Icon name="rotate" size={18} className="animate-spin text-[var(--accent)]" />
              {t("common.fateIsDeciding")}
            </div>
          )}
        </div>

        <p className="mt-3 flex items-center justify-center gap-2 text-xs text-[var(--muted)]">
          <Icon name="keyboard" size={14} />
          {t("common.keyboardHint")}
        </p>
      </div>
    </section>
  );
}
