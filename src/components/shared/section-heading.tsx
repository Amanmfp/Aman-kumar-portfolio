import * as React from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Small uppercase label rendered above the title. */
  eyebrow?: string;
  title: string;
  description?: string;
  /** Id applied to the heading for `aria-labelledby` on the parent section. */
  id?: string;
  align?: "start" | "center";
  className?: string;
  /** Optional slot rendered beside the heading on large screens (e.g. a link). */
  action?: React.ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = "start",
  className,
  action,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        action ? "lg:flex-row lg:items-end lg:justify-between" : undefined,
        className,
      )}
    >
      <div
        className={cn(
          "stack-sm max-w-2xl",
          align === "center" ? "mx-auto items-center text-center" : undefined,
        )}
      >
        {eyebrow ? (
          <p className="type-label type-mono text-brand">{eyebrow}</p>
        ) : null}
        <h2 id={id} className="type-title-fluid text-foreground">
          {title}
        </h2>
        {description ? (
          <p className="type-body-lg text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
