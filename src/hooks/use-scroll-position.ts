"use client";

import { useEffect, useState } from "react";

type ScrollPosition = {
  x: number;
  y: number;
};

export function useScrollPosition() {
  const [position, setPosition] = useState<ScrollPosition>({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      setPosition({ x: window.scrollX, y: window.scrollY });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return position;
}
