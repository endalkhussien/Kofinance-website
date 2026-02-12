"use client";

import { useLocale } from "./LocaleProvider";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex items-center gap-1 rounded-xl bg-slate-900/5 p-1 ring-1 ring-slate-900/10 backdrop-blur-md">
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={`rounded-lg px-3 py-1.5 text-[10px] font-black uppercase tracking-widest transition-all duration-500 ${locale === "en"
            ? "bg-emerald-950 text-white shadow-lg"
            : "text-slate-500 hover:text-emerald-950 hover:bg-white/50"
          }`}
        aria-label="English"
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("am")}
        className={`rounded-lg px-3 py-1.5 text-[10px] font-black uppercase tracking-widest transition-all duration-500 ${locale === "am"
            ? "bg-emerald-950 text-white shadow-lg"
            : "text-slate-500 hover:text-emerald-950 hover:bg-white/50"
          }`}
        aria-label="Amharic"
      >
        አማ
      </button>
    </div>
  );
}
