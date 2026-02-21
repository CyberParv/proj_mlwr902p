import { Badge } from '@/components/ui/badge';
import { HeroAurora } from '@/components/blocks/HeroAurora';
import { PricingTable } from '@/components/blocks/PricingTable';
import { FAQAccordion } from '@/components/blocks/FAQAccordion';

export default function PricingPage() {
  return (
    <main>
      <HeroAurora
        badge="Flexible Plans"
        title="Pricing That Scales With You"
        subheadline="From startup to enterprise, we have a plan that fits your needs."
        primaryCta={{ label: 'Start Free Trial', href: '/signup' }}
        secondaryCta={{ label: 'Talk to Sales', href: '/contact' }}
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <PricingTable
            headline="Choose the Plan That Fits Your Team"
            subheadline="Annual billing saves 20% with predictable pricing."
            tiers={[
              {
                name: 'Starter',
                price: '$29/mo',
                description: 'Perfect for small teams getting started with data analytics.',
                features: [
                  'Up to 5 team members',
                  '10 dashboards',
                  '5 data source connections',
                  '7-day data retention',
                  'Basic AI insights',
                  'Email support',
                ],
                ctaLabel: 'Start Free Trial',
                ctaHref: '/signup',
              },
              {
                name: 'Pro',
                price: '$79/mo',
                description: 'For growing teams that need advanced analytics and AI.',
                features: [
                  'Up to 25 team members',
                  'Unlimited dashboards',
                  '25 data source connections',
                  '90-day data retention',
                  'Advanced AI predictions',
                  'Priority support',
                  'Slack & Teams integration',
                  'Custom branding',
                ],
                ctaLabel: 'Start Free Trial',
                ctaHref: '/signup',
                highlighted: true,
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                description: 'For large organizations with advanced security and compliance needs.',
                features: [
                  'Unlimited team members',
                  'Unlimited dashboards',
                  'Unlimited data sources',
                  'Unlimited data retention',
                  'Custom AI model training',
                  'Dedicated success manager',
                  'SSO, SAML & SCIM',
                  'On-premise deployment',
                  'SLA & BAA available',
                ],
                ctaLabel: 'Contact Sales',
                ctaHref: '/contact',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-24 md:py-32 bg-muted/40">
        <div className="mx-auto max-w-4xl px-6">
          <Badge className="mb-4">Pricing FAQs</Badge>
          <FAQAccordion
            headline="Pricing Questions"
            items={[
              {
                question: 'What counts as a team member?',
                answer:
                  'A team member is anyone with login access to your InsightFlow workspace. Viewer-only seats are free and unlimited on Pro and Enterprise plans.',
              },
              {
                question: 'Can I change plans later?',
                answer:
                  "Yes, you can upgrade or downgrade at any time. Changes take effect immediately, and we'll prorate your billing accordingly.",
              },
              {
                question: 'Do you offer discounts for startups or nonprofits?',
                answer:
                  'Yes. We offer 50% off for early-stage startups and 30% off for registered nonprofits. Contact our sales team to apply.',
              },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
