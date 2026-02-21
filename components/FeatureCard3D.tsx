"use client";
import { CardContainer, CardBody, CardItem } from "@/components/ui/effects/3d-card-effect";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Props {
  title: string;
  subtitle: string;
  items: string[];
  metric: string;
  icon: React.ReactNode;
}

export default function FeatureCard3D({ title, subtitle, items, metric, icon }: Props) {
  return (
    <CardContainer containerClassName="w-full" className="w-full">
      <CardBody className="h-full w-full rounded-2xl border border-white/10 bg-gradient-to-br from-black/80 to-black/40 p-6 shadow-2xl">
        <CardItem translateZ={40} className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 text-white">
            {icon}
          </div>
          <Badge className="bg-white/10 text-white/80">{metric}</Badge>
        </CardItem>
        <CardItem translateZ={50} className="mt-6">
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="mt-2 text-sm text-white/60">{subtitle}</p>
        </CardItem>
        <CardItem translateZ={30} className="mt-6">
          <ul className="space-y-2 text-sm text-white/70">
            {items.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                {item}
              </li>
            ))}
          </ul>
        </CardItem>
        <CardItem
          translateZ={60}
          className={cn(
            "mt-6 rounded-xl border border-white/10 bg-gradient-to-r from-blue-500/20 to-purple-500/20 px-4 py-3 text-xs uppercase tracking-widest text-white/60"
          )}
        >
          Hover to explore
        </CardItem>
      </CardBody>
    </CardContainer>
  );
}
