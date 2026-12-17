"use client";

import { useEffect, useRef, useState } from "react";

type ScrollDirection = "up" | "down" | null;

type UseScrollDirectionOptions = {
  /** Pixels before we treat the page as scrolled. */
  threshold?: number;
  /** Minimum delta before direction flips (reduces jitter). */
  delta?: number;
};

type UseScrollDirectionResult = {
  direction: ScrollDirection;
  isScrolled: boolean;
  isVisible: boolean;
  y: number;
};

export function useScrollDirection({
  threshold = 16,
  delta = 6,
}: UseScrollDirectionOptions = {}): UseScrollDirectionResult {
  const [direction, setDirection] = useState<ScrollDirection>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [y, setY] = useState(0);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const diff = currentY - lastY.current;

      setY(currentY);
      setIsScrolled(currentY > threshold);

      if (currentY <= threshold) {
        setDirection(null);
        setIsVisible(true);
        lastY.current = currentY;
        return;
      }

      if (Math.abs(diff) < delta) {
        return;
      }

      const nextDirection: ScrollDirection = diff > 0 ? "down" : "up";
      setDirection(nextDirection);
      setIsVisible(nextDirection !== "down");
      lastY.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [delta, threshold]);

  return { direction, isScrolled, isVisible, y };
}
