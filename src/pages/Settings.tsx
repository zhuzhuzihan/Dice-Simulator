import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SettingSection } from "@/components/settings/SettingSection";
import { SegmentedControl } from "@/components/settings/SegmentedControl";
import { Icon } from "@/components/ui/Icon";
import { useSettings } from "@/context/SettingsContext";
import { useI18n } from "@/i18n/useI18n";
import { cn } from "@/lib/utils";
import type { ButtonAnimation, EasingType } from "@/types/dice";

type Locale = "zh-CN" | "en-US";

export default function Settings() {
  const { t, locale, setLocale } = useI18n();
  const { settings, updateSettings, resetSettings } = useSettings();
  const [durationInput, setDurationInput] = useState(String(settings.rollDuration));
  const [durationError, setDurationError] = useState(false);

  useEffect(() => {
    setDurationInput(String(settings.rollDuration));
  }, [settings.rollDuration]);

  const commitDuration = (rawValue: string) => {
    if (rawValue.trim() === "") {
      setDurationError(true);
      return;
    }

    const value = Number(rawValue);
    if (!Number.isInteger(value) || value < 1 || value > 10) {
      setDurationError(true);
      return;
    }

    setDurationError(false);
    setDurationInput(String(value));
    updateSettings({ rollDuration: value });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mx-auto max-w-3xl space-y-7"
    >
      <div>
        <Link to="/" className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]">
          <Icon name="arrow-left" size={17} />
          {t("common.backToRoller")}
        </Link>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">{t("common.preferences")}</p>
            <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">{t("common.settings")}</h1>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{t("common.settingsDescription")}</p>
          </div>
          <span className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] sm:flex">
            <Icon name="settings" size={23} />
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <SettingSection icon="globe" title={t("common.language")} description={t("common.chooseLanguage")}>
          <SegmentedControl<Locale>
            label={t("common.language")}
            value={locale}
            onChange={setLocale}
            options={[
              { value: "zh-CN", label: "简体中文", description: "使用中文界面" },
              { value: "en-US", label: "English", description: "Use the English interface" },
            ]}
          />
        </SettingSection>

        <SettingSection icon="rotate" title={t("common.rollDuration")} description={t("common.setRollDuration")}>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="roll-duration" className="text-sm font-medium">
                {t("common.durationValue", { value: settings.rollDuration })}
              </label>
              <div className="relative">
                <input
                  id="roll-duration"
                  type="number"
                  min={1}
                  max={10}
                  step={1}
                  inputMode="numeric"
                  value={durationInput}
                  onChange={(event) => {
                    setDurationInput(event.target.value);
                    setDurationError(false);
                  }}
                  onBlur={() => commitDuration(durationInput)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") event.currentTarget.blur();
                  }}
                  aria-invalid={durationError}
                  aria-describedby={durationError ? "duration-error" : undefined}
                  className={cn("field w-20 pr-2 text-center", durationError && "border-rose-500")}
                />
                <span className="pointer-events-none absolute -right-1 top-1/2 hidden -translate-y-1/2 translate-x-full pl-2 text-xs text-[var(--muted)] sm:inline">
                  {t("common.seconds")}
                </span>
              </div>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={settings.rollDuration}
              onChange={(event) => updateSettings({ rollDuration: Number(event.target.value) })}
              className="mt-5 w-full accent-[var(--accent)]"
              aria-label={t("common.rollDuration")}
            />
            <div className="mt-1 flex justify-between text-[11px] text-[var(--muted)]">
              <span>1s</span>
              <span>10s</span>
            </div>
            {durationError && (
              <p id="duration-error" className="mt-3 text-xs font-medium text-rose-500">
                {t("errors.invalidInteger")}
              </p>
            )}
          </div>
        </SettingSection>

        <SettingSection icon="sparkles" title={t("common.easingType")} description={t("common.chooseEasingType")}>
          <SegmentedControl<EasingType>
            label={t("common.easingType")}
            value={settings.easingType}
            onChange={(easingType) => updateSettings({ easingType })}
            options={[
              { value: "linear", label: t("common.linear"), description: t("common.easingDescriptions.linear") },
              { value: "quadratic", label: t("common.quadratic"), description: t("common.easingDescriptions.quadratic") },
              { value: "exponential", label: t("common.exponential"), description: t("common.easingDescriptions.exponential") },
              { value: "sine", label: t("common.sine"), description: t("common.easingDescriptions.sine") },
            ]}
          />
        </SettingSection>

        <SettingSection icon="layers" title={t("common.buttonAnimation")} description={t("common.chooseButtonBehavior")}>
          <SegmentedControl<ButtonAnimation>
            label={t("common.buttonAnimation")}
            value={settings.buttonAnimation}
            onChange={(buttonAnimation) => updateSettings({ buttonAnimation })}
            options={[
              { value: "move", label: t("common.moveButton"), description: t("common.buttonDescriptions.move") },
              { value: "hide", label: t("common.hideButton"), description: t("common.buttonDescriptions.hide") },
            ]}
          />
        </SettingSection>
      </div>

      <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-center">
        <p className="text-xs text-[var(--muted)]">{t("common.autoSaveNote")}</p>
        <button type="button" onClick={resetSettings} className="secondary-button">
          <Icon name="rotate" size={16} />
          {t("common.resetDefaults")}
        </button>
      </div>
    </motion.div>
  );
}
