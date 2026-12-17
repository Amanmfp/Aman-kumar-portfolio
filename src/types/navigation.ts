export type NavItem = {
  title: string;
  href: string;
  description?: string;
  external?: boolean;
  disabled?: boolean;
};

export type SocialLink = {
  title: string;
  href: string;
  icon: "github" | "linkedin" | "twitter" | "email" | "website";
};
