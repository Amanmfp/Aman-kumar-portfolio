"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

import { staggerContainer } from "@/animations";
import { cn } from "@/lib/utils";

type StaggerContainerProps = HTMLMotionProps<"div">;

export function StaggerContainer({
  className,
  children,
  ...props
}: StaggerContainerProps) {
  return (
    <motion.div
      className={cn(className)}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
