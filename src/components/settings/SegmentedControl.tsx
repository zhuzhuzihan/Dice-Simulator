import { cn } from "@/lib/utils";

export interface SegmentedOption<T extends string | number> {
  value: T;
  label: string;
  description?: string;
}

interface SegmentedControlProps<T extends string | number> {
  value: T;
  options: SegmentedOption<T>[];
  onChange: (value: T) => void;
  label: string;
}

export function SegmentedControl<T extends string | number>({
  value,
  options,
  onChange,
  label,
}: SegmentedControlProps<T>) {
  return (
    <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label={label}>
      {options.map((option) => {
        const selected = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-xl border px-4 py-3 text-left transition-all",
              selected
                ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                : "border-[var(--border)] bg-[var(--surface-muted)] hover:border-[var(--muted)]",
            )}
          >
            <span className="flex items-center justify-between gap-3 text-sm font-medium">
              {option.label}
              <span
                className={cn(
                  "flex h-4 w-4 items-center justify-center rounded-full border",
                  selected ? "border-[var(--accent)] bg-[var(--accent)]" : "border-[var(--muted)]",
                )}
              >
                {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
              </span>
            </span>
            {option.description && (
              <span className="mt-1 block text-xs leading-5 text-[var(--muted)]">{option.description}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
