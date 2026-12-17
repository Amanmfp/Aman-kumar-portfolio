export const routes = {
  home: "/",
  about: "/#about",
  projects: "/#projects",
  experience: "/#experience",
  skills: "/#skills",
  contact: "/#contact",
  resume: "/resume.pdf",
} as const;

export type AppRoute = (typeof routes)[keyof typeof routes];
