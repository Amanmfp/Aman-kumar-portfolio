"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

import { staggerItem } from "@/animations";
import { cn } from "@/lib/utils";

type StaggerItemProps = HTMLMotionProps<"div">;

export function StaggerItem({
  className,
  children,
  ...props
}: StaggerItemProps) {
  return (
    <motion.div className={cn(className)} variants={staggerItem} {...props}>
      {children}
    </motion.div>
  );
}
