import { motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { useI18n } from "@/i18n/useI18n";
import { getDiceColor, getHistoryStats } from "@/lib/diceUtils";
import { cn } from "@/lib/utils";
import type { DiceHistory, DiceType } from "@/types/dice";

interface HistoryPanelProps {
  history: DiceHistory;
  diceType: DiceType;
  onClear: () => void;
}

export function HistoryPanel({ history, diceType, onClear }: HistoryPanelProps) {
  const { t } = useI18n();
  const rolls = history[diceType];
  const stats = getHistoryStats(rolls);
  const color = getDiceColor(diceType);

  return (
    <section className="panel p-5 sm:p-6" aria-labelledby="history-title">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <Icon name="history" size={18} />
          </span>
          <div>
            <h2 id="history-title" className="text-sm font-semibold">
              {t("common.recentRolls")}
            </h2>
            <p className="text-xs text-[var(--muted)]">
              {t("common.historyDescription", { dice: `D${diceType}` })}
            </p>
          </div>
        </div>
        {rolls.length > 0 && (
          <button type="button" onClick={onClear} className="subtle-button" title={t("common.clearHistory")}>
            <Icon name="trash" size={15} />
            <span className="hidden sm:inline">{t("common.clear")}</span>
          </button>
        )}
      </div>

      {rolls.length > 0 ? (
        <>
          <div className="flex flex-wrap gap-2" aria-live="polite">
            {rolls.map((roll, index) => (
              <motion.span
                key={`${roll}-${index}`}
                initial={{ opacity: 0, scale: 0.7, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.025, 0.15) }}
                className={cn(
                  "flex h-10 min-w-10 items-center justify-center rounded-xl border px-2 text-sm font-bold",
                  index === 0 && "ring-2 ring-offset-2 ring-offset-[var(--surface)]",
                )}
                style={{ color, borderColor: `${color}55`, backgroundColor: `${color}12`, ...(index === 0 ? { boxShadow: `0 0 0 2px ${color}` } : {}) }}
              >
                {roll}
              </motion.span>
            ))}
          </div>

          <dl className="mt-6 grid grid-cols-3 divide-x divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] py-3">
            {[
              [t("common.average"), stats.average],
              [t("common.minimum"), stats.min],
              [t("common.maximum"), stats.max],
            ].map(([label, value]) => (
              <div key={label} className="px-2 text-center">
                <dt className="text-[11px] text-[var(--muted)]">{label}</dt>
                <dd className="mt-1 text-base font-bold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] px-4 py-8 text-center">
          <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface-muted)] text-[var(--muted)]">
            <Icon name="dice" size={22} />
          </span>
          <p className="text-sm font-medium">{t("common.noRollsYet")}</p>
          <p className="mt-1 text-xs text-[var(--muted)]">{t("common.noRollsDescription")}</p>
        </div>
      )}
    </section>
  );
}
