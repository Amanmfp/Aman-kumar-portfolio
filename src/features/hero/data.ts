export const heroContent = {
  name: "Aman Kumar",
  title: "Full Stack Engineer",
  description:
    "I build scalable, high-performance web applications with React, Next.js, Node.js, and TypeScript — with a focus on reusable architecture, performance, and responsive UI.",
  primaryCta: {
    label: "View projects",
    href: "/#projects",
  },
  secondaryCta: {
    label: "Get in touch",
    href: "/#contact",
  },
} as const;

export const terminalSequence = [
  { type: "command" as const, text: "whoami" },
  { type: "output" as const, text: "Aman Kumar — Full Stack Engineer" },
  { type: "output" as const, text: "Bangalore, India · 4 yrs experience" },
  { type: "blank" as const },
  { type: "command" as const, text: "cat stack.txt" },
  { type: "output" as const, text: "React · Next.js · TypeScript" },
  { type: "output" as const, text: "Node.js · Express · AWS Lambda" },
  { type: "output" as const, text: "Zustand · React Query · Tailwind" },
  { type: "blank" as const },
  { type: "status" as const, text: "Available for opportunities" },
];

export type TerminalLine = (typeof terminalSequence)[number];
