import { ArrowUpRightIcon } from "lucide-react";

import { SocialIcon, Tag } from "@/components/shared";
import { cn } from "@/lib/utils";
import type { Project, ProjectStatus } from "@/types";
import { formatYear } from "@/utils";

type ProjectCardProps = {
  project: Project;
  className?: string;
};

const statusMeta: Record<
  ProjectStatus,
  { label: string; tone: "success" | "warning" | "neutral" }
> = {
  shipped: { label: "Shipped", tone: "success" },
  "in-progress": { label: "In progress", tone: "warning" },
  archived: { label: "Archived", tone: "neutral" },
};

export function ProjectCard({ project, className }: ProjectCardProps) {
  const status = statusMeta[project.status];
  const primaryHref = project.href ?? project.repo;

  return (
    <article
      className={cn(
        "panel-interactive group relative flex h-full flex-col gap-5 p-6",
        project.featured ? "lg:p-8" : undefined,
        className,
      )}
    >
      <header className="flex items-start justify-between gap-4">
        <div className="stack-xs min-w-0">
          <div className="cluster-sm">
            <Tag tone={status.tone} size="sm">
              <span
                aria-hidden
                className={cn(
                  "size-1.5 rounded-full",
                  status.tone === "success"
                    ? "bg-success"
                    : status.tone === "warning"
                      ? "bg-warning"
                      : "bg-muted-foreground",
                )}
              />
              {status.label}
            </Tag>
            <span className="type-caption type-mono">
              {formatYear(project.year)}
            </span>
          </div>
          <h3
            className={cn(
              "text-foreground",
              project.featured ? "type-headline" : "type-subhead",
            )}
          >
            {primaryHref ? (
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring rounded-sm after:absolute after:inset-0 after:rounded-[inherit]"
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
        </div>

        {primaryHref ? (
          <a
            href={primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
            className="relative z-10 inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-all duration-300 hover:bg-muted hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground focus-ring"
          >
            <ArrowUpRightIcon aria-hidden className="size-5" />
          </a>
        ) : (
          <ArrowUpRightIcon
            aria-hidden
            className="size-5 shrink-0 text-muted-foreground"
          />
        )}
      </header>

      <p
        className={cn(
          "pointer-events-none text-muted-foreground",
          project.featured ? "type-body max-w-2xl" : "type-body-sm",
        )}
      >
        {project.featured && project.longDescription
          ? project.longDescription
          : project.description}
      </p>

      <footer className="relative z-10 mt-auto flex flex-wrap items-end justify-between gap-4">
        <ul className="cluster-sm pointer-events-none" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Tag size="sm">{tag}</Tag>
            </li>
          ))}
        </ul>

        {project.repo && project.href ? (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} source on GitHub`}
            className="focus-ring inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <SocialIcon name="github" />
          </a>
        ) : null}
      </footer>
    </article>
  );
}
