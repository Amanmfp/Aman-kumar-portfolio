"use client";

import { useMediaQuery } from "./use-media-query";
import { mediaQueries, type Breakpoint } from "@/constants";

export function useBreakpoint(breakpoint: Breakpoint) {
  return useMediaQuery(mediaQueries[breakpoint]);
}
