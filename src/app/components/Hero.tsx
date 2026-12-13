"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { profile } from "@/data/profile";
import { useLang, pick } from "@/i18n/LanguageProvider";

gsap.registerPlugin(ScrollTrigger, TextPlugin);

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const typedRef = useRef<HTMLSpanElement>(null);
  const { lang, t } = useLang();
  const typed = t("hero.typed").split("|");

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".hero-fade", { y: 28, opacity: 0, duration: 0.8, stagger: 0.1 }, 0.1)
          .from(".hero-photo", { y: 40, opacity: 0, scale: 0.97, duration: 1.2 }, 0.2);

        // photo drifts slightly slower than the page
        gsap.to(".hero-photo", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true },
        });
      });

    }, rootRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  // typed terminal line, restarted whenever the language changes
  const typedKey = typed.join("|");
  useLayoutEffect(() => {
    const el = typedRef.current;
    if (!el) return;
    const words = typedKey.split("|");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = words[0];
      return;
    }
    el.textContent = "";
    const typer = gsap.timeline({ repeat: -1, delay: 0.6 });
    words.forEach((word) => {
      typer
        .to(el, { duration: word.length * 0.06, text: word, ease: "none" })
        .to({}, { duration: 1.6 })
        .to(el, { duration: word.length * 0.03, text: "", ease: "none" });
    });
    return () => {
      typer.kill();
    };
  }, [typedKey]);

  return (
    <section ref={rootRef} className="section-container relative">
      <div className="grid items-end gap-6 pt-10 md:grid-cols-2 md:pt-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        {/* text */}
        <div className="pb-6 md:pb-24 lg:pb-28">
          <h1 className="hero-fade text-[2rem] font-semibold leading-tight text-[var(--text)] sm:text-4xl lg:text-5xl">
            {t("hero.hey")} <span className="text-[var(--accent)]">{profile.name}</span>
          </h1>
          <p className="hero-fade mt-2 text-xl font-light leading-snug text-[var(--text)] sm:text-2xl lg:text-[2rem]">
            {t("hero.role")}
          </p>
          <p className="hero-fade mt-4 max-w-md text-[0.95rem] text-[var(--muted)] sm:text-base">{pick(profile, "tagline", lang)}</p>

          <p className="hero-fade mono mt-7 min-h-[1.5em] text-sm text-[var(--terminal)] sm:text-base" aria-label={`${t("hero.typedPrefix").replace("# ", "")}${typed.join(", ")}`}>
            <span aria-hidden="true">
              {t("hero.typedPrefix")}
              <span ref={typedRef} />
              <span className="caret" />
            </span>
          </p>

          <div className="hero-fade mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={`mailto:${profile.email}`} className="btn-primary">
              {t("hero.hire")}
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="link-line inline-flex items-center gap-2 text-sm font-medium text-[var(--text)] hover:text-[var(--accent)]"
            >
              {t("hero.resume")} <FontAwesomeIcon icon={faArrowDown} className="h-3 w-3" />
            </a>
          </div>

          <div className="hero-fade mt-8 flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FontAwesomeIcon icon={faGithub} className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FontAwesomeIcon icon={faLinkedin} className="h-4 w-4" />
            </a>
            <span className="ml-2 text-sm text-[var(--muted)]">{pick(profile, "location", lang)}</span>
          </div>
        </div>

        {/* photo */}
        <div className="hero-photo relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem] md:max-w-none">
          <div
            aria-hidden="true"
            className="absolute inset-x-[8%] bottom-0 top-[12%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.07),transparent)]"
          />
          <Image
            src="/images/pranav.png"
            alt={t("hero.portraitAlt")}
            width={1259}
            height={1269}
            quality={90}
            priority
            sizes="(min-width: 768px) 45vw, 90vw"
            className="relative h-auto w-full select-none"
          />
        </div>
      </div>
    </section>
  );
}
