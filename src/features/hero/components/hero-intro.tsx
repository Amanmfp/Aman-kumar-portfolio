"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer, staggerItem } from "@/animations";
import { heroContent } from "../data";

export function HeroIntro() {
  return (
    <motion.div
      className="stack-lg max-w-xl"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={staggerItem} className="stack-sm">
        <h1 id="hero-heading" className="type-display-fluid text-foreground">
          {heroContent.name}
        </h1>
        <p className="type-subhead text-muted-foreground">
          {heroContent.title}
        </p>
      </motion.div>

      <motion.p
        variants={staggerItem}
        className="type-body-lg text-muted-foreground"
      >
        {heroContent.description}
      </motion.p>

      <motion.div variants={staggerItem} className="cluster-md pt-2">
        <Button asChild size="lg">
          <Link href={heroContent.primaryCta.href}>
            {heroContent.primaryCta.label}
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href={heroContent.secondaryCta.href}>
            {heroContent.secondaryCta.label}
          </Link>
        </Button>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        className="flex items-center gap-2 pt-2 type-caption"
      >
        <span className="relative flex size-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-success/50" />
          <span className="relative size-2 rounded-full bg-success" />
        </span>
        Available for opportunities
      </motion.div>
    </motion.div>
  );
}
