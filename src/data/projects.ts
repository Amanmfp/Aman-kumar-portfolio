import type { Project } from "@/types";

/**
 * Portfolio projects data layer.
 * Replace with CMS / MDX later without changing feature components.
 */
export const projects: Project[] = [
  {
    id: "yuvam",
    title: "Yuvam — Clinical & Wellness Platform",
    description:
      "Turborepo-based Next.js ecosystem spanning member, admin, and orchestration apps for clinical journeys, lab booking, and AI-assisted reports.",
    longDescription:
      "Architected a scalable Turborepo frontend across member, admin, and orchestration applications. Engineered milestone-driven clinical journeys, adaptive questionnaires, LLM-powered blood-report analysis over SSE, lab booking, plan generation, and authenticated WebSocket support chat, alongside RBAC administration and Razorpay family/wallet payments. Set quality standards with Playwright E2E, Zod validation, token-refresh guards, Husky, and Storybook.",
    href: "https://yuvamtestuser.v7ai.net/",
    tags: [
      "Next.js",
      "TypeScript",
      "Turborepo",
      "Zustand",
      "TanStack Query",
      "Material UI",
      "Tailwind CSS",
      "Playwright",
      "WebSocket",
      "Razorpay",
    ],
    status: "shipped",
    featured: true,
    year: 2026,
  },
  {
    id: "campus-interview",
    title: "Campus Interview — Career Matchmaking",
    description:
      "Career matchmaking platform connecting 5,000+ students with 200+ companies, with real-time student–recruiter chat.",
    longDescription:
      "Engineered a matchmaking platform that cut manual placement coordination by 40%. Added real-time student–recruiter communication over WebSockets, reducing response time from hours to seconds, and built high-performance API integrations with advanced filtering that improved job-search accuracy by 30%. Covered with Jest and React Testing Library.",
    href: "https://campusinterview.ch/",
    tags: ["React", "TypeScript", "Tailwind CSS", "Zustand", "WebSockets", "Jest"],
    status: "shipped",
    featured: true,
    year: 2025,
  },
  {
    id: "rvin",
    title: "Rvin — Omnichannel Support & AI Platform",
    description:
      "Bilingual (English + Arabic) smart ticketing and AI chatbot platform that converts Gmail, Instagram, and WhatsApp messages into merchant tickets.",
    href: "https://rvin.sa/",
    tags: ["React", "Tailwind CSS", "Zustand", "React Query", "i18n", "Webhooks"],
    status: "shipped",
    year: 2025,
  },
  {
    id: "medace",
    title: "Medace — Medical E-Learning",
    description:
      "Subscription-based e-learning platform for 10,000+ Australian medical students with digital textbooks, revision capsules, and quizzes.",
    href: "https://medace.co/",
    tags: ["React", "Tailwind CSS", "Redux", "Stripe", "CMS"],
    status: "shipped",
    year: 2024,
  },
  {
    id: "synkdup",
    title: "Synkdup — Referral-Based Hiring",
    description:
      "Referral-driven job marketplace with dynamic search, advanced filtering, referral tracking, and automated reward notifications.",
    href: "https://synkdup.com/",
    tags: ["React", "Redux", "Bootstrap", "REST APIs"],
    status: "shipped",
    year: 2023,
  },
  {
    id: "loffre",
    title: "Loffre — B2B Marketplace & Jobs",
    description:
      "Took over a partially built product and reworked the frontend; shipped chat, job listings, selling, global search, and subscription payments.",
    href: "https://loffre.ma/",
    tags: ["React", "Redux", "REST APIs", "Payments"],
    status: "shipped",
    year: 2022,
  },
];
