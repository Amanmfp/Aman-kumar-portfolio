import { ArrowUpRightIcon, MailIcon } from "lucide-react";

import { Section } from "@/components/layout";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";
import { SectionHeading, SocialIcon } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { siteConfig, socialLinks } from "@/constants";

import { CopyEmailButton } from "./copy-email-button";

export function ContactSection() {
  const email = siteConfig.links.email.replace(/^mailto:/, "");
  const links = socialLinks.filter((link) => link.icon !== "email");

  return (
    <Section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-14"
    >
      <FadeIn>
        <div className="panel spotlight relative overflow-hidden p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 left-1/2 size-[32rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <div className="stack-lg">
              <SectionHeading
                id="contact-heading"
                eyebrow="Contact"
                title="Let's build something together."
                description="I'm open to senior frontend and full stack roles, and select freelance work. If you have a product to ship or a hard problem to think through, my inbox is open."
              />

              <div className="cluster-md">
                <Button asChild size="lg">
                  <a href={siteConfig.links.email}>
                    <MailIcon data-icon="inline-start" />
                    Say hello
                  </a>
                </Button>
                <CopyEmailButton email={email} />
              </div>

              <p className="type-caption">
                Or write directly to{" "}
                <a
                  href={siteConfig.links.email}
                  className="link-subtle type-mono text-foreground"
                >
                  {email}
                </a>
                . I usually reply within a day or two.
              </p>
            </div>

            <StaggerContainer
              role="list"
              aria-label="Social profiles"
              className="stack-sm lg:pt-8"
            >
              {links.map((link) => (
                <StaggerItem key={link.href} role="listitem">
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="panel-interactive group flex items-center justify-between gap-4 px-4 py-3"
                  >
                    <span className="inline-flex items-center gap-3 text-sm text-foreground">
                      <span className="flex size-8 items-center justify-center rounded-md bg-muted/70 text-muted-foreground transition-colors group-hover:text-foreground">
                        <SocialIcon name={link.icon} />
                      </span>
                      {link.title}
                    </span>
                    <ArrowUpRightIcon
                      aria-hidden
                      className="size-4 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                    />
                  </a>
                </StaggerItem>
              ))}

              <StaggerItem>
                <a
                  href={siteConfig.links.resume}
                  download={siteConfig.resumeDownloadName}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-interactive group flex items-center justify-between gap-4 px-4 py-3"
                >
                  <span className="inline-flex items-center gap-3 text-sm text-foreground">
                    <span className="flex size-8 items-center justify-center rounded-md bg-muted/70 text-muted-foreground transition-colors group-hover:text-foreground">
                      <SocialIcon name="website" />
                    </span>
                    Resume (PDF)
                  </span>
                  <ArrowUpRightIcon
                    aria-hidden
                    className="size-4 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  />
                </a>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
