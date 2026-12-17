"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { fadeInUp } from "@/animations";
import { terminalSequence } from "../data";
import { useTerminalTyper } from "../hooks";

type HeroTerminalProps = {
  className?: string;
};

export function HeroTerminal({ className }: HeroTerminalProps) {
  const { lines, done } = useTerminalTyper({ sequence: terminalSequence });

  return (
    <motion.div
      className={cn("w-full", className)}
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      transition={{ delay: 0.15 }}
    >
      <div
        className="panel overflow-hidden shadow-float"
        role="region"
        aria-label="Interactive terminal"
      >
        <div className="flex items-center gap-2 border-b border-border/70 bg-surface-sunken/60 px-4 py-3">
          <span className="size-2.5 rounded-full bg-neutral-700" />
          <span className="size-2.5 rounded-full bg-neutral-700" />
          <span className="size-2.5 rounded-full bg-neutral-700" />
          <span className="ml-2 type-mono type-micro text-muted-foreground normal-case tracking-normal">
            aman@portfolio — zsh
          </span>
        </div>

        <div className="min-h-[22rem] bg-surface-elevated/80 p-5 font-mono text-sm leading-7 sm:min-h-[24rem] sm:p-6">
          <div className="space-y-0.5" aria-live="polite">
            {lines.map((line, index) => {
              if (line.kind === "blank") {
                return <div key={`blank-${index}`} className="h-5" />;
              }

              if (line.kind === "command") {
                return (
                  <p key={`cmd-${index}`} className="text-foreground">
                    <span className="text-brand">$</span>{" "}
                    <span>{line.text}</span>
                    {!line.complete ? (
                      <span className="ml-0.5 inline-block h-4 w-[0.55ch] translate-y-0.5 bg-foreground/80 align-middle animate-pulse" />
                    ) : null}
                  </p>
                );
              }

              if (line.kind === "status") {
                return (
                  <p
                    key={`status-${index}`}
                    className="flex flex-wrap items-center gap-2 pt-1 text-foreground"
                  >
                    <span className="text-muted-foreground">Status:</span>
                    <span className="inline-flex items-center gap-2 rounded-md border border-border/80 bg-background/50 px-2 py-0.5 text-xs">
                      <span className="relative flex size-1.5">
                        <span className="absolute inset-0 animate-ping rounded-full bg-success/60" />
                        <span className="relative size-1.5 rounded-full bg-success" />
                      </span>
                      {line.text}
                    </span>
                  </p>
                );
              }

              return (
                <p key={`out-${index}`} className="text-muted-foreground">
                  {line.text}
                </p>
              );
            })}

            {done ? (
              <p className="text-foreground">
                <span className="text-brand">$</span>{" "}
                <span className="ml-0.5 inline-block h-4 w-[0.55ch] translate-y-0.5 bg-foreground/80 align-middle animate-pulse" />
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
