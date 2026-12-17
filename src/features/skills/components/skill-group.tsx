import type { SkillGroupData } from "../utils";
import { SkillBadge } from "./skill-badge";

type SkillGroupProps = {
  group: SkillGroupData;
};

export function SkillGroup({ group }: SkillGroupProps) {
  const headingId = `skills-${group.category}-heading`;

  return (
    <div
      className="grid gap-4 py-6 md:grid-cols-[11rem_1fr] md:gap-8"
      role="group"
      aria-labelledby={headingId}
    >
      <h3
        id={headingId}
        className="type-label pt-2 text-muted-foreground"
      >
        {group.label}
        <span className="type-mono ml-2 text-muted-foreground/60 normal-case tracking-normal">
          {String(group.skills.length).padStart(2, "0")}
        </span>
      </h3>
      <ul className="cluster-sm">
        {group.skills.map((skill) => (
          <li key={skill.name}>
            <SkillBadge skill={skill} />
          </li>
        ))}
      </ul>
    </div>
  );
}
