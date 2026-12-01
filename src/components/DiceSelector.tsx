import { DICE_META } from "@/lib/diceUtils";
import { useI18n } from "@/i18n/useI18n";
import { cn } from "@/lib/utils";
import { DICE_TYPES, type DiceType } from "@/types/dice";
import { Icon } from "@/components/ui/Icon";

interface DiceSelectorProps {
  diceType: DiceType;
  onChange: (type: DiceType) => void;
  disabled?: boolean;
}

export function DiceSelector({ diceType, onChange, disabled = false }: DiceSelectorProps) {
  const { t } = useI18n();

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3" role="group" aria-label={t("common.selectDice")}>
      {DICE_TYPES.map((type) => {
        const selected = diceType === type;
        const meta = DICE_META[type];

        return (
          <button
            key={type}
            type="button"
            onClick={() => onChange(type)}
            disabled={disabled}
            aria-pressed={selected}
            className={cn(
              "group relative flex min-w-0 flex-col items-center gap-2 rounded-2xl border px-2 py-3 transition-all duration-200 sm:px-3 sm:py-4",
              selected
                ? "border-[var(--accent)] bg-[var(--accent-soft)] shadow-[0_8px_24px_var(--accent-soft)]"
                : "border-[var(--border)] bg-[var(--surface)] hover:-translate-y-0.5 hover:border-[var(--muted)]",
              disabled && "cursor-not-allowed opacity-50",
            )}
          >
            <span
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm transition-transform group-hover:scale-105 sm:h-10 sm:w-10",
                meta.gradient,
              )}
            >
              <Icon name="dice" size={20} />
            </span>
            <span className="text-sm font-bold">D{type}</span>
            <span className="hidden truncate text-[11px] text-[var(--muted)] sm:block">
              {t(`diceTypes.d${type}`)}
            </span>
            {selected && (
              <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent)] text-white">
                <Icon name="check" size={10} strokeWidth={3} />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
