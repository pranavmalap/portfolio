"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function ServicesIntro({ onComplete }) {
  const containerRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray(".intro-line");

      const tl = gsap.timeline({
        onComplete: onComplete,
      });

      // Animate each line one by one
      lines.forEach((line, index) => {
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
      className="h-dvh bg-[var(--theme-primary)] flex flex-col items-center justify-center space-y-3 px-6 text-center sm:space-y-4"
    >
      <div className="intro-line text-4xl text-white font-bold sm:text-5xl md:text-6xl lg:text-7xl">
        You&rsquo;ve got ideas,
      </div>
      <div className="intro-line text-4xl text-white font-bold sm:text-5xl md:text-6xl lg:text-7xl">
        I&rsquo;ve got the skills.
      </div>
      <div className="intro-line text-4xl text-[var(--accent-text)] font-bold sm:text-5xl md:text-6xl lg:text-7xl">
        Let&rsquo;s make it happen.
      </div>
    </div>
  );
}
