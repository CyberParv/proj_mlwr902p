'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
}

interface PricingTableProps {
  title: string;
  subtitle?: string;
  tiers?: PricingTier[];
}

const defaultTiers: PricingTier[] = [
  {
    name: 'Essential Maintenance',
    price: '$149',
    period: 'service',
    description: 'Factory-grade inspection for daily drivers.',
    features: [
      'Full synthetic oil change',
      'Multi-point safety inspection',
      'Brake and tire health report',
      'Battery and charging system test',
    ],
    ctaLabel: 'Book Essential',
    ctaHref: '#contact',
  },
  {
    name: 'Performance Plus',
    price: '$289',
    period: 'service',
    description: 'Enhanced diagnostics for performance vehicles.',
    features: [
      'Premium oil and filter package',
      'Alignment and suspension check',
      'Advanced engine diagnostics',
      'Cooling system pressure test',
    ],
    ctaLabel: 'Reserve Performance',
    ctaHref: '#contact',
    highlighted: true,
  },
  {
    name: 'Track Ready',
    price: '$499',
    period: 'service',
    description: 'Pre-track prep for maximum confidence.',
    features: [
      'Performance brake inspection',
      'High-temp fluid replacement',
      'Track-focused torque check',
      'Custom setup consultation',
    ],
    ctaLabel: 'Schedule Track Prep',
    ctaHref: '#contact',
  },
];

export default function PricingTable({ title, subtitle, tiers = defaultTiers }: PricingTableProps) {
  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h2>
          {subtitle && <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {tiers.map(function (tier, i) {
            return (
              <Card
                key={i}
                className={
                  'relative flex flex-col rounded-2xl bg-gradient-to-br from-card/80 to-card border border-border/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 ' +
                  (tier.highlighted ? 'ring-2 ring-primary scale-[1.02]' : '')
                }
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge>Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                    {tier.period && <span className="text-muted-foreground">/{tier.period}</span>}
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {tier.features.map(function (feature, j) {
                      return (
                        <li key={j} className="flex items-start gap-2 text-sm">
                          <span className="mt-0.5 text-primary">&#10003;</span>
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      );
                    })}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" variant={tier.highlighted ? 'default' : 'outline'} asChild>
                    <a href={tier.ctaHref}>{tier.ctaLabel}</a>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
