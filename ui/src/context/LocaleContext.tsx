import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { i18n } from "@/i18n";
import { supportedLocales } from "@/i18n/locales";
import { persistLocale } from "@/i18n/locale-detection";
import { localeDisplayName } from "@/i18n/locale-metadata";

export interface LocaleOption {
  /** BCP-47 locale code, e.g. "tr" or "pt-BR". */
  code: string;
  /** The language name written in its own script. */
  label: string;
}

interface LocaleContextValue {
  locale: string;
  setLocale: (locale: string) => void;
  locales: LocaleOption[];
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

const localeOptions: LocaleOption[] = supportedLocales
  .map((code) => ({ code, label: localeDisplayName(code) }))
  .sort((a, b) => a.label.localeCompare(b.label));

function resolveActiveLocale(): string {
  return i18n.resolvedLanguage ?? i18n.language ?? "en";
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<string>(() => resolveActiveLocale());

  const setLocale = useCallback((nextLocale: string) => {
    persistLocale(nextLocale);
    void i18n.changeLanguage(nextLocale);
  }, []);

  // i18n is the source of truth; mirror its language so other callers of
  // changeLanguage (or the initial detection) stay in sync with our state.
  useEffect(() => {
    const handleLanguageChanged = (nextLocale: string) => setLocaleState(nextLocale);
    i18n.on("languageChanged", handleLanguageChanged);
    setLocaleState(resolveActiveLocale());
    return () => {
      i18n.off("languageChanged", handleLanguageChanged);
    };
  }, []);

  const value = useMemo(
    () => ({ locale, setLocale, locales: localeOptions }),
    [locale, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return context;
}
