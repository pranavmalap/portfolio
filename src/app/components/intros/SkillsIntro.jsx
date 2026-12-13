"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLang } from "@/i18n/LanguageProvider";

export default function SkillsIntro({ onComplete }) {
  const { t } = useLang();
  const lines = t("intro.skills").split("|");
  const containerRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray(".intro-line");

      const tl = gsap.timeline({
        onComplete: onComplete,
      });

      lines.forEach((line) => {
        tl.fromTo(
          line,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
        ).to(line, {
          opacity: 0,
          y: -30,
          duration: 1,
          delay: 1,
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="hero-glow h-dvh bg-[var(--theme-primary)] flex flex-col items-center justify-center space-y-3 px-6 text-center sm:space-y-4"
    >
      <div className="intro-line font-heading text-4xl font-black tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-[var(--text-secondary)]">
        {lines[0]}
      </div>
      <div className="intro-line font-heading text-4xl font-black tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-white">
        {lines[1]}
      </div>
      <div className="intro-line font-heading text-4xl font-black tracking-tight sm:text-5xl md:text-6xl lg:text-7xl glow-cyan">
        {lines[2]}
      </div>
    </div>
  );
}
