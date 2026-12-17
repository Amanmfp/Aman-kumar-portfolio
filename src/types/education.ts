export type Education = {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  startYear: number;
  endYear: number;
  grade?: string;
  details?: string[];
  href?: string;
};
