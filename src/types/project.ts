export type ProjectStatus = "shipped" | "in-progress" | "archived";

export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  href?: string;
  repo?: string;
  image?: string;
  tags: string[];
  status: ProjectStatus;
  featured?: boolean;
  year: number;
};
