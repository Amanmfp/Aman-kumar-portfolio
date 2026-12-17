"use client";

import { useMemo, useState } from "react";

import type { Project } from "@/types";

export const ALL_TAG = "All";

const statusRank: Record<Project["status"], number> = {
  shipped: 0,
  "in-progress": 1,
  archived: 2,
};

export function sortProjects(list: Project[]) {
  return [...list].sort((a, b) => {
    if (Boolean(a.featured) !== Boolean(b.featured)) {
      return a.featured ? -1 : 1;
    }
    if (a.year !== b.year) return b.year - a.year;
    return statusRank[a.status] - statusRank[b.status];
  });
}

export function useProjectFilter(projects: Project[]) {
  const [activeTag, setActiveTag] = useState<string>(ALL_TAG);

  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
      for (const tag of project.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    // Only surface tags shared by multiple projects; single-use tags
    // still appear on their cards but would make the filter bar noisy.
    const minCount = projects.length >= 4 ? 2 : 1;
    return [
      ALL_TAG,
      ...[...counts.entries()]
        .filter(([, count]) => count >= minCount)
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .map(([tag]) => tag),
    ];
  }, [projects]);

  const filtered = useMemo(() => {
    const sorted = sortProjects(projects);
    if (activeTag === ALL_TAG) return sorted;
    return sorted.filter((project) => project.tags.includes(activeTag));
  }, [projects, activeTag]);

  return { activeTag, setActiveTag, tags, filtered };
}
