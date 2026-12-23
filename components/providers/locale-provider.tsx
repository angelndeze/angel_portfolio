"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { DICTIONARY, type Locale } from "@/lib/i18n";

const LocaleContext = createContext<Locale>("en");

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    const lang = navigator.language?.toLowerCase() ?? "en";
    if (lang.startsWith("fr")) {
      setLocale("fr");
    }
  }, []);

  return (
    <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const locale = useContext(LocaleContext);
  return { locale, t: DICTIONARY[locale] };
}
