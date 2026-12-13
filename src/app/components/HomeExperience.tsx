"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import Hero from "./Hero";
import Timeline from "./Timeline";
import ProjectCard from "./ProjectCard";
import AskAI from "./AskAI";
import { profile, skills, projects, languages } from "@/data/profile";
import { useLang, pick } from "@/i18n/LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export default function HomeExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { lang, t } = useLang();
  const featured = projects.filter((p) => p.featured);
  const techCount = skills.reduce((n, s) => n + s.items.length, 0);

  const stats = [
    { value: 20, suffix: "+", label: t("stats.projects") },
    { value: Math.floor(techCount / 5) * 5, suffix: "+", label: t("stats.tech") },
    { value: 1, suffix: "", label: t("stats.experience") },
    { value: languages.length, suffix: "", label: t("stats.languages") },
  ];

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // stats count up once they are on screen
        gsap.from(".stats-bar", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".stats-bar", start: "top 92%" },
        });
        gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
          const target = Number(el.dataset.value);
          const counter = { n: 0 };
          gsap.to(counter, {
            n: target,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 92%" },
            onUpdate: () => {
              el.textContent = String(Math.round(counter.n));
            },
          });
        });

        // section headings and blocks fade up
        gsap.utils.toArray<HTMLElement>(".fade-up").forEach((el) => {
          gsap.from(el, {
            y: 36,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
        });

        // card groups stagger in
        gsap.utils.toArray<HTMLElement>(".stagger").forEach((group) => {
          gsap.from(group.children, {
            y: 40,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: group, start: "top 82%" },
          });
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <div ref={rootRef}>
      <Hero />

      {/* STATS */}
      <div className="section-container relative z-10 -mt-6 sm:-mt-10 md:-mt-16">
        <div className="stats-bar grid grid-cols-2 gap-y-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 px-4 py-8 backdrop-blur sm:px-8 md:grid-cols-4 md:py-10">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl font-semibold text-[var(--accent)] sm:text-4xl">
                <span className="stat-num" data-value={s.value}>
                  {s.value}
                </span>
                {s.suffix}
              </p>
              <p className="mt-2 whitespace-pre-line text-xs font-medium leading-snug text-[var(--text)] sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* TIMELINE */}
      <section id="timeline" className="section-container scroll-mt-20 py-24 sm:py-28">
        <div className="fade-up">
          <h2 className="section-title">{t("timeline.title")}</h2>
          <p className="section-sub">{t("timeline.sub")}</p>
        </div>
        <div className="fade-up mt-14">
          <Timeline />
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section-container scroll-mt-20 pb-24 sm:pb-28">
        <div className="fade-up">
          <h2 className="section-title">{t("projects.title")}</h2>
          <p className="section-sub">{t("projects.sub")}</p>
        </div>
        <div className="stagger mt-12 grid gap-5 md:grid-cols-2">
          {featured.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
        <div className="mt-16 text-center sm:mt-20">
          <Link href="/projects" className="btn-secondary">
            {t("projects.all")} <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" />
          </Link>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section-container scroll-mt-20 pb-24 sm:pb-28">
        <div className="fade-up">
          <h2 className="section-title">{t("skills.title")}</h2>
          <p className="section-sub">{t("skills.sub")}</p>
        </div>
        <div className="stagger mt-12 grid gap-5 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category} className="card p-6">
              <h3 className="text-base font-semibold text-[var(--text)]">{pick(group, "category", lang)}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ASK AI */}
      <section id="ask" className="section-container scroll-mt-20 pb-24 sm:pb-28">
        <div className="fade-up">
          <h2 className="section-title">{t("ask.title")}</h2>
          <p className="section-sub">{t("ask.sub")}</p>
        </div>
        <div className="fade-up mt-12">
          <AskAI />
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-container scroll-mt-20 pb-24 sm:pb-32">
        <div className="fade-up rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-12 text-center sm:px-10">
          <h2 className="section-title">{t("contact.title")}</h2>
          <p className="section-sub">{t("contact.sub")}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={`mailto:${profile.email}`} className="btn-primary w-full sm:w-auto">
              <FontAwesomeIcon icon={faEnvelope} className="h-4 w-4" /> {t("contact.email")}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full sm:w-auto">
              <FontAwesomeIcon icon={faLinkedin} className="h-4 w-4" /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full sm:w-auto">
              <FontAwesomeIcon icon={faGithub} className="h-4 w-4" /> GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
