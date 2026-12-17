"use client";

import { AnimatePresence, motion } from "framer-motion";

import { defaultTransition } from "@/animations";
import type { Project } from "@/types";
import { useProjectFilter } from "../hooks";
import { ProjectCard } from "./project-card";
import { ProjectFilter } from "./project-filter";

type ProjectsGridProps = {
  projects: Project[];
};

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  const { tags, activeTag, setActiveTag, filtered } =
    useProjectFilter(projects);

  return (
    <div className="stack-lg">
      {tags.length > 2 ? (
        <ProjectFilter
          tags={tags}
          activeTag={activeTag}
          onChange={setActiveTag}
        />
      ) : null}

      <motion.ul
        layout
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6"
        aria-live="polite"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((project) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={defaultTransition}
              className={project.featured ? "md:col-span-2" : undefined}
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {filtered.length === 0 ? (
        <p className="type-body-sm text-muted-foreground">
          No projects match that filter yet.
        </p>
      ) : null}
    </div>
  );
}
