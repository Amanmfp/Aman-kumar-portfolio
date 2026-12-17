import type { NavItem, SocialLink } from "@/types";
import { siteConfig } from "./site";

export const mainNav: NavItem[] = [
  { title: "About", href: "/#about" },
  { title: "Projects", href: "/#projects" },
  { title: "Experience", href: "/#experience" },
  { title: "Skills", href: "/#skills" },
  { title: "Contact", href: "/#contact" },
];

export const socialLinks: SocialLink[] = [
  { title: "GitHub", href: siteConfig.links.github, icon: "github" },
  { title: "LinkedIn", href: siteConfig.links.linkedin, icon: "linkedin" },
  { title: "Email", href: siteConfig.links.email, icon: "email" },
];
