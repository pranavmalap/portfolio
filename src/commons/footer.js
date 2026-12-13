"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { profile } from "@/data/profile";
import { useLang } from "@/i18n/LanguageProvider";

export default function Footer() {
  const year = new Date().getFullYear();
  const { t } = useLang();
  const links = [
    { href: profile.github, label: "GitHub", icon: faGithub, external: true },
    { href: profile.linkedin, label: "LinkedIn", icon: faLinkedin, external: true },
    { href: `mailto:${profile.email}`, label: "Email", icon: faEnvelope, external: false },
  ];

  return (
    <footer className="border-t border-[var(--border)]">
      <div className="section-container flex flex-col items-center gap-4 py-4 text-sm text-[var(--muted)] sm:flex-row sm:justify-between">
        <p>
          © {year} {profile.name}. {t("footer.built")}
        </p>
        <div className="flex items-center gap-2">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              aria-label={l.label}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex h-8 w-8 items-center justify-center rounded-xl transition-colors hover:bg-[var(--surface)] hover:text-[var(--accent)]"
            >
              <FontAwesomeIcon icon={l.icon} className="h-8 w-8" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
