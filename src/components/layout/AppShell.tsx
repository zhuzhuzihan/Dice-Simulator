import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Icon } from "@/components/ui/Icon";
import { useTheme } from "@/hooks/useTheme";
import { useI18n } from "@/i18n/useI18n";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: ReactNode }) {
  const { isDark, toggleTheme } = useTheme();
  const { t } = useI18n();
  const location = useLocation();
  const isSettings = location.pathname === "/settings";

  return (
    <div className="app-background min-h-screen text-[var(--text)] transition-colors duration-300">
      <header className="site-header relative z-20 border-b border-[var(--border)] backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="group flex items-center gap-3" aria-label={t("common.diceSimulator")}>
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent)] text-white shadow-[0_8px_24px_var(--accent-soft)] transition-transform group-hover:-rotate-6">
              <Icon name="dice" size={22} />
            </span>
            <span>
              <span className="block text-sm font-semibold tracking-tight sm:text-base">
                {t("common.diceSimulator")}
              </span>
              <span className="hidden text-xs text-[var(--muted)] sm:block">
                {t("common.brandTagline")}
              </span>
            </span>
          </Link>

          <nav className="flex items-center gap-2" aria-label={t("common.mainNavigation")}>
            <button
              type="button"
              onClick={toggleTheme}
              className="icon-button"
              aria-label={isDark ? t("common.switchToLight") : t("common.switchToDark")}
              title={isDark ? t("common.switchToLight") : t("common.switchToDark")}
            >
              <Icon name={isDark ? "sun" : "moon"} size={19} />
            </button>
            <Link
              to={isSettings ? "/" : "/settings"}
              className={cn("icon-button", isSettings && "bg-[var(--accent-soft)] text-[var(--accent)]")}
              aria-label={isSettings ? t("common.backToRoller") : t("common.settings")}
              title={isSettings ? t("common.backToRoller") : t("common.settings")}
            >
              <Icon name={isSettings ? "arrow-left" : "settings"} size={19} />
            </Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {children}
      </main>
    </div>
  );
}
