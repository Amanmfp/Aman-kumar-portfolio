import Image from "next/image";
import { MapPinIcon, SparklesIcon } from "lucide-react";

import { Section } from "@/components/layout";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/shared";
import { aboutContent } from "../data";

export function AboutSection() {
  return (
    <Section id="about" aria-labelledby="about-heading" className="scroll-mt-14">
      <div className="grid-split">
        <div className="stack-xl">
          <FadeIn>
            <SectionHeading
              id="about-heading"
              eyebrow={aboutContent.eyebrow}
              title={aboutContent.title}
              description={aboutContent.description}
            />
          </FadeIn>

          <StaggerContainer className="stack-md max-w-prose">
            {aboutContent.paragraphs.map((paragraph) => (
              <StaggerItem key={paragraph.slice(0, 24)}>
                <p className="type-body text-muted-foreground">{paragraph}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        <FadeIn delay={0.1} className="stack-md lg:pt-2">
          {/* Portrait — centered in the right column, balanced width */}
          <figure className="mx-auto w-full max-w-[18rem] lg:max-w-[20rem]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-surface-sunken shadow-sm">
              <Image
                src={aboutContent.portrait.src}
                alt={aboutContent.portrait.alt}
                width={aboutContent.portrait.width}
                height={aboutContent.portrait.height}
                className="size-full object-cover object-[center_15%]"
                sizes="(min-width: 1024px) 20rem, 18rem"
                priority={false}
              />
            </div>
            <figcaption className="sr-only">
              {aboutContent.portrait.alt}
            </figcaption>
          </figure>

          <div className="panel p-5 sm:p-6">
            <dl className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              {aboutContent.facts.map((fact) => (
                <div key={fact.label} className="stack-xs">
                  <dt className="type-label text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="type-body-sm font-medium text-foreground">
                    {fact.label === "Based in" ? (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPinIcon
                          aria-hidden
                          className="size-3.5 text-muted-foreground"
                        />
                        {fact.value}
                      </span>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="panel p-5 sm:p-6">
            <p className="type-label mb-4 inline-flex items-center gap-1.5 text-muted-foreground">
              <SparklesIcon aria-hidden className="size-3.5 text-brand" />
              Currently
            </p>
            <ul className="stack-sm">
              {aboutContent.currently.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 type-body-sm text-foreground"
                >
                  <span
                    aria-hidden
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
