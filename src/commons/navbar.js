"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark, faArrowDown } from "@fortawesome/free-solid-svg-icons";
import { profile } from "@/data/profile";
import { useLang } from "@/i18n/LanguageProvider";
import LanguageToggle from "./LanguageToggle";

const NAV_LINKS = [
  { href: "/projects", key: "nav.projects" },
  { href: "/skills", key: "nav.skills" },
  { href: "/education", key: "nav.education" },
  { href: "/contact", key: "nav.contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { t } = useLang();

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setIsOpen(false), [pathname]);

  return (
    <nav
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        isScrolled || isOpen
          ? "border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md"
          : "border-transparent bg-[var(--bg)]"
      }`}
    >
      <div className="section-container">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" onClick={closeMenu} className="text-lg font-semibold tracking-tight text-[var(--accent)]">
            Pranav<span className="text-[var(--text)]">Malap</span>
          </Link>

          <div className="hidden items-center gap-7 text-sm md:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`link-line transition-colors ${
                    active ? "text-[var(--accent)]" : "text-[var(--text)]/80 hover:text-[var(--text)]"
                  }`}
                >
                  {t(link.key)}
                </Link>
              );
            })}
            <LanguageToggle />
            <a href={profile.resumeUrl} download className="btn-secondary !px-4 !py-2 !text-sm">
              {t("nav.resume")} <FontAwesomeIcon icon={faArrowDown} className="h-3 w-3" />
            </a>
          </div>

          {/* mobile: toggle stays visible next to the menu button */}
          <div className="flex items-center gap-2 md:hidden">
            <LanguageToggle />
            <button
              onClick={() => setIsOpen((v) => !v)}
              className="-mr-2 flex h-10 w-10 items-center justify-center rounded-lg text-[var(--text)]"
              aria-label={t("nav.menu")}
              aria-expanded={isOpen}
            >
              <FontAwesomeIcon icon={isOpen ? faXmark : faBars} className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          className={`overflow-hidden transition-[max-height] duration-300 ease-in-out md:hidden ${
            isOpen ? "max-h-96" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-1 border-t border-[var(--border)] py-4">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`rounded-lg px-3 py-2.5 text-base transition-colors ${
                    active ? "bg-[var(--surface)] text-[var(--accent)]" : "text-[var(--text)]/85 hover:bg-[var(--surface)]"
                  }`}
                >
                  {t(link.key)}
                </Link>
              );
            })}
            <a href={profile.resumeUrl} download onClick={closeMenu} className="btn-primary mt-3 w-full">
              {t("nav.downloadResume")} <FontAwesomeIcon icon={faArrowDown} className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
