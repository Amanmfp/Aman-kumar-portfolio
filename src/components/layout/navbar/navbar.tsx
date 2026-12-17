"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

import { Container } from "@/components/layout/container";
import { Logo, ThemeToggle } from "@/components/shared";
import { mainNav, siteConfig } from "@/constants";
import {
  getSectionIdsFromHrefs,
  useActiveSection,
  useScrollDirection,
} from "@/hooks";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";
import { easeOutExpo } from "@/animations";

import { MobileNav } from "./mobile-nav";
import { NavActions } from "./nav-actions";
import { NavLinks } from "./nav-links";

export type NavbarProps = {
  items?: NavItem[];
  resumeHref?: string;
  contactHref?: string;
  logo?: React.ReactNode;
  className?: string;
  /** Scroll distance before blur / chrome activate. */
  scrollThreshold?: number;
  /** Sticky header offset used for active-section detection. */
  sectionOffset?: number;
};

export function Navbar({
  items = mainNav,
  resumeHref = siteConfig.links.resume,
  contactHref = "/#contact",
  logo,
  className,
  scrollThreshold = 12,
  sectionOffset = 96,
}: NavbarProps) {
  const reduceMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { isScrolled, isVisible } = useScrollDirection({
    threshold: scrollThreshold,
  });

  const sectionIds = React.useMemo(
    () => getSectionIdsFromHrefs(items.map((item) => item.href)),
    [items],
  );
  const activeId = useActiveSection({
    sectionIds,
    offset: sectionOffset,
  });

  React.useEffect(() => {
    if (!isVisible && mobileOpen) {
      setMobileOpen(false);
    }
  }, [isVisible, mobileOpen]);

  const motionTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.35, ease: easeOutExpo };

  return (
    <motion.header
      role="banner"
      className={cn("fixed inset-x-0 top-0 z-50", className)}
      initial={false}
      animate={{
        y: isVisible || mobileOpen ? 0 : "-100%",
      }}
      transition={motionTransition}
    >
      <div className="relative border-b border-transparent">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 border-b border-border/80 bg-background/70 shadow-xs backdrop-blur-xl backdrop-saturate-150"
          initial={false}
          animate={{ opacity: isScrolled ? 1 : 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.28, ease: easeOutExpo }
          }
        />

        <Container className="relative flex h-14 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-8">
            {logo ?? <Logo />}
            <NavLinks
              items={items}
              activeId={activeId}
              className="hidden md:flex"
            />
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <NavActions
              resumeHref={resumeHref}
              contactHref={contactHref}
              className="hidden md:flex"
            />
            <div className="flex items-center gap-1 md:hidden">
              <ThemeToggle />
              <MobileNav
                items={items}
                activeId={activeId}
                resumeHref={resumeHref}
                contactHref={contactHref}
                open={mobileOpen}
                onOpenChange={setMobileOpen}
              />
            </div>
          </div>
        </Container>
      </div>
    </motion.header>
  );
}
