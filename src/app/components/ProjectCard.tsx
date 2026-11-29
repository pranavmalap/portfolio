import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import type { Project } from "@/data/profile";

export default function ProjectCard({ project, index }: { project: Project; index?: number }) {
  return (
    <div className="card card-hover group flex h-full flex-col justify-between overflow-hidden p-6 hover:-translate-y-1 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[var(--amethyst)] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
      />
      <div className="relative">
        {(typeof index === "number" || project.ongoing) && (
          <div className="mb-4 flex items-center justify-between gap-3">
            {typeof index === "number" ? (
              <p className="stamp">{String(index + 1).padStart(2, "0")} / Project</p>
            ) : (
              <span />
            )}
            {project.ongoing && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cyan)]/40 px-2.5 py-0.5 text-[0.7rem] font-medium uppercase tracking-wider text-[var(--cyan)]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--cyan)] shadow-[0_0_6px_var(--cyan)]" />
                Ongoing
              </span>
            )}
          </div>
        )}
        <h3 className="font-heading text-xl font-bold text-white">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--amethyst-text)]/20 bg-[var(--amethyst)]/20 px-3 py-1 text-xs text-[var(--amethyst-text)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {(project.link || project.github) && (
        <div className="relative mt-7 flex items-center gap-5 text-sm font-medium">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[var(--cyan)] transition-[filter] hover:[filter:drop-shadow(0_0_6px_var(--cyan))]"
            >
              Live site
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="h-3 w-3" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-white"
            >
              <FontAwesomeIcon icon={faGithub} className="h-3.5 w-3.5" />
              Code
            </a>
          )}
        </div>
      )}
    </div>
  );
}
