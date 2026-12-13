"use client";

import { useLang } from "@/i18n/LanguageProvider";

const OPTIONS = [
  { value: "de", label: "DE" },
  { value: "en", label: "EN" },
];

/** Small DE | EN switch. */
export default function LanguageToggle({ className = "" }) {
  const { lang, setLang, t } = useLang();

  return (
    <div
      role="radiogroup"
      aria-label={t("nav.language")}
      className={`relative inline-flex rounded-full border border-[var(--border-strong)] p-0.5 text-xs font-semibold ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-[var(--accent)] transition-transform duration-300 ease-out"
        style={{ transform: lang === "en" ? "translateX(100%)" : "translateX(0)" }}
      />
      {OPTIONS.map((o) => {
        const active = lang === o.value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setLang(o.value)}
            className={`relative z-10 w-10 rounded-full py-1.5 transition-colors duration-300 ${
              active ? "text-[#15120a]" : "text-[var(--muted)] hover:text-[var(--text)]"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
