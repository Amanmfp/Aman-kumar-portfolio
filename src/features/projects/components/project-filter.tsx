"use client";

import { motion } from "framer-motion";

import { springTransition } from "@/animations";
import { cn } from "@/lib/utils";

type ProjectFilterProps = {
  tags: string[];
  activeTag: string;
  onChange: (tag: string) => void;
  className?: string;
};

export function ProjectFilter({
  tags,
  activeTag,
  onChange,
  className,
}: ProjectFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects by technology"
      className={cn("-mx-1 flex flex-wrap gap-1", className)}
    >
      {tags.map((tag) => {
        const isActive = tag === activeTag;
        return (
          <button
            key={tag}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tag)}
            className={cn(
              "focus-ring relative h-8 rounded-md px-3 text-sm transition-colors",
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {isActive ? (
              <motion.span
                layoutId="project-filter-pill"
                className="absolute inset-0 rounded-md bg-muted/80"
                transition={springTransition}
              />
            ) : null}
            <span className="relative z-10">{tag}</span>
          </button>
        );
      })}
    </div>
  );
}
