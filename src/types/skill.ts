export type SkillCategory =
  | "languages"
  | "frontend"
  | "backend"
  | "devops"
  | "tools"
  | "other";

export type Skill = {
  name: string;
  category: SkillCategory;
  level?: "familiar" | "proficient" | "expert";
};
