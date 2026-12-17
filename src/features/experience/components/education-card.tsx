import { GraduationCapIcon } from "lucide-react";

import { Tag } from "@/components/shared";
import type { Education } from "@/types";

type EducationCardProps = {
  items: Education[];
};

export function EducationCard({ items }: EducationCardProps) {
  if (items.length === 0) return null;

  return (
    <div className="panel p-6 sm:p-8">
      <p className="type-label mb-5 inline-flex items-center gap-1.5 text-muted-foreground">
        <GraduationCapIcon aria-hidden className="size-3.5 text-brand" />
        Education
      </p>

      <ul className="stack-lg">
        {items.map((item) => (
          <li
            key={item.id}
            className="grid gap-2 lg:grid-cols-[11rem_1fr] lg:gap-8"
          >
            <p className="type-caption type-mono lg:pt-1.5 lg:text-right">
              {item.startYear} — {item.endYear}
            </p>
            <div className="stack-xs">
              <h3 className="type-subhead text-foreground">
                {item.degree}
                {item.field ? (
                  <>
                    <span className="text-muted-foreground"> in </span>
                    {item.field}
                  </>
                ) : null}
              </h3>
              <p className="type-body-sm text-muted-foreground">
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-subtle underline-offset-4 hover:underline"
                  >
                    {item.institution}
                  </a>
                ) : (
                  item.institution
                )}
              </p>
              {item.grade ? (
                <div className="pt-1">
                  <Tag tone="brand" size="sm">
                    {item.grade}
                  </Tag>
                </div>
              ) : null}
              {item.details?.length ? (
                <ul className="stack-xs pt-1">
                  {item.details.map((detail) => (
                    <li
                      key={detail}
                      className="type-body-sm text-muted-foreground"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
