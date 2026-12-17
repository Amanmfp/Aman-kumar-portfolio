"use client";

import Link from "next/link";
import { ArrowUpRightIcon, FileTextIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared";
import { siteConfig } from "@/constants";
import { cn } from "@/lib/utils";

type NavActionsProps = {
  resumeHref: string;
  contactHref: string;
  className?: string;
  compact?: boolean;
  onNavigate?: () => void;
};

export function NavActions({
  resumeHref,
  contactHref,
  className,
  compact = false,
  onNavigate,
}: NavActionsProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <ThemeToggle />
      <Button
        asChild
        variant="ghost"
        size={compact ? "sm" : "default"}
        className="hidden sm:inline-flex"
      >
        <a
          href={resumeHref}
          download={siteConfig.resumeDownloadName}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
        >
          <FileTextIcon data-icon="inline-start" />
          Resume
          <ArrowUpRightIcon data-icon="inline-end" className="opacity-60" />
        </a>
      </Button>
      <Button asChild size={compact ? "sm" : "default"}>
        <Link href={contactHref} onClick={onNavigate}>
          Contact
        </Link>
      </Button>
    </div>
  );
}
