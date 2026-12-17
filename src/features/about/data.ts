export const aboutContent = {
  eyebrow: "About",
  title: "Frontend-led full stack engineer who ships complete products.",
  description:
    "Four years building scalable, high-performance web applications with React, Next.js, Node.js, and TypeScript.",
  portrait: {
    src: "/images/aman-kumar.jpg",
    alt: "Portrait of Aman Kumar",
    width: 800,
    height: 800,
  },
  paragraphs: [
    "I'm a full stack developer (React + Node) based in Bangalore. I've spent the last four years turning Figma designs and product requirements into production-ready React and Next.js applications for healthcare, hiring, e-learning, and customer-support platforms.",
    "My focus is reusable component architecture, performance (code splitting, virtualization, caching, Core Web Vitals), and responsive UI that holds up across devices and browsers. On the backend I work with Node.js and Express, REST APIs, and AWS services like S3 and Lambda for serverless workflows and CI/CD.",
    "Today I lead the frontend team at V7AI Solutions — setting technical direction, reviewing code, mentoring engineers, and driving releases from development to production. I'm also actively using AI-assisted workflows and agent-based automation to speed up delivery.",
  ],
  facts: [
    { label: "Based in", value: "Bangalore, India" },
    { label: "Experience", value: "4 years" },
    { label: "Focus", value: "React, Next.js, performance" },
    { label: "Education", value: "B.Tech CSE, NCE (2018–2022)" },
  ],
  currently: [
    "Leading the frontend team at V7AI Solutions",
    "Building Yuvam, a clinical & wellness platform on Next.js + Turborepo",
    "Exploring AI-assisted workflows and agent-based automation",
  ],
} as const;
