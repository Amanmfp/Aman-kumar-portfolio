/**
 * Design-system constants mirrored for JS (hooks, media queries, layout math).
 * Keep values in sync with `src/styles/theme.css`.
 */

export const breakpoints = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export type Breakpoint = keyof typeof breakpoints;

export const mediaQueries = {
  xs: `(min-width: ${breakpoints.xs}px)`,
  sm: `(min-width: ${breakpoints.sm}px)`,
  md: `(min-width: ${breakpoints.md}px)`,
  lg: `(min-width: ${breakpoints.lg}px)`,
  xl: `(min-width: ${breakpoints.xl}px)`,
  "2xl": `(min-width: ${breakpoints["2xl"]}px)`,
  reducedMotion: "(prefers-reduced-motion: reduce)",
  hover: "(hover: hover) and (pointer: fine)",
} as const;

export const containers = {
  prose: "42rem",
  narrow: "48rem",
  content: "72rem",
  wide: "80rem",
  ultrawide: "90rem",
} as const;

export const spacing = {
  gutter: {
    base: "1.5rem",
    sm: "2rem",
    lg: "2.5rem",
  },
  section: {
    base: "6rem",
    sm: "7rem",
    lg: "8rem",
  },
  header: "3.5rem",
} as const;

export const radii = {
  none: "0",
  xs: "0.25rem",
  sm: "0.375rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
  "2xl": "1.25rem",
  "3xl": "1.5rem",
  pill: "9999px",
} as const;

export const typography = {
  display: "type-display",
  title: "type-title",
  headline: "type-headline",
  subhead: "type-subhead",
  bodyLg: "type-body-lg",
  body: "type-body",
  bodySm: "type-body-sm",
  caption: "type-caption",
  label: "type-label",
  micro: "type-micro",
} as const;

export const zIndex = {
  base: 0,
  dropdown: 20,
  sticky: 40,
  header: 50,
  overlay: 60,
  modal: 70,
  toast: 80,
  max: 999,
} as const;
