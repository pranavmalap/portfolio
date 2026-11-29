"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown, faFileArrowDown } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { profile } from "@/data/profile";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from(".hero-hi", { opacity: 0, y: 16, duration: 0.7 })
        .from(".hero-name", { opacity: 0, y: 32, duration: 1 }, "-=0.45")
        .from(".hero-role", { opacity: 0, y: 20, duration: 0.8 }, "-=0.65")
        .from(".hero-tagline", { opacity: 0, y: 16, duration: 0.8 }, "-=0.6")
        .from(".hero-cta", { opacity: 0, y: 14, duration: 0.6, stagger: 0.08 }, "-=0.5")
        .from(".hero-social", { opacity: 0, duration: 0.6 }, "-=0.3");
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[calc(100dvh-4rem)] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center"
    >
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-[40%] h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--amethyst)] opacity-50 blur-[120px]" />

      <div className="section-container relative flex flex-col items-center">
        <p className="hero-hi text-base text-[var(--text-secondary)] sm:text-lg">
          Hi, I&apos;m
        </p>

        <h1 className="hero-name font-heading mt-2 text-5xl font-bold tracking-tight text-white [text-shadow:0_0_40px_rgba(106,31,176,0.55)] sm:text-6xl md:text-7xl">
          {profile.name}
          <span className="text-[var(--cyan)] [text-shadow:0_0_12px_rgba(0,229,255,0.7)]">.</span>
        </h1>

        <h2 className="hero-role mt-5 text-lg font-medium text-[var(--amethyst-text)] md:text-xl">
          {profile.role}
          <span className="mx-2 text-[var(--text-secondary)]">·</span>
          <span className="text-[var(--text-secondary)]">{profile.location}</span>
        </h2>

        <p className="hero-tagline mt-4 max-w-2xl text-base text-[var(--text-secondary)] md:text-lg">
          {profile.tagline}
        </p>

        <div className="mt-10 flex w-full max-w-xs flex-col items-center gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4">
          <a href="#projects" className="hero-cta btn-primary w-full justify-center sm:w-auto">
            View projects
            <FontAwesomeIcon icon={faArrowDown} className="h-3.5 w-3.5" />
          </a>
          <a href={profile.resumeUrl} download className="hero-cta btn-secondary w-full justify-center sm:w-auto">
            Download CV
            <FontAwesomeIcon icon={faFileArrowDown} className="h-3.5 w-3.5" />
          </a>
          <Link href="/contact" className="hero-cta btn-secondary w-full justify-center sm:w-auto">
            Contact
          </Link>
        </div>

        <div className="hero-social mt-10 flex items-center gap-6 text-[var(--text-secondary)]">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition-all hover:text-[var(--cyan)] hover:[filter:drop-shadow(0_0_8px_var(--cyan))]">
            <FontAwesomeIcon icon={faGithub} className="h-6 w-6" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-all hover:text-[var(--cyan)] hover:[filter:drop-shadow(0_0_8px_var(--cyan))]">
            <FontAwesomeIcon icon={faLinkedin} className="h-6 w-6" />
          </a>
        </div>
      </div>
    </section>
  );
}
