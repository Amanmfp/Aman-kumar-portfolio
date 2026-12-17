import { Section } from "@/components/layout";
import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/shared";
import { projects } from "@/data";

import { ProjectsGrid } from "./projects-grid";

export function ProjectsSection() {
  return (
    <Section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-14"
    >
      <div className="stack-xl">
        <FadeIn>
          <SectionHeading
            id="projects-heading"
            eyebrow="Projects"
            title="Things I've built."
            description="A selection of products, tools, and experiments. Filter by technology to see what I've shipped with each."
          />
        </FadeIn>

        <FadeIn delay={0.05}>
          <ProjectsGrid projects={projects} />
        </FadeIn>
      </div>
    </Section>
  );
}
