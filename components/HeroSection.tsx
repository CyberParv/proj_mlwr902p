"use client";
import Link from "next/link";
import Image from "next/image";
import { Vortex } from "@/components/ui/backgrounds/vortex";
import { cn } from "@/lib/utils";
import GradientButton from "@/components/GradientButton";
import StatsCounter from "@/components/StatsCounter";

interface StatItem {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

interface Props {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  items: StatItem[];
}

export default function HeroSection({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  items,
}: Props) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black text-white">
      <Vortex
        containerClassName="absolute inset-0"
        className="relative z-10 flex h-full w-full items-center"
        particleCount={350}
        baseHue={220}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.3),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(168,85,247,0.25),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:80px_80px] opacity-30" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 py-32 md:px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white/70">
              InsightFlow AI Analytics Platform
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                {title}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/70">{subtitle}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href={ctaHref}>
                <GradientButton className="w-full sm:w-auto">{ctaLabel}</GradientButton>
              </Link>
              <Link href={secondaryCtaHref}>
                <GradientButton variant="outline" className="w-full sm:w-auto">
                  {secondaryCtaLabel}
                </GradientButton>
              </Link>
            </div>
            <div className="mt-10">
              <StatsCounter items={items} />
            </div>
            <div className="mt-10">
              <p className="text-xs uppercase tracking-widest text-white/50">
                Trusted by data teams at
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                {[
                  "/images/gallery-1.jpg",
                  "/images/gallery-2.jpg",
                  "/images/gallery-3.jpg",
                ].map((src) => (
                  <div
                    key={src}
                    className="flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-2"
                  >
                    <Image src={src} alt="Client logo" width={120} height={60} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-blue-500/30 to-purple-500/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/40 shadow-2xl">
              <Image
                src="/images/hero.jpg"
                alt="InsightFlow dashboard"
                width={1600}
                height={900}
                className={cn("h-full w-full object-cover")}
              />
            </div>
          </div>
        </div>
      </Vortex>
    </section>
  );
}
