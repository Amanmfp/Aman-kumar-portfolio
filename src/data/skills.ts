import type { Skill } from "@/types";

export const skills: Skill[] = [
  // Languages
  { name: "JavaScript (ES6+)", category: "languages", level: "expert" },
  { name: "TypeScript", category: "languages", level: "expert" },
  { name: "HTML5 / CSS3", category: "languages", level: "expert" },
  { name: "SQL", category: "languages", level: "proficient" },

  // Frontend
  { name: "React", category: "frontend", level: "expert" },
  { name: "Next.js", category: "frontend", level: "expert" },
  { name: "Redux Toolkit", category: "frontend", level: "expert" },
  { name: "Zustand", category: "frontend", level: "expert" },
  { name: "React Query", category: "frontend", level: "proficient" },
  { name: "Tailwind CSS", category: "frontend", level: "expert" },
  { name: "shadcn/ui", category: "frontend", level: "proficient" },
  { name: "Ant Design", category: "frontend", level: "proficient" },
  { name: "SCSS", category: "frontend", level: "proficient" },
  { name: "i18n", category: "frontend", level: "proficient" },
  { name: "Performance optimization", category: "frontend", level: "expert" },

  // Backend
  { name: "Node.js", category: "backend", level: "proficient" },
  { name: "Express.js", category: "backend", level: "proficient" },
  { name: "REST APIs", category: "backend", level: "expert" },
  { name: "WebSockets / Socket.IO", category: "backend", level: "proficient" },
  { name: "MongoDB", category: "backend", level: "familiar" },
  { name: "MySQL", category: "backend", level: "familiar" },

  // DevOps & Cloud
  { name: "AWS Lambda", category: "devops", level: "proficient" },
  { name: "Amazon S3", category: "devops", level: "proficient" },
  { name: "Amazon Connect", category: "devops", level: "familiar" },
  { name: "Docker", category: "devops", level: "proficient" },
  { name: "Kubernetes", category: "devops", level: "familiar" },
  { name: "CI/CD", category: "devops", level: "proficient" },

  // Tools
  { name: "Git", category: "tools", level: "expert" },
  { name: "Jest", category: "tools", level: "proficient" },
  { name: "React Testing Library", category: "tools", level: "proficient" },
  { name: "Playwright", category: "tools", level: "proficient" },
  { name: "Storybook", category: "tools", level: "proficient" },
  { name: "Vite / Webpack", category: "tools", level: "proficient" },
  { name: "JIRA", category: "tools", level: "proficient" },

  // Other
  { name: "AI-assisted workflows", category: "other", level: "proficient" },
  { name: "Prompt engineering", category: "other", level: "proficient" },
  { name: "Agent-based automation", category: "other", level: "proficient" },
  { name: "Agile / Scrum", category: "other", level: "expert" },
];
