"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faEnvelope, faFileArrowDown } from "@fortawesome/free-solid-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import Hero from "./Hero";
import ProjectCard from "./ProjectCard";
import AskAI from "./AskAI";
import BotAvatar from "./BotAvatar";
import CursorGlow from "./CursorGlow";
import { profile, skills, projects, experience, education, languages } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

function Chapter({
  id,
  stamp,
  title,
  kicker,
  children,
}: {
  id: string;
  stamp: string;
  title: ReactNode;
  kicker?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="chapter section-container relative scroll-mt-20 py-20 sm:py-28">
      <div className="reveal mb-12 max-w-3xl">
        <p className="stamp">{stamp}</p>
        <h2 className="font-heading mt-3 text-3xl font-extrabold leading-tight text-white sm:text-5xl">{title}</h2>
        {kicker && <p className="mt-4 text-base text-[var(--text-secondary)] sm:text-lg">{kicker}</p>}
      </div>
      {children}
    </section>
  );
}

export default function HomeExperience() {
  const rootRef = useRef<HTMLDivElement>(null);

  const featured = projects.filter((p) => p.featured);
  const allSkills = skills.flatMap((s) => s.items);

  const facts = [
    { label: "Based in", value: profile.location },
    { label: "Studying", value: `${education[0].degree} · TU Chemnitz` },
    { label: "Industry experience", value: `${experience[0].role} · ${experience[0].company}` },
    { label: "Languages", value: languages.map((l) => `${l.name} ${l.level}`).join(" · ") },
  ];

  const timeline = [
    ...experience.map((e) => ({ when: e.period, title: e.role, where: `${e.company} — ${e.location}`, bullets: e.bullets })),
    ...education.map((e) => ({ when: e.period, title: e.degree, where: e.institution, bullets: [] as string[] })),
  ];

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 48, filter: "blur(6px)" },
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 1,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 85%" },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>(".stagger-group").forEach((group) => {
          gsap.fromTo(
            group.children,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.12,
              ease: "expo.out",
              scrollTrigger: { trigger: group, start: "top 80%" },
            },
          );
        });

        // timeline spine draws itself as you scroll
        gsap.fromTo(
          ".spine",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: ".spine-wrap", start: "top 70%", end: "bottom 60%", scrub: true },
          },
        );

        // endless stack marquee, two rows in opposite directions
        gsap.to(".marquee-a", { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
        gsap.fromTo(".marquee-b", { xPercent: -50 }, { xPercent: 0, duration: 46, ease: "none", repeat: -1 });
      });
      ScrollTrigger.refresh();
    }, rootRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <div ref={rootRef} id="top" className="relative">
      <CursorGlow />

      <div className="relative z-[2]">
        <Hero />

        {/* ABOUT */}
        <Chapter
          id="who"
          stamp="01 — About"
          title={
            <>
              A developer who ships <span className="glow-amethyst">real software</span> — and keeps learning.
            </>
          }
        >
          <div className="grid gap-8 lg:grid-cols-5">
            <p className="reveal text-base leading-relaxed text-[var(--text-secondary)] md:text-lg lg:col-span-2">
              {profile.about}
            </p>
            <div className="stagger-group grid gap-4 sm:grid-cols-2 lg:col-span-3">
              {facts.map((f) => (
                <div key={f.label} className="card card-hover p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--cyan)]">{f.label}</p>
                  <p className="mt-2 font-heading text-base font-semibold text-white">{f.value}</p>
                </div>
              ))}
            </div>
          </div>
        </Chapter>

        {/* PROJECTS */}
        <Chapter
          id="projects"
          stamp="02 — Projects"
          title={
            <>
              Projects that are <span className="glow-cyan">live</span>, not just localhost.
            </>
          }
          kicker="What I'm building right now, production websites from my internship, and full-stack work on my own time."
        >
          <div className="stagger-group grid gap-6 md:grid-cols-2">
            {featured.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
          <Link
            href="/projects"
            className="reveal mt-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--amethyst-text)] transition-colors hover:text-[var(--cyan)]"
          >
            All projects <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" />
          </Link>
        </Chapter>

        {/* STACK */}
        <section id="stack" className="chapter relative scroll-mt-20 py-20 sm:py-28">
          <div className="section-container reveal mb-12 max-w-3xl">
            <p className="stamp">03 — Stack</p>
            <h2 className="font-heading mt-3 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              The tools I reach for.
            </h2>
          </div>
          <div className="marquee-mask space-y-4 overflow-hidden" aria-hidden="true">
            {["marquee-a", "marquee-b"].map((cls, row) => (
              <div key={cls} className={`${cls} flex w-max gap-4`}>
                {[...allSkills, ...allSkills].map((s, i) => (
                  <span
                    key={i}
                    className={`whitespace-nowrap rounded-full border px-6 py-3 font-heading text-lg font-semibold sm:text-2xl ${
                      (i + row) % 3 === 0
                        ? "border-[var(--cyan)]/40 text-[var(--cyan)] [text-shadow:0_0_12px_rgba(0,229,255,0.5)]"
                        : "border-white/10 bg-[var(--amethyst)]/20 text-white/85"
                    }`}
                  >
                    {s}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className="section-container stagger-group mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((group) => (
              <div key={group.category} className="card card-hover p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--cyan)]">{group.category}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{group.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION */}
        <Chapter id="track" stamp="04 — Experience & Education" title={<>Where I&apos;ve been building.</>}>
          <div className="spine-wrap relative pl-8 sm:pl-12">
            <span className="absolute left-[7px] top-2 h-full w-px bg-white/10 sm:left-[11px]" />
            <span className="spine absolute left-[7px] top-2 h-full w-px origin-top bg-gradient-to-b from-[var(--cyan)] via-[var(--amethyst-text)] to-[var(--amethyst)] shadow-[0_0_12px_var(--cyan)] sm:left-[11px]" />
            <div className="space-y-10">
              {timeline.map((t) => (
                <div key={t.title} className="reveal relative">
                  <span className="absolute -left-8 top-1.5 h-4 w-4 rounded-full border-2 border-[var(--cyan)] bg-[var(--jet)] shadow-[0_0_10px_var(--cyan)] sm:-left-12 sm:h-6 sm:w-6" />
                  <p className="stamp !text-[0.7rem] !text-[var(--text-secondary)] ![text-shadow:none]">{t.when}</p>
                  <h3 className="font-heading mt-1 text-xl font-bold text-white sm:text-2xl">{t.title}</h3>
                  <p className="mt-1 text-[var(--amethyst-text)]">{t.where}</p>
                  {t.bullets.length > 0 && (
                    <ul className="mt-3 max-w-2xl space-y-1.5 text-sm text-[var(--text-secondary)]">
                      {t.bullets.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--cyan)]" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Chapter>

        {/* ASK AI */}
        <Chapter
          id="ask"
          stamp="05 — Ask AI"
          title={
            <>
              Interview my <span className="glow-amethyst">AI</span> instead.
            </>
          }
          kicker="A small assistant that only knows this profile — ask about projects, skills, or why you should hire me."
        >
          <div className="reveal">
            <div className="mb-6 flex justify-center">
              <BotAvatar className="h-14 w-14 [filter:drop-shadow(0_0_14px_rgba(106,31,176,0.9))]" />
            </div>
            <AskAI />
          </div>
        </Chapter>

        {/* SAY HI */}
        <section id="next" className="chapter relative overflow-hidden py-28 sm:py-36">
          <div className="hero-glow pointer-events-none absolute inset-0" />
          <div className="section-container reveal relative text-center">
            <p className="stamp">06 — Contact</p>
            <h2 className="font-heading mx-auto mt-4 max-w-4xl text-4xl font-black leading-[1.05] text-white sm:text-6xl md:text-7xl">
              Don&apos;t be shy, <span className="gradient-text">say hi.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[var(--text-secondary)] sm:text-lg">
              Got a role, a project, or just a question? My inbox is always open.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                <FontAwesomeIcon icon={faEnvelope} className="h-4 w-4" />
                {profile.email}
              </a>
              <a href={profile.resumeUrl} download className="btn-secondary">
                Download CV <FontAwesomeIcon icon={faFileArrowDown} className="h-3.5 w-3.5" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <FontAwesomeIcon icon={faLinkedin} className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
