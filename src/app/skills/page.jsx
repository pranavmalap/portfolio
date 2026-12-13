"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import SkillsIntro from "@/app/components/intros/SkillsIntro";
import { skills } from "@/data/profile";
import { useLang, pick } from "@/i18n/LanguageProvider";

export default function SkillsPage() {
  const [showContent, setShowContent] = useState(false);
  const pathname = usePathname();
  const { lang, t } = useLang();

  useEffect(() => {
    setShowContent(false);
  }, [pathname]);

  return (
    <>
      {!showContent && (
        <SkillsIntro key={pathname} onComplete={() => setShowContent(true)} />
      )}
      {showContent && (
        <div className="section-container py-14 sm:py-20 md:py-24">
          <h1 className="font-heading text-4xl font-bold text-white">
            {t("skills.pageTitle")}
          </h1>
          <p className="mt-3 max-w-2xl text-[var(--text-secondary)]">
            {t("skills.pageSub")}
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.category} className="card p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-[var(--highlight)]">
                  {pick(group, "category", lang)}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[var(--bg-primary)] px-3 py-1.5 text-sm text-[var(--text-secondary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
