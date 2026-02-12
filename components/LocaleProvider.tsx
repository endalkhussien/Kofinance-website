"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import en from "../locales/en.json";
import am from "../locales/am.json";

const STORAGE_KEY = "kofinance_lang";

export type Locale = "en" | "am";

const translations: Record<Locale, Record<string, unknown>> = { en, am };

function getNested(obj: Record<string, unknown>, path: string): unknown {
  return path.split(".").reduce((acc: unknown, key) => {
    if (acc != null && typeof acc === "object" && key in acc) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  tArray: (key: string) => string[];
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "am") setLocaleState(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, locale);
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale === "am" ? "am" : "en";
      document.body.classList.toggle("locale-am", locale === "am");
    }
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const t = useCallback(
    (key: string): string => {
      const value = getNested(translations[locale], key);
      return typeof value === "string" ? value : key;
    },
    [locale]
  );

  const tArray = useCallback(
    (key: string): string[] => {
      const value = getNested(translations[locale], key);
      return Array.isArray(value) ? value : [];
    },
    [locale]
  );

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, setLocale, t, tArray }),
    [locale, setLocale, t, tArray]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
