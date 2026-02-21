"use client";
import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface MockupTab {
  label: string;
  description: string;
  imageSrc: string;
}

interface Props {
  title: string;
  subtitle: string;
  items: MockupTab[];
}

export default function ProductMockup({ title, subtitle, items }: Props) {
  const [active, setActive] = useState(0);

  return (
    <section className="mx-auto max-w-6xl px-4 md:px-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white">{title}</h2>
        <p className="mt-3 text-sm text-white/60">{subtitle}</p>
      </div>
      <div className="mt-10 rounded-3xl border border-white/10 bg-black/60 p-6 shadow-2xl">
        <div className="flex flex-wrap gap-3">
          {items.map((item, index) => (
            <button
              key={item.label}
              onClick={() => setActive(index)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-widest transition",
                index === active
                  ? "border-blue-500 bg-blue-500/20 text-white"
                  : "border-white/10 text-white/50 hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h3 className="text-xl font-semibold text-white">{items[active].label}</h3>
            <p className="mt-3 text-sm text-white/60">{items[active].description}</p>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/40">
            <div className="absolute left-0 right-0 top-0 flex h-10 items-center gap-2 border-b border-white/10 px-4">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
              <span className="h-3 w-3 rounded-full bg-green-500/80" />
            </div>
            <div className="pt-10">
              <Image
                src={items[active].imageSrc}
                alt={items[active].label}
                width={1200}
                height={720}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
