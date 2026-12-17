import * as React from "react";

import { cn } from "@/lib/utils";

type ContainerSize = "prose" | "narrow" | "content" | "wide" | "ultrawide" | "full";

type ContainerProps = React.ComponentProps<"div"> & {
  as?: "div" | "section" | "main" | "header" | "footer";
  size?: ContainerSize;
};

const sizeClass: Record<ContainerSize, string> = {
  prose: "container-prose",
  narrow: "container-narrow",
  content: "container-content",
  wide: "container-wide",
  ultrawide: "container-ultrawide",
  full: "container-full",
};

export function Container({
  as: Comp = "div",
  size = "content",
  className,
  ...props
}: ContainerProps) {
  return <Comp className={cn(sizeClass[size], className)} {...props} />;
}
