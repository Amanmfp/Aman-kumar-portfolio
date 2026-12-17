import * as React from "react";

import { Container } from "./container";
import { cn } from "@/lib/utils";

type SectionProps = React.ComponentProps<"section"> & {
  id?: string;
  contained?: boolean;
  containerSize?: React.ComponentProps<typeof Container>["size"];
  spacing?: "sm" | "md" | "lg";
};

const spacingClass = {
  sm: "section-y-sm",
  md: "section-y",
  lg: "section-y-lg",
} as const;

export function Section({
  id,
  className,
  contained = true,
  containerSize = "content",
  spacing = "md",
  children,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative", spacingClass[spacing], className)}
      {...props}
    >
      {contained ? (
        <Container size={containerSize}>{children}</Container>
      ) : (
        children
      )}
    </section>
  );
}
