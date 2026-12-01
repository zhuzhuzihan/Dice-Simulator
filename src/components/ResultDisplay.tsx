import { Icon } from "@/components/ui/Icon";
import { useI18n } from "@/i18n/useI18n";
import { cn } from "@/lib/utils";

interface ResultDisplayProps {
  result: number | null;
  isRolling: boolean;
}

export function ResultDisplay({ result, isRolling }: ResultDisplayProps) {
  const { t } = useI18n();
  const state = isRolling ? "rolling" : result !== null ? "result" : "ready";

  return (
    <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]">
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          state === "rolling" ? "animate-pulse bg-amber-400" : state === "result" ? "bg-emerald-400" : "bg-[var(--muted)]",
        )}
      />
      <span className={state === "result" ? "text-[var(--accent)]" : "text-[var(--muted)]"}>
        {t(`common.status.${state}`)}
      </span>
      {state === "result" && <Icon name="sparkles" size={13} className="text-[var(--accent)]" />}
    </div>
  );
}
