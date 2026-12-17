import type { Transition } from "framer-motion";

export const easeOutExpo: Transition["ease"] = [0.16, 1, 0.3, 1];

export const defaultTransition: Transition = {
  duration: 0.5,
  ease: easeOutExpo,
};

export const springTransition: Transition = {
  type: "spring",
  stiffness: 120,
  damping: 20,
  mass: 0.8,
};
