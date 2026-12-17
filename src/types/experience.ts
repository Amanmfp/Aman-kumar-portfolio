export type Experience = {
  id: string;
  company: string;
  role: string;
  location?: string;
  startDate: string;
  endDate?: string | "Present";
  description: string;
  highlights: string[];
  technologies: string[];
  href?: string;
};
