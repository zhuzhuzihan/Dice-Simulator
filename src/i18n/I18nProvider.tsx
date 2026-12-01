import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import zhCN from "@/i18n/locales/zh-CN";
import enUS from "@/i18n/locales/en-US";

export type Locale = "zh-CN" | "en-US";

type TranslationTree = { [key: string]: string | TranslationTree };
type TranslationParams = Record<string, string | number>;

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, params?: TranslationParams) => string;
}

export const I18nContext = createContext<I18nContextValue | null>(null);

const translations: Record<Locale, TranslationTree> = {
  "zh-CN": zhCN,
  "en-US": enUS,
};

function resolveTranslation(tree: TranslationTree, key: string): string | undefined {
  let current: string | TranslationTree | undefined = tree;
  for (const segment of key.split(".")) {
    if (!current || typeof current === "string") return undefined;
    current = current[segment];
  }
  return typeof current === "string" ? current : undefined;
}

function getInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem("locale");
    if (saved === "zh-CN" || saved === "en-US") return saved;
  } catch {
    // Fall through to the browser language.
  }
  return navigator.language.toLowerCase().startsWith("zh") ? "zh-CN" : "en-US";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      localStorage.setItem("locale", locale);
    } catch {
      // Language still works for the current session when storage is unavailable.
    }
  }, [locale]);

  const t = useCallback(
    (key: string, params?: TranslationParams) => {
      const template = resolveTranslation(translations[locale], key) ?? resolveTranslation(translations["en-US"], key) ?? key;
      if (!params) return template;

      return template.replace(/\{(\w+)\}/g, (match, name: string) =>
        params[name] === undefined ? match : String(params[name]),
      );
    },
    [locale],
  );

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside I18nProvider");
  return context;
}
