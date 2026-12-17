import { Section } from "@/components/layout";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/shared";
import { skills } from "@/data";

import { groupSkillsByCategory } from "../utils";
import { SkillGroup } from "./skill-group";

export function SkillsSection() {
  const groups = groupSkillsByCategory(skills);

  return (
    <Section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-14"
    >
      <div className="stack-xl">
        <FadeIn>
          <SectionHeading
            id="skills-heading"
            eyebrow="Skills"
            title="Tools I reach for."
            description="Grouped by where they sit in the stack. Dots indicate depth: three for daily-driver expertise, one for working familiarity."
          />
        </FadeIn>

        <StaggerContainer className="panel divide-y divide-border px-6 sm:px-8">
          {groups.map((group) => (
            <StaggerItem key={group.category}>
              <SkillGroup group={group} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </Section>
  );
}
