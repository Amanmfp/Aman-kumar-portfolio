/**
 * Design system documentation / quick reference.
 *
 * Tokens live in:
 * - styles/tokens.css   → raw CSS variables (palette, semantic, motion)
 * - styles/theme.css    → Tailwind @theme bridge (utilities like bg-brand)
 * - styles/utilities.css → compositional @utility classes
 * - constants/design-system.ts → JS mirrors (breakpoints, media queries)
 *
 * Visual direction: Linear × Vercel — dark-first, hairline borders,
 * tight type, soft elevation, generous whitespace.
 */

export {
  breakpoints,
  containers,
  mediaQueries,
  radii,
  spacing,
  typography,
  zIndex,
  type Breakpoint,
} from "@/constants/design-system";
