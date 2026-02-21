import { Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import GradientButton from "@/components/GradientButton";

interface Props {
  title: string;
  subtitle: string;
  price: string;
  period: string;
  items: { label: string; included: boolean }[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
}

export default function PricingCard({
  title,
  subtitle,
  price,
  period,
  items,
  ctaLabel,
  ctaHref,
  highlighted = false,
}: Props) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border border-white/10 bg-gradient-to-br from-black/80 to-black/40 p-6 text-white shadow-2xl",
        highlighted && "border-blue-500/60 shadow-blue-500/20"
      )}
    >
      {highlighted && (
        <Badge className="absolute right-6 top-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white">
          Most Popular
        </Badge>
      )}
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-white/60">{subtitle}</p>
      <div className="mt-6 flex items-end gap-2">
        <span className="text-4xl font-bold">{price}</span>
        <span className="text-sm text-white/60">{period}</span>
      </div>
      <div className="mt-6 space-y-3 text-sm">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            {item.included ? (
              <Check className="h-4 w-4 text-blue-400" />
            ) : (
              <X className="h-4 w-4 text-white/30" />
            )}
            <span className={cn(!item.included && "text-white/40")}>{item.label}</span>
          </div>
        ))}
      </div>
      <a href={ctaHref} className="mt-8 block">
        <GradientButton className="w-full" variant={highlighted ? "solid" : "outline"}>
          {ctaLabel}
        </GradientButton>
      </a>
    </div>
  );
}
