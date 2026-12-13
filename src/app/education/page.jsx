"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import EducationIntro from "../components/intros/EducationIntro";
import { education, activities, languages } from "@/data/profile";
import { useLang, pick } from "@/i18n/LanguageProvider";

export default function EducationPage() {
  const [showContent, setShowContent] = useState(false);
  const pathname = usePathname();
  const { lang, t } = useLang();

  useEffect(() => {
    setShowContent(false);
  }, [pathname]);

  return (
    <>
      {!showContent && (
        <EducationIntro
          key={pathname}
          onComplete={() => setShowContent(true)}
        />
      )}
      {showContent && (
        <div className="section-container py-14 sm:py-20 md:py-24">
          <h1 className="font-heading text-4xl font-bold text-white">
            {t("education.pageTitle")}
          </h1>

          <div className="mt-12 space-y-6">
            {education.map((item) => (
              <div key={item.degree} className="card p-6">
                <p className="font-heading text-lg font-semibold text-white">
                  {pick(item, "degree", lang)}
                </p>
                <p className="mt-1 text-[var(--accent-text)]">{pick(item, "institution", lang)}</p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {pick(item, "period", lang)}
                </p>
              </div>
            ))}
          </div>

          <h2 className="font-heading mt-12 text-2xl font-bold text-white md:mt-16">
            {t("education.extra")}
          </h2>
          <div className="mt-6 space-y-6">
            {activities.map((activity) => (
              <div key={activity.role} className="card p-6">
                <p className="font-heading text-lg font-semibold text-white">
                  {pick(activity, "role", lang)}
                </p>
                <p className="mt-1 text-[var(--accent-text)]">{activity.org}</p>
                <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-[var(--text-secondary)]">
                  {pick(activity, "bullets", lang).map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h2 className="font-heading mt-12 text-2xl font-bold text-white md:mt-16">
            {t("education.languages")}
          </h2>
          <div className="mt-6 flex flex-wrap gap-4">
            {languages.map((l) => (
              <span
                key={l.name}
                className="rounded-full border border-[var(--border-subtle)] px-4 py-2 text-sm text-[var(--text-secondary)]"
              >
                {pick(l, "name", lang)} · {pick(l, "level", lang)}
              </span>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
