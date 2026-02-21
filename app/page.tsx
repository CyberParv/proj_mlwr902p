import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { HeroAurora } from '@/components/blocks/HeroAurora';
import { FeaturesCards3D } from '@/components/blocks/FeaturesCards3D';
import { TestimonialsAnimated } from '@/components/blocks/TestimonialsAnimated';
import { PricingTable } from '@/components/blocks/PricingTable';
import { FAQAccordion } from '@/components/blocks/FAQAccordion';
import { CTAVortex } from '@/components/blocks/CTAVortex';
import StatsCounter from '@/components/StatsCounter';

export default function HomePage() {
  return (
    <main>
      <section className="relative">
        <HeroAurora
          badge="AI-Powered Analytics"
          title="Transform Data Into Decisions in Real-Time"
          subheadline="InsightFlow combines powerful visualization with AI predictions to help your team make smarter decisions faster. Trusted by 2,500+ data teams worldwide."
          primaryCta={{ label: 'Start Free Trial', href: '/signup' }}
          secondaryCta={{ label: 'Watch Demo', href: '#demo' }}
        />
        <div className="relative -mt-16 mx-auto max-w-6xl px-6 pb-10">
          <Card className="overflow-hidden border-border/60 bg-card/70 shadow-2xl shadow-primary/10">
            <div className="relative h-[380px] w-full">
              <Image src="/images/hero.jpg" alt="InsightFlow analytics dashboard" fill className="object-cover" />
            </div>
          </Card>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background/80">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-sm uppercase tracking-[0.3em] text-muted-foreground">
            Trusted by innovative teams at
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 text-center text-sm font-semibold text-muted-foreground md:grid-cols-6">
            {['Stripe', 'Notion', 'Linear', 'Vercel', 'Supabase', 'Figma'].map((logo) => (
              <div key={logo} className="rounded-lg border border-border/50 bg-card/50 py-3">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <FeaturesCards3D
            badge="Core Capabilities"
            title="Everything You Need to Master Your Data"
            subheadline="Three powerful capabilities that transform how your team works with data"
            features={[
              {
                icon: 'BarChart3',
                title: 'Real-Time Dashboards',
                description:
                  'Build stunning dashboards that update in milliseconds. Connect to 50+ data sources and visualize everything from user behavior to revenue metrics with zero latency.',
              },
              {
                icon: 'Brain',
                title: 'AI Predictions',
                description:
                  'Let our ML models analyze your historical data and predict future trends. Get actionable forecasts for revenue, churn, inventory, and custom KPIs with 94% accuracy.',
              },
              {
                icon: 'Users',
                title: 'Team Collaboration',
                description:
                  'Share insights instantly with your team. Comment on charts, set up automated alerts, and create shared workspaces that keep everyone aligned on the metrics that matter.',
              },
            ]}
          />
        </div>
      </section>

      <section id="demo" className="py-24 md:py-32 bg-muted/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Badge className="mb-4">Product Showcase</Badge>
              <h2 className="text-3xl md:text-5xl font-semibold">See InsightFlow in Action</h2>
              <p className="mt-4 text-muted-foreground max-w-2xl">
                Watch how leading data teams use InsightFlow to make better decisions. Explore the
                dashboard builder, AI insights, and collaboration workspace in one unified platform.
              </p>
            </div>
            <Button asChild>
              <a href="/signup">Start Free Trial</a>
            </Button>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: 'Dashboard Builder',
                description: 'Drag and drop widgets to create custom dashboards in minutes.',
              },
              {
                title: 'AI Insights',
                description: 'Ask questions in plain English and get instant visualizations.',
              },
              {
                title: 'Collaboration',
                description: 'Share, comment, and collaborate in real-time with your team.',
              },
            ].map((feature, index) => (
              <Card key={feature.title} className="overflow-hidden border-border/60 bg-card/70">
                <div className="relative h-48 w-full">
                  <Image
                    src="/images/gallery.jpg"
                    alt={`InsightFlow ${feature.title}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="metrics" className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <Badge className="mb-4">Performance</Badge>
            <h2 className="text-3xl md:text-5xl font-semibold">Numbers That Speak for Themselves</h2>
            <p className="mt-4 text-muted-foreground">
              Trusted across the world to power data-driven decisions at scale.
            </p>
          </div>
          <StatsCounter
            stats={[
              { value: '2,547+', label: 'Active Companies' },
              { value: '50M+', label: 'Data Points Processed Daily' },
              { value: '94%', label: 'Prediction Accuracy' },
              { value: '4.9/5', label: 'Customer Satisfaction' },
            ]}
            bgColor="transparent"
          />
        </div>
      </section>

      <section id="testimonials" className="py-24 md:py-32 bg-muted/40">
        <div className="mx-auto max-w-7xl px-6">
          <TestimonialsAnimated
            headline="Loved by Data Teams Everywhere"
            subheadline="See why CTOs and data leaders choose InsightFlow"
            autoplay
            testimonials={[
              {
                quote:
                  "InsightFlow replaced 4 different tools for us. The AI predictions alone saved us $2M in prevented churn last quarter.",
                name: 'Sarah Chen',
                designation: 'CTO, ScaleUp Technologies',
                src: '/images/team.jpg',
              },
              {
                quote:
                  'We went from spending 20 hours a week on reporting to 2 hours. The real-time dashboards and Slack alerts mean our team is always on top of what matters.',
                name: 'Marcus Johnson',
                designation: 'VP of Data, Fintech Global',
                src: '/images/team.jpg',
              },
              {
                quote:
                  'The collaboration features are game-changing. Our product, marketing, and engineering teams finally speak the same data language.',
                name: 'Emily Rodriguez',
                designation: 'Head of Analytics, RetailMax',
                src: '/images/team.jpg',
              },
              {
                quote:
                  'InsightFlow is the first analytics tool that actually delivers on the AI promise. The natural language queries are incredibly accurate.',
                name: 'David Park',
                designation: 'Chief Data Officer, HealthTech Inc',
                src: '/images/team.jpg',
              },
            ]}
          />
        </div>
      </section>

      <section id="pricing" className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <PricingTable
            headline="Simple, Transparent Pricing"
            subheadline="Start free, scale as you grow. No hidden fees, no surprises."
            tiers={[
              {
                name: 'Starter',
                price: '$29/mo',
                description: 'Perfect for small teams getting started with data analytics',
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
                description: 'For growing teams that need advanced analytics and AI',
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
                description: 'For large organizations with advanced security and compliance needs',
                features: [
                  'Unlimited team members',
                  'Unlimited dashboards',
                  'Unlimited data sources',
                  'Unlimited data retention',
                  'Custom AI model training',
                  'Dedicated success manager',
                  'SSO, SAML & SCIM',
                  'On-premise deployment',
                ],
                ctaLabel: 'Contact Sales',
                ctaHref: '/contact',
              },
            ]}
          />
        </div>
      </section>

      <section id="integrations" className="py-24 md:py-32 bg-muted/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <Badge className="mb-4">Integrations</Badge>
            <h2 className="text-3xl md:text-5xl font-semibold">Connects to Your Entire Stack</h2>
            <p className="mt-4 text-muted-foreground">
              50+ native integrations with the tools you already use.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Databases',
                items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Snowflake', 'BigQuery', 'Redshift'],
              },
              {
                title: 'Business Tools',
                items: ['Salesforce', 'HubSpot', 'Stripe', 'Shopify', 'Zendesk', 'Intercom'],
              },
              {
                title: 'Engineering',
                items: ['GitHub', 'Jira', 'Linear', 'PagerDuty', 'Datadog', 'Sentry'],
              },
              {
                title: 'Marketing',
                items: [
                  'Google Analytics',
                  'Mixpanel',
                  'Amplitude',
                  'Segment',
                  'Facebook Ads',
                  'Google Ads',
                ],
              },
            ].map((category) => (
              <Card key={category.title} className="border-border/60 bg-card/70 p-6">
                <h3 className="text-lg font-semibold">{category.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <Badge key={item} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline">
              <a href="/integrations">View All Integrations</a>
            </Button>
          </div>
        </div>
      </section>

      <section id="faq" className="py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <FAQAccordion
            headline="Frequently Asked Questions"
            subheadline="Everything you need to know about InsightFlow"
            items={[
              {
                question: 'How long does it take to set up InsightFlow?',
                answer:
                  'Most teams are up and running within 15 minutes. Simply connect your data sources using our guided setup wizard, and our AI will automatically suggest relevant dashboards based on your data structure.',
              },
              {
                question: 'What data sources can I connect?',
                answer:
                  'InsightFlow supports 50+ native integrations including PostgreSQL, MySQL, MongoDB, Snowflake, BigQuery, Redshift, Salesforce, HubSpot, Stripe, Google Analytics, and many more.',
              },
              {
                question: 'How accurate are the AI predictions?',
                answer:
                  'Our AI models achieve 94% accuracy on average for revenue and churn predictions, validated across thousands of customer datasets. We provide confidence intervals with every prediction.',
              },
              {
                question: 'Is my data secure?',
                answer:
                  "We're SOC 2 Type II certified and GDPR compliant. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). Enterprise customers can opt for on-premise deployment.",
              },
              {
                question: 'Can I try InsightFlow before committing?',
                answer:
                  'Yes. We offer a 14-day free trial on all plans with full access to features. No credit card required to start.',
              },
              {
                question: 'What kind of support do you offer?',
                answer:
                  'Starter plans include email support with 24-hour response times. Pro plans get priority support via chat. Enterprise customers receive a dedicated Customer Success Manager and 24/7 support.',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-24 md:py-32 bg-muted/40">
        <div className="mx-auto max-w-6xl px-6">
          <CTAVortex
            title="Ready to Transform Your Data Strategy?"
            subtitle="Join 2,500+ companies making smarter decisions with InsightFlow. Start your free trial today—no credit card required."
            ctaLabel="Start Free 14-Day Trial"
            ctaHref="/signup"
            secondaryCtaLabel="Schedule a Demo"
            secondaryCtaHref="/demo"
          />
        </div>
      </section>
    </main>
  );
}
