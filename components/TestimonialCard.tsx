import Image from "next/image";
import { cn } from "@/lib/utils";

interface Props {
  quote: string;
  name: string;
  role: string;
  company: string;
  imageSrc: string;
  companyLogoSrc: string;
  metric: string;
}

export default function TestimonialCard({
  quote,
  name,
  role,
  company,
  imageSrc,
  companyLogoSrc,
  metric,
}: Props) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white backdrop-blur">
      <p className="text-sm leading-relaxed text-white/70">“{quote}”</p>
      <div className="mt-6 flex items-center gap-4">
        <Image src={imageSrc} alt={name} width={56} height={56} className="rounded-full" />
        <div>
          <p className="text-sm font-semibold">{name}</p>
          <p className="text-xs text-white/60">
            {role}, {company}
          </p>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-4 py-3">
        <span className="text-xs uppercase tracking-widest text-white/60">Impact</span>
        <span className="text-sm font-semibold text-blue-300">{metric}</span>
      </div>
      <div className="mt-4 flex justify-end">
        <Image
          src={companyLogoSrc}
          alt={company}
          width={120}
          height={48}
          className={cn("object-contain opacity-70")}
        />
      </div>
    </div>
  );
}
