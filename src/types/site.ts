export type SiteConfig = {
  name: string;
  title: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    github: string;
    linkedin: string;
    twitter?: string;
    email: string;
    resume: string;
  };
  author: {
    name: string;
    role: string;
    location: string;
  };
  /** Filename browsers use when the resume is downloaded. */
  resumeDownloadName: string;
};
