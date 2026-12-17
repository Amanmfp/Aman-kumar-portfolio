"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { getHashId } from "@/hooks";
import type { NavItem } from "@/types";
import { springTransition } from "@/animations";

type NavLinksProps = {
  items: NavItem[];
  activeId: string | null;
  className?: string;
  onNavigate?: () => void;
};

export function NavLinks({
  items,
  activeId,
  className,
  onNavigate,
}: NavLinksProps) {
  return (
    <nav aria-label="Primary" className={cn("flex items-center", className)}>
      <ul className="flex items-center gap-1">
        {items.map((item) => {
          const sectionId = getHashId(item.href);
          const isActive = Boolean(sectionId && sectionId === activeId);

          return (
            <li key={item.href} className="relative">
              <Link
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                onClick={onNavigate}
                className={cn(
                  "relative inline-flex h-8 items-center rounded-md px-3 text-sm transition-colors",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-md bg-muted/80"
                    transition={springTransition}
                  />
                ) : null}
                <span className="relative z-10">{item.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
