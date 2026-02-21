import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Props {
  title: string;
  subtitle: string;
  badge?: string;
  gradientText?: boolean;
}

export default function SectionHeading({ title, subtitle, badge, gradientText }: Props) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {badge && (
        <Badge className="mb-4 bg-white/10 text-white/70">{badge}</Badge>
      )}
      <h2
        className={cn(
          "text-3xl font-bold md:text-4xl",
          gradientText && "bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
        )}
      >
        {title}
      </h2>
      <p className="mt-3 text-sm text-white/60">{subtitle}</p>
    </div>
  );
}
