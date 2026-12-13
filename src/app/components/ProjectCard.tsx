"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import type { Project } from "@/data/profile";
import { useLang, pick } from "@/i18n/LanguageProvider";

export default function ProjectCard({ project }: { project: Project; index?: number }) {
  const { lang, t } = useLang();
  const [name, subtitle] = pick(project, "title", lang).split(" — ");

  return (
    <div className="card card-hover flex h-full flex-col justify-between p-6 sm:p-7">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold leading-snug text-[var(--text)] sm:text-xl">{name}</h3>
            {subtitle && <p className="mt-0.5 text-sm text-[var(--muted)]">{subtitle}</p>}
          </div>
          {project.ongoing ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent)]/12 px-2.5 py-1 text-xs font-medium text-[var(--accent)]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" />
              {t("card.inProgress")}
            </span>
          ) : project.link ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {t("card.live")}
            </span>
          ) : null}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">{pick(project, "description", lang)}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {pick(project, "stack", lang).map((s) => (
            <span key={s} className="chip !text-xs">
              {s}
            </span>
          ))}
        </div>
      </div>

      {(project.link || project.github) && (
        <div className="mt-6 flex items-center gap-5 border-t border-[var(--border)] pt-5 text-sm font-medium">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
            >
              {t("card.visit")} <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="h-3 w-3" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[var(--text)] transition-colors hover:text-[var(--accent)]"
            >
              <FontAwesomeIcon icon={faGithub} className="h-4 w-4" /> {t("card.source")}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
