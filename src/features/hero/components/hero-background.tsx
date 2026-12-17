"use client";

import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

type HeroBackgroundProps = {
  className?: string;
};

export function HeroBackground({ className }: HeroBackgroundProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <div className="spotlight absolute inset-0 opacity-80" />

      <motion.div
        className="absolute -top-24 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
        animate={
          reduceMotion
            ? undefined
            : { y: [0, 18, 0], opacity: [0.35, 0.5, 0.35] }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 14, repeat: Infinity, ease: "easeInOut" }
        }
      />

      <motion.div
        className="absolute top-1/3 -right-24 size-[28rem] rounded-full bg-foreground/[0.03] blur-3xl"
        animate={reduceMotion ? undefined : { y: [0, -22, 0], x: [0, -10, 0] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 18, repeat: Infinity, ease: "easeInOut" }
        }
      />

      <motion.div
        className="absolute bottom-0 left-[-10%] size-[22rem] rounded-full bg-brand/[0.06] blur-3xl"
        animate={reduceMotion ? undefined : { y: [0, 16, 0] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 16, repeat: Infinity, ease: "easeInOut", delay: 1.2 }
        }
      />

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
