import { FileTextIcon } from "lucide-react";

import { Section } from "@/components/layout";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/constants";
import { education, experience } from "@/data";

import { EducationCard } from "./education-card";
import { ExperienceItem } from "./experience-item";

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-14"
    >
      <div className="stack-xl">
        <FadeIn>
          <SectionHeading
            id="experience-heading"
            eyebrow="Experience"
            title="Where I've worked."
            description="Four years shipping React and Next.js products — from agency delivery to leading a frontend team."
            action={
              <Button asChild variant="outline">
                <a
                  href={siteConfig.links.resume}
                  download={siteConfig.resumeDownloadName}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileTextIcon data-icon="inline-start" />
                  Download resume
                </a>
              </Button>
            }
          />
        </FadeIn>

        <StaggerContainer
          role="list"
          aria-label="Work history"
          className="flex flex-col gap-10 lg:gap-12"
        >
          {experience.map((item, index) => (
            <StaggerItem key={item.id} role="listitem">
              <ExperienceItem
                item={item}
                isCurrent={!item.endDate || item.endDate === "Present"}
                isLast={index === experience.length - 1}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn>
          <EducationCard items={education} />
        </FadeIn>
      </div>
    </Section>
  );
}
