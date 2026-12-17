"use client";

import { useEffect, useState } from "react";

import { usePrefersReducedMotion } from "@/hooks";
import type { TerminalLine } from "../data";

type VisibleLine =
  | { kind: "command"; text: string; complete: boolean }
  | { kind: "output"; text: string }
  | { kind: "blank" }
  | { kind: "status"; text: string };

type UseTerminalTyperOptions = {
  sequence: TerminalLine[];
  charDelayMs?: number;
  lineDelayMs?: number;
  startDelayMs?: number;
};

export function useTerminalTyper({
  sequence,
  charDelayMs = 42,
  lineDelayMs = 280,
  startDelayMs = 400,
}: UseTerminalTyperOptions) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [lines, setLines] = useState<VisibleLine[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setLines(
        sequence.map((item) => {
          if (item.type === "command") {
            return { kind: "command", text: item.text, complete: true };
          }
          if (item.type === "blank") {
            return { kind: "blank" };
          }
          if (item.type === "status") {
            return { kind: "status", text: item.text };
          }
          return { kind: "output", text: item.text };
        }),
      );
      setDone(true);
      return;
    }

    let cancelled = false;
    let timeoutId = 0;

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timeoutId = window.setTimeout(resolve, ms);
      });

    const run = async () => {
      await wait(startDelayMs);
      if (cancelled) return;

      const next: VisibleLine[] = [];

      for (const item of sequence) {
        if (cancelled) return;

        if (item.type === "blank") {
          next.push({ kind: "blank" });
          setLines([...next]);
          await wait(lineDelayMs * 0.5);
          continue;
        }

        if (item.type === "command") {
          next.push({ kind: "command", text: "", complete: false });
          setLines([...next]);

          for (let i = 1; i <= item.text.length; i += 1) {
            if (cancelled) return;
            next[next.length - 1] = {
              kind: "command",
              text: item.text.slice(0, i),
              complete: false,
            };
            setLines([...next]);
            await wait(charDelayMs);
          }

          next[next.length - 1] = {
            kind: "command",
            text: item.text,
            complete: true,
          };
          setLines([...next]);
          await wait(lineDelayMs);
          continue;
        }

        if (item.type === "status") {
          next.push({ kind: "status", text: item.text });
          setLines([...next]);
          await wait(lineDelayMs);
          continue;
        }

        next.push({ kind: "output", text: item.text });
        setLines([...next]);
        await wait(lineDelayMs);
      }

      if (!cancelled) {
        setDone(true);
      }
    };

    void run();

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [
    sequence,
    charDelayMs,
    lineDelayMs,
    startDelayMs,
    prefersReducedMotion,
  ]);

  return { lines, done };
}
