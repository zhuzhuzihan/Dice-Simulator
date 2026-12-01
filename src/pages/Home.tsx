import { useEffect } from "react";
import { motion } from "framer-motion";
import { HistoryPanel } from "@/components/HistoryPanel";
import { ResultDisplay } from "@/components/ResultDisplay";
import { RollControls } from "@/components/RollControls";
import { DiceVisual } from "@/components/dice/DiceVisual";
import { Icon } from "@/components/ui/Icon";
import { useDiceRoller } from "@/hooks/useDiceRoller";
import { useI18n } from "@/i18n/useI18n";
import { getDiceColor } from "@/lib/diceUtils";

export default function Home() {
  const { t } = useI18n();
  const {
    diceType,
    setDiceType,
    result,
    displayValue,
    history,
    isRolling,
    progress,
    roll,
    clearHistory,
  } = useDiceRoller();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, button, a")) return;
      if (event.code === "Space") {
        event.preventDefault();
        roll();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [roll]);

  return (
    <div className="space-y-8">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
      >
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            <Icon name="sparkles" size={14} />
            {t("common.heroEyebrow")}
          </div>
          <h1 className="max-w-2xl text-4xl font-black tracking-tight sm:text-5xl">
            {t("common.heroTitle")}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--muted)] sm:text-base">
            {t("common.heroDescription")}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs text-[var(--muted)]">
          {[t("common.featureRandom"), t("common.featureDice"), t("common.featureLocal")].map((feature) => (
            <span key={feature} className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5">
              {feature}
            </span>
          ))}
        </div>
      </motion.section>

      <div className="grid items-start gap-5 lg:grid-cols-12">
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="panel relative overflow-hidden lg:col-span-7"
          aria-labelledby="dice-stage-title"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[var(--accent-soft)] to-transparent" />
          <div className="relative flex min-h-[30rem] flex-col p-5 sm:min-h-[34rem] sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">{t("common.livePreview")}</p>
                <h2 id="dice-stage-title" className="section-title">
                  {t(`diceTypes.d${diceType}`)}
                </h2>
              </div>
              <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--muted)]">
                {t("common.sides", { count: diceType })}
              </span>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-5 py-8">
              <DiceVisual diceType={diceType} value={displayValue} isRolling={isRolling} onRoll={roll} />
              <ResultDisplay result={result} isRolling={isRolling} />
              <p className="min-h-5 text-center text-sm text-[var(--muted)]" aria-live="polite">
                {isRolling
                  ? t("common.rollingMessage")
                  : result !== null
                    ? t("common.resultMessage", { dice: `D${diceType}`, result })
                    : t("common.readyMessage")}
              </p>
              <p className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
                <Icon name="sparkles" size={12} className="text-[var(--accent)]" />
                {t("common.clickDiceHint")}
              </p>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-[var(--border)] pt-4 text-xs text-[var(--muted)]">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: getDiceColor(diceType) }} />
                {t("common.currentDie", { dice: `D${diceType}` })}
              </span>
              <span>{t("common.range", { min: 1, max: diceType })}</span>
            </div>
          </div>
        </motion.section>

        <div className="space-y-5 lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <RollControls
              diceType={diceType}
              onDiceTypeChange={setDiceType}
              isRolling={isRolling}
              progress={progress}
              onRoll={roll}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
          >
            <HistoryPanel history={history} diceType={diceType} onClear={clearHistory} />
          </motion.div>
        </div>
      </div>

      <footer className="flex flex-col items-center justify-between gap-2 border-t border-[var(--border)] pt-5 text-xs text-[var(--muted)] sm:flex-row">
        <span>{t("common.footerTagline")}</span>
        <span className="flex items-center gap-1.5">
          <Icon name="keyboard" size={13} />
          {t("common.keyboardHint")}
        </span>
      </footer>
    </div>
  );
}
