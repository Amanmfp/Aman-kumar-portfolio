"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

import { fadeInUp } from "@/animations";
import { cn } from "@/lib/utils";

type FadeInProps = HTMLMotionProps<"div"> & {
  delay?: number;
};

export function FadeIn({
  className,
  delay = 0,
  children,
  ...props
}: FadeInProps) {
  return (
    <motion.div
      className={cn(className)}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
