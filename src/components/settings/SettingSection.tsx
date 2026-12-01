import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

interface SettingSectionProps {
  icon: IconName;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}

export function SettingSection({ icon, title, description, children, className }: SettingSectionProps) {
  return (
    <section className={cn("panel p-5 sm:p-6", className)}>
      <div className="flex items-start gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <Icon name={icon} size={19} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-semibold">{title}</h2>
          <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{description}</p>
          <div className="mt-5">{children}</div>
        </div>
      </div>
    </section>
  );
}
