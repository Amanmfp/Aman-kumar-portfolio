import { siteConfig } from "@/constants";
import { experience, skills } from "@/data";

export function personJsonLd() {
  const currentRole = experience.find(
    (item) => !item.endDate || item.endDate === "Present",
  );

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.author.name,
    jobTitle: siteConfig.author.role,
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin].filter(
      Boolean,
    ),
    email: siteConfig.links.email.replace(/^mailto:/, ""),
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.author.location,
    },
    knowsAbout: skills.map((skill) => skill.name),
    ...(currentRole
      ? {
          worksFor: {
            "@type": "Organization",
            name: currentRole.company,
            ...(currentRole.href ? { url: currentRole.href } : {}),
          },
        }
      : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    author: {
      "@type": "Person",
      name: siteConfig.author.name,
      url: siteConfig.url,
    },
  };
}
