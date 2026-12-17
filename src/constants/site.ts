import type { SiteConfig } from "@/types";

/**
 * Core site identity and SEO defaults.
 */
export const siteConfig: SiteConfig = {
  name: "Aman Kumar",
  title: "Aman Kumar — Full Stack Engineer",
  description:
    "Personal portfolio of Aman Kumar — full stack engineer (React, Next.js, Node.js, TypeScript) with 4 years of experience building scalable, high-performance web applications.",
  url: "https://amankumar.dev",
  ogImage: "/opengraph-image",
  links: {
    github: "https://github.com/Amanmfp",
    linkedin: "https://linkedin.com/in/aman-kumar-4b5605184/",
    email: "mailto:amanmfp025@gmail.com",
    resume: "/resume.pdf",
  },
  /** Filename browsers use when the resume is downloaded. */
  resumeDownloadName: "Aman-Kumar-CV.pdf",
  author: {
    name: "Aman Kumar",
    role: "Full Stack Engineer",
    location: "Bangalore, India",
  },
} as const;
