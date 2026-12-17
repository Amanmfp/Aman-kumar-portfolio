import { ArrowUpRightIcon, MapPinIcon } from "lucide-react";

import { Tag } from "@/components/shared";
import { cn } from "@/lib/utils";
import type { Experience } from "@/types";
import { formatDateRange } from "@/utils";

type ExperienceItemProps = {
  item: Experience;
  isCurrent?: boolean;
  isLast?: boolean;
  className?: string;
};

export function ExperienceItem({
  item,
  isCurrent = false,
  isLast = false,
  className,
}: ExperienceItemProps) {
  const dateRange = formatDateRange(item.startDate, item.endDate);

  return (
    <article
      className={cn(
        "relative grid gap-2 lg:grid-cols-[11rem_1fr] lg:gap-8",
        className,
      )}
      aria-label={`${item.role} at ${item.company}`}
    >
      {/* Desktop date column */}
      <p className="type-caption type-mono hidden pt-1.5 lg:block lg:text-right">
        {dateRange}
      </p>

      <div className="relative pl-7">
        {/* Timeline rail + dot */}
        {!isLast ? (
          <div
            aria-hidden
            className="absolute top-3 -bottom-10 left-[0.3125rem] w-px bg-border-strong lg:-bottom-12"
          />
        ) : null}
        <div className="absolute top-1.5 left-0">
          <TimelineDot active={isCurrent} />
        </div>

        <div className="stack-md">
          <div className="stack-xs">
            {/* Mobile date */}
            <p className="type-caption type-mono lg:hidden">{dateRange}</p>

            <h3 className="type-subhead text-foreground">
              {item.role}
              <span className="text-muted-foreground"> · </span>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-1 rounded-sm text-foreground underline-offset-4 hover:underline"
                >
                  {item.company}
                  <ArrowUpRightIcon
                    aria-hidden
                    className="size-3.5 text-muted-foreground"
                  />
                </a>
              ) : (
                <span>{item.company}</span>
              )}
            </h3>

            <div className="cluster-sm type-caption">
              {item.location ? (
                <span className="inline-flex items-center gap-1">
                  <MapPinIcon aria-hidden className="size-3" />
                  {item.location}
                </span>
              ) : null}
              {isCurrent ? (
                <Tag tone="success" size="sm">
                  <span
                    aria-hidden
                    className="size-1.5 rounded-full bg-success"
                  />
                  Current
                </Tag>
              ) : null}
            </div>
          </div>

          <p className="type-body-sm text-muted-foreground">
            {item.description}
          </p>

          {item.highlights.length > 0 ? (
            <ul className="stack-sm">
              {item.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 type-body-sm text-foreground/90"
                >
                  <span
                    aria-hidden
                    className="mt-[0.6rem] size-1 shrink-0 rounded-full bg-muted-foreground/70"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {item.technologies.length > 0 ? (
            <ul className="cluster-sm pt-1" aria-label="Technologies">
              {item.technologies.map((tech) => (
                <li key={tech}>
                  <Tag size="sm">{tech}</Tag>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function TimelineDot({ active }: { active: boolean }) {
  return (
    <span className="relative flex size-[0.6875rem] items-center justify-center">
      {active ? (
        <span className="absolute inset-0 animate-ping rounded-full bg-brand/40" />
      ) : null}
      <span
        className={cn(
          "relative size-[0.6875rem] rounded-full border-2 border-background ring-1",
          active
            ? "bg-brand ring-brand/50"
            : "bg-muted-foreground/60 ring-border",
        )}
      />
    </span>
  );
}
