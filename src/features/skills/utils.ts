import type { Skill, SkillCategory } from "@/types";

export const skillCategoryOrder: SkillCategory[] = [
  "languages",
  "frontend",
  "backend",
  "devops",
  "tools",
  "other",
];

export const skillCategoryLabels: Record<SkillCategory, string> = {
  languages: "Languages",
  frontend: "Frontend",
  backend: "Backend",
  devops: "DevOps & Cloud",
  tools: "Tools",
  other: "Also",
};

const levelRank: Record<NonNullable<Skill["level"]>, number> = {
  expert: 0,
  proficient: 1,
  familiar: 2,
};

export type SkillGroupData = {
  category: SkillCategory;
  label: string;
  skills: Skill[];
};

/**
 * Groups skills by category in a stable display order, sorting
 * each group by proficiency (expert first) and then by name.
 */
export function groupSkillsByCategory(skills: Skill[]): SkillGroupData[] {
  const buckets = new Map<SkillCategory, Skill[]>();

  for (const skill of skills) {
    const bucket = buckets.get(skill.category) ?? [];
    bucket.push(skill);
    buckets.set(skill.category, bucket);
  }

  return skillCategoryOrder
    .filter((category) => buckets.has(category))
    .map((category) => ({
      category,
      label: skillCategoryLabels[category],
      skills: [...(buckets.get(category) ?? [])].sort((a, b) => {
        const rankA = a.level ? levelRank[a.level] : 3;
        const rankB = b.level ? levelRank[b.level] : 3;
        return rankA - rankB || a.name.localeCompare(b.name);
      }),
    }));
}
