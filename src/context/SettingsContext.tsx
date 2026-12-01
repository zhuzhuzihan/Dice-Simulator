import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_SETTINGS, normalizeSettings } from "@/lib/diceUtils";
import { loadFromLocalStorage, saveToLocalStorage } from "@/lib/utils";
import type { DiceSettings } from "@/types/dice";

interface SettingsContextValue {
  settings: DiceSettings;
  updateSettings: (patch: Partial<DiceSettings>) => void;
  resetSettings: () => void;
}

const SETTINGS_KEY = "diceSettings";

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<DiceSettings>(() =>
    normalizeSettings(loadFromLocalStorage<unknown>(SETTINGS_KEY, DEFAULT_SETTINGS)),
  );

  useEffect(() => {
    saveToLocalStorage(SETTINGS_KEY, settings);
  }, [settings]);

  const updateSettings = useCallback((patch: Partial<DiceSettings>) => {
    setSettings((current) => normalizeSettings({ ...current, ...patch }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const value = useMemo(
    () => ({ settings, updateSettings, resetSettings }),
    [settings, updateSettings, resetSettings],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error("useSettings must be used inside SettingsProvider");
  return context;
}
