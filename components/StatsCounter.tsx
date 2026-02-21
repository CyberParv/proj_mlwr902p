"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface StatItem {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

interface Props {
  items: StatItem[];
  className?: string;
}

export default function StatsCounter({ items, className }: Props) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setVisible(entry.isIntersecting));
      },
      { threshold: 0.4 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("grid gap-6 sm:grid-cols-3", className)}>
      {items.map((item) => (
        <CounterItem key={item.label} item={item} active={visible} />
      ))}
    </div>
  );
}

function CounterItem({ item, active }: { item: StatItem; active: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 1200;
    const step = 16;
    const increment = item.value / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= item.value) {
        setCount(item.value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, step);
    return () => clearInterval(timer);
  }, [active, item.value]);

  const formatted = count.toFixed(item.decimals ?? 0);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center">
      <div className="text-2xl font-semibold text-white">
        {item.prefix}
        {formatted}
        {item.suffix}
      </div>
      <div className="text-xs uppercase tracking-widest text-white/60">{item.label}</div>
    </div>
  );
}
