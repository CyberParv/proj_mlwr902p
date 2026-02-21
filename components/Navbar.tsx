"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import GradientButton from "@/components/GradientButton";

interface NavItem {
  label: string;
  href: string;
}

interface Props {
  logo: string;
  navItems: NavItem[];
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export default function Navbar({
  logo,
  navItems,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mt-4 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl shadow-2xl shadow-black/20">
          <div className="flex items-center justify-between px-5 py-4 md:px-8">
            <Link href="/" className="flex items-center gap-2 text-white">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500" />
              <span className="text-lg font-semibold tracking-wide">{logo}</span>
            </Link>
            <nav className="hidden items-center gap-8 md:flex">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-white/70 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="hidden items-center gap-3 md:flex">
              <Link href={secondaryCtaHref}>
                <GradientButton variant="ghost">{secondaryCtaLabel}</GradientButton>
              </Link>
              <Link href={ctaHref}>
                <GradientButton>{ctaLabel}</GradientButton>
              </Link>
            </div>
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-white md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div
          className={cn(
            "absolute right-0 top-0 h-full w-80 max-w-full transform border-l border-white/10 bg-black/90 p-6 transition-transform",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-white">{logo}</span>
            <button
              onClick={() => setOpen(false)}
              className="rounded-lg border border-white/10 bg-white/5 p-2 text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-8 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-white/70 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3">
            <Link href={secondaryCtaHref} onClick={() => setOpen(false)}>
              <GradientButton variant="ghost" className="w-full">
                {secondaryCtaLabel}
              </GradientButton>
            </Link>
            <Link href={ctaHref} onClick={() => setOpen(false)}>
              <GradientButton className="w-full">{ctaLabel}</GradientButton>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
