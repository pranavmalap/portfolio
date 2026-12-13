"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase, faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import { education, experience } from "@/data/profile";
import { useLang, pick, type Lang } from "@/i18n/LanguageProvider";

type Entry = {
  short: string;
  start: string;
  color: string;
  kind: "work" | "study";
  title: string;
  org: string;
  period: string;
  notes: string[];
};

// oldest → newest
function buildEntries(lang: Lang): Entry[] {
  const e = experience[0];
  return [
    {
      short: "B.Sc. IT",
      start: "2021",
      color: "#a78bfa",
      kind: "study",
      title: pick(education[1], "degree", lang),
      org: pick(education[1], "institution", lang),
      period: pick(education[1], "period", lang),
      notes: [],
    },
    {
      short: "Java Full Stack",
      start: "2023",
      color: "#2dd4bf",
      kind: "study",
      title: pick(education[2], "degree", lang),
      org: pick(education[2], "institution", lang),
      period: pick(education[2], "period", lang),
      notes: [],
    },
    {
      short: e.company,
      start: lang === "de" ? "Dez. 2024" : "Dec 2024",
      color: "#f5b83d",
      kind: "work",
      title: pick(e, "role", lang),
      org: `${e.company} · ${pick(e, "location", lang)}`,
      period: pick(e, "period", lang),
      notes: pick(e, "bullets", lang),
    },
    {
      short: "M.Sc. Web Eng.",
      start: "2025",
      color: "#60a5fa",
      kind: "study",
      title: pick(education[0], "degree", lang),
      org: pick(education[0], "institution", lang),
      period: pick(education[0], "period", lang),
      notes: [],
    },
  ];
}

export default function Timeline() {
  const { lang, t } = useLang();
  const ENTRIES = buildEntries(lang);
  const [active, setActive] = useState(2);
  const rootRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLSpanElement>(null);
  const pillRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const entry = ENTRIES[active];

  // move the pin over the selected pill and animate the detail panel in
  useLayoutEffect(() => {
    const pill = pillRefs.current[active];
    const pin = pinRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const place = (animate: boolean) => {
      if (!pill || !pin) return;
      const x = pill.offsetLeft + 18;
      gsap.to(pin, { x, duration: animate ? 0.6 : 0, ease: "power3.inOut" });
    };
    place(!first.current && !reduce);

    // on narrow screens the track scrolls: keep the selected pill in view
    const track = trackRef.current;
    if (pill && track && track.scrollWidth > track.clientWidth) {
      const left = pill.offsetLeft - (track.clientWidth - pill.offsetWidth) / 2;
      track.scrollTo({ left, behavior: first.current || reduce ? "auto" : "smooth" });
    }

    if (!first.current && !reduce && panelRef.current) {
      gsap.fromTo(
        panelRef.current.querySelectorAll(".tl-anim"),
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power3.out" },
      );
    }
    first.current = false;

    const onResize = () => place(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active]);

  return (
    <div ref={rootRef}>
      {/* track: scrolls sideways on small screens */}
      <div ref={trackRef} className="-mx-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
        <div className="relative min-w-[38rem] pt-8">
          <span
            ref={pinRef}
            aria-hidden="true"
            className="absolute left-0 top-0 flex flex-col items-center"
            style={{ color: entry.color }}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-current" />
            <span className="h-6 w-px bg-current" />
          </span>
          <span aria-hidden="true" className="absolute inset-x-0 top-[3.15rem] h-px bg-[var(--border-strong)]" />

          <div className="relative grid grid-cols-4 gap-3 sm:gap-5" role="tablist" aria-label={t("timeline.title")}>
            {ENTRIES.map((e, i) => {
              const selected = i === active;
              return (
                <div key={e.short}>
                  <button
                    ref={(el) => {
                      pillRefs.current[i] = el;
                    }}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActive(i)}
                    className="mono w-full truncate rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors duration-300 sm:text-sm"
                    style={{
                      borderColor: e.color,
                      background: selected ? e.color : "var(--bg)",
                      color: selected ? "#111" : e.color,
                    }}
                  >
                    {e.short}
                  </button>
                  <p className="mono mt-3 text-xs uppercase tracking-wider" style={{ color: e.color }}>
                    {e.start}
                  </p>
                </div>
              );
            })}
          </div>
          <p className="mono absolute bottom-0 right-0 text-xs uppercase tracking-wider text-[var(--muted)]">{t("timeline.present")}</p>
        </div>
      </div>

      {/* details */}
      <div
        ref={panelRef}
        role="tabpanel"
        className="mt-12 grid gap-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 md:grid-cols-[1fr_auto] md:gap-12"
      >
        <div>
          <p className="tl-anim mono text-xs uppercase tracking-wider text-[var(--muted)]">{entry.period}</p>
          <h3 className="tl-anim mt-2 text-xl font-semibold text-[var(--text)] sm:text-2xl">{entry.title}</h3>
          <p className="tl-anim mt-1 text-[var(--muted)]">{entry.org}</p>
          {entry.notes.length > 0 && (
            <ul className="mt-5 space-y-3 text-[0.95rem] leading-relaxed text-[#d1d5db]">
              {entry.notes.map((n) => (
                <li key={n} className="tl-anim flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: entry.color }} />
                  {n}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="tl-anim flex items-center gap-3 self-start md:flex-col md:items-end md:text-right">
          <span
            className="flex h-12 w-12 items-center justify-center rounded-xl"
            style={{ background: `${entry.color}1f`, color: entry.color }}
          >
            <FontAwesomeIcon icon={entry.kind === "work" ? faBriefcase : faGraduationCap} className="h-5 w-5" />
          </span>
          <span className="text-sm font-medium text-[var(--text)]">{entry.kind === "work" ? t("timeline.work") : t("timeline.study")}</span>
        </div>
      </div>
    </div>
  );
}
