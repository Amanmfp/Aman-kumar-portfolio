"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRightIcon,
  FileTextIcon,
  MenuIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/constants";
import { getHashId } from "@/hooks";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";
import { defaultTransition, staggerContainer, staggerItem } from "@/animations";

type MobileNavProps = {
  items: NavItem[];
  activeId: string | null;
  resumeHref: string;
  contactHref: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function MobileNav({
  items,
  activeId,
  resumeHref,
  contactHref,
  open,
  onOpenChange,
}: MobileNavProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Open navigation menu"
        >
          <MenuIcon className="size-4" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full max-w-sm border-border/60 bg-background/95 backdrop-blur-xl"
      >
        <SheetHeader className="border-b border-border/60 pb-4">
          <SheetTitle className="text-left">Menu</SheetTitle>
          <SheetDescription className="text-left">
            Navigate the portfolio
          </SheetDescription>
        </SheetHeader>

        <AnimatePresence mode="wait">
          {open ? (
            <motion.nav
              key="mobile-nav"
              aria-label="Mobile"
              className="flex flex-1 flex-col px-2"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <ul className="flex flex-col gap-1 py-4">
                {items.map((item) => {
                  const sectionId = getHashId(item.href);
                  const isActive = Boolean(
                    sectionId && sectionId === activeId,
                  );

                  return (
                    <motion.li key={item.href} variants={staggerItem}>
                      <SheetClose asChild>
                        <Link
                          href={item.href}
                          aria-current={isActive ? "true" : undefined}
                          className={cn(
                            "relative flex items-center rounded-lg px-3 py-3 text-base transition-colors",
                            isActive
                              ? "bg-muted text-foreground"
                              : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                          )}
                        >
                          {isActive ? (
                            <motion.span
                              layoutId="mobile-nav-active"
                              className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-brand"
                              transition={defaultTransition}
                            />
                          ) : null}
                          <span className="pl-2">{item.title}</span>
                        </Link>
                      </SheetClose>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                variants={staggerItem}
                className="mt-auto flex flex-col gap-3 border-t border-border/60 p-4"
              >
                <SheetClose asChild>
                  <Button asChild variant="outline" className="w-full justify-between">
                    <a
                      href={resumeHref}
                      download={siteConfig.resumeDownloadName}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="inline-flex items-center gap-2">
                        <FileTextIcon className="size-4" />
                        Resume
                      </span>
                      <ArrowUpRightIcon className="size-4 opacity-60" />
                    </a>
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button asChild className="w-full">
                    <Link href={contactHref}>Contact</Link>
                  </Button>
                </SheetClose>
              </motion.div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </SheetContent>
    </Sheet>
  );
}
