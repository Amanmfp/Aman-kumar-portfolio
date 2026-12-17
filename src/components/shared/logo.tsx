import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/constants";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "type-body-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80 focus-ring rounded-sm",
        className,
      )}
    >
      {siteConfig.name}
    </Link>
  );
}
