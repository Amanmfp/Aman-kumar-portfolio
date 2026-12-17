import Link from "next/link";
import { ArrowUpIcon } from "lucide-react";

import { Logo, SocialIcon } from "@/components/shared";
import { mainNav, siteConfig, socialLinks } from "@/constants";

import { Container } from "./container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="hairline-t py-12">
      <Container className="stack-xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="stack-sm max-w-sm">
            <Logo />
            <p className="type-body-sm text-muted-foreground">
              {siteConfig.author.role} based in {siteConfig.author.location}.
              Building polished, performant web products.
            </p>
          </div>

          <nav aria-label="Footer" className="stack-sm">
            <p className="type-label text-muted-foreground">Navigate</p>
            <ul className="stack-xs">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-subtle type-body-sm">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="stack-sm">
            <p className="type-label text-muted-foreground">Elsewhere</p>
            <ul className="stack-xs">
              {socialLinks.map((link) => {
                const isMail = link.href.startsWith("mailto:");
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target={isMail ? undefined : "_blank"}
                      rel={isMail ? undefined : "noopener noreferrer"}
                      className="link-subtle inline-flex items-center gap-2 type-body-sm"
                    >
                      <SocialIcon name={link.icon} className="size-3.5" />
                      {link.title}
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={siteConfig.links.resume}
                  download={siteConfig.resumeDownloadName}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-subtle inline-flex items-center gap-2 type-body-sm"
                >
                  <SocialIcon name="website" className="size-3.5" />
                  Resume
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline-t flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="type-caption">
            © {year} {siteConfig.author.name}. Built with Next.js, Tailwind
            CSS, and Framer Motion.
          </p>
          <a
            href="#hero"
            className="link-subtle focus-ring inline-flex items-center gap-1.5 self-start rounded-sm type-caption sm:self-auto"
          >
            Back to top
            <ArrowUpIcon aria-hidden className="size-3.5" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
