import * as React from "react";

import { cn } from "@/lib/utils";

type TagProps = React.ComponentProps<"span"> & {
  tone?: "neutral" | "brand" | "success" | "warning";
  size?: "sm" | "md";
};

const toneClass = {
  neutral: "border-border bg-surface-sunken/60 text-muted-foreground",
  brand: "border-brand/30 bg-brand/10 text-brand",
  success: "border-success/30 bg-success/10 text-success",
  warning: "border-warning/30 bg-warning/10 text-warning",
} as const;

const sizeClass = {
  sm: "h-5 px-1.5 text-[0.6875rem]",
  md: "h-6 px-2 text-xs",
} as const;

export function Tag({
  tone = "neutral",
  size = "md",
  className,
  ...props
}: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-md border font-medium leading-none",
        toneClass[tone],
        sizeClass[size],
        className,
      )}
      {...props}
    />
  );
}
