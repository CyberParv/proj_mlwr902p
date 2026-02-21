"use client";
import { CardContainer, CardBody, CardItem } from "@/components/ui/effects/3d-card-effect";

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FeaturesCards3DProps {
  badge?: string;
  title: string;
  subtitle?: string;
  features?: Feature[];
}

const defaultFeatures: Feature[] = [
  {
    icon: "⚙️",
    title: "Factory-Level Diagnostics",
    description: "Advanced scanners and OEM data access for precise troubleshooting and repair.",
  },
  {
    icon: "🏁",
    title: "Track-Ready Setup",
    description: "Suspension, braking, and alignment tailored for maximum performance and control.",
  },
  {
    icon: "🔧",
    title: "Premium Service Craft",
    description: "Certified technicians using top-tier parts to protect your investment.",
  },
];

export default function FeaturesCards3D({
  badge = "Performance Expertise",
  title,
  subtitle,
  features = defaultFeatures,
}: FeaturesCards3DProps) {
  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          {badge && <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">{badge}</span>}
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h2>
          {subtitle && <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map(function (feature, index) {
            return (
              <CardContainer key={index} className="inter-var">
                <CardBody className="relative group/card w-auto h-auto rounded-2xl p-6 border border-border/50 bg-gradient-to-br from-card/80 to-card backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10">
                  <CardItem translateZ="50" className="text-3xl mb-4">
                    {feature.icon}
                  </CardItem>
                  <CardItem translateZ="60" className="text-xl font-bold text-foreground">
                    {feature.title}
                  </CardItem>
                  <CardItem as="p" translateZ="40" className="text-muted-foreground mt-2 text-sm">
                    {feature.description}
                  </CardItem>
                </CardBody>
              </CardContainer>
            );
          })}
        </div>
      </div>
    </section>
  );
}
