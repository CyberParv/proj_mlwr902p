"use client";
import { AuroraBackground } from "@/components/ui/backgrounds/aurora-background";
import { TextGenerateEffect } from "@/components/ui/text/text-generate-effect";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface HeroAuroraProps {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function HeroAurora({
  title = "Precision Auto Care for High-Performance Vehicles",
  subtitle = "From diagnostics to track-ready prep, our certified specialists keep your vehicle performing at its peak with premium parts and meticulous service.",
  ctaLabel = "Schedule Service",
  ctaHref = "#contact",
}: HeroAuroraProps) {
  return (
    <AuroraBackground className="bg-background text-foreground">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
        className="relative flex flex-col gap-4 items-center justify-center px-4 py-24 md:py-36"
      >
        <TextGenerateEffect
          words={title}
          className="text-4xl font-bold text-center tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl"
        />
        <p className="mt-4 max-w-2xl text-center text-lg text-muted-foreground md:text-xl">
          {subtitle}
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          <Button size="lg" className="px-8 py-6 text-lg rounded-xl" asChild>
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
        </div>
      </motion.div>
    </AuroraBackground>
  );
}
