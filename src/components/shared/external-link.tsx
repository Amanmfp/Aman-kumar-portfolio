import * as React from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type ExternalLinkProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
  showIcon?: boolean;
};

export function ExternalLink({
  href,
  className,
  children,
  showIcon = true,
}: ExternalLinkProps) {
  const isInternal = href.startsWith("/") || href.startsWith("#");

  if (isInternal) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex items-center gap-1", className)}
    >
      {children}
      {showIcon ? (
        <ArrowUpRightIcon aria-hidden className="size-3.5 opacity-70" />
      ) : null}
    </a>
  );
}
