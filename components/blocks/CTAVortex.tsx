"use client";
import { Vortex } from "@/components/ui/backgrounds/vortex";
import { Button } from "@/components/ui/button";

interface CTAVortexProps {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function CTAVortex({
  title = "Ready to Elevate Your Vehicle’s Performance?",
  subtitle = "Book a consultation and let our specialists tune your ride with precision service and premium parts.",
  ctaLabel = "Book a Consultation",
  ctaHref = "#contact",
}: CTAVortexProps) {
  return (
    <section className="w-full mx-auto rounded-2xl h-[30rem] overflow-hidden">
      <Vortex
        backgroundColor="var(--background)"
        className="flex items-center flex-col justify-center px-2 md:px-10 py-4 w-full h-full"
      >
        <h2 className="text-foreground text-2xl md:text-6xl font-bold text-center">
          {title}
        </h2>
        {subtitle && (
          <p className="text-muted-foreground text-sm md:text-xl max-w-xl mt-6 text-center">
            {subtitle}
          </p>
        )}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
          <Button size="lg" className="px-8 py-6 text-lg rounded-xl" asChild>
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
        </div>
      </Vortex>
    </section>
  );
}
