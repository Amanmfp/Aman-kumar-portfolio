import { cn } from "@/lib/utils";
import type { Skill } from "@/types";

type SkillBadgeProps = {
  skill: Skill;
  className?: string;
};

const levelLabel: Record<NonNullable<Skill["level"]>, string> = {
  expert: "Expert",
  proficient: "Proficient",
  familiar: "Familiar",
};

const levelDots: Record<NonNullable<Skill["level"]>, number> = {
  expert: 3,
  proficient: 2,
  familiar: 1,
};

export function SkillBadge({ skill, className }: SkillBadgeProps) {
  const dots = skill.level ? levelDots[skill.level] : 0;

  return (
    <span
      className={cn(
        "hairline inline-flex h-8 items-center gap-2 rounded-md bg-surface-elevated px-3 text-sm text-foreground transition-colors hover:border-border-strong",
        className,
      )}
      title={skill.level ? `${skill.name} — ${levelLabel[skill.level]}` : skill.name}
    >
      {skill.name}
      {skill.level ? (
        <span
          className="flex items-center gap-0.5"
          aria-label={levelLabel[skill.level]}
          role="img"
        >
          {Array.from({ length: 3 }, (_, index) => (
            <span
              key={index}
              aria-hidden
              className={cn(
                "size-1 rounded-full",
                index < dots ? "bg-brand" : "bg-border-strong",
              )}
            />
          ))}
        </span>
      ) : null}
    </span>
  );
}
