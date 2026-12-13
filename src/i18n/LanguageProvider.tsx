"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { ui, type UIKey } from "./ui";

export type Lang = "de" | "en";

const STORAGE_KEY = "portfolio-lang";
const DEFAULT_LANG: Lang = "de";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: UIKey) => string;
};

const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  // restore the visitor's last choice (German is the default)
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "de") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  }, []);

  const t = useCallback((key: UIKey) => ui[lang][key] ?? ui.en[key], [lang]);

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}

/**
 * Read a translatable field from a data object: in German, `field_de` is used
 * when it exists, otherwise the English `field`.
 */
export function pick<T extends object, K extends keyof T & string>(item: T, key: K, lang: Lang): T[K] {
  if (lang === "de") {
    const de = (item as Record<string, unknown>)[`${key}_de`];
    if (de !== undefined) return de as T[K];
  }
  return item[key];
}
