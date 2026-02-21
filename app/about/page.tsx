import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { HeroAurora } from '@/components/blocks/HeroAurora';
import { TeamGrid } from '@/components/blocks/TeamGrid';

export default function AboutPage() {
  return (
    <main>
      <HeroAurora
        badge="Our Story"
        title="We're Building the Future of Data Analytics"
        subheadline="Founded in 2021 by data engineers who were tired of clunky, slow analytics tools."
        primaryCta={{ label: 'Meet the Team', href: '#team' }}
        secondaryCta={{ label: 'Contact Us', href: '/contact' }}
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6 grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Badge className="mb-4">Our Mission</Badge>
            <h2 className="text-3xl md:text-5xl font-semibold">
              Democratizing AI-powered analytics for every team
            </h2>
            <p className="mt-6 text-muted-foreground">
              We believe every team deserves access to powerful analytics without the complexity.
              InsightFlow was born from the frustration of spending more time building dashboards
              than actually using insights. Our mission is to democratize data intelligence so every
              decision-maker can harness the power of AI-driven analytics.
            </p>
          </div>
          <Card className="overflow-hidden border-border/60 bg-card/70">
            <div className="relative h-[360px] w-full">
              <Image src="/images/about.jpg" alt="InsightFlow team brainstorming" fill className="object-cover" />
            </div>
          </Card>
        </div>
      </section>

      <section id="team" className="py-24 md:py-32 bg-muted/40">
        <div className="mx-auto max-w-6xl px-6">
          <TeamGrid
            headline="Meet the Team"
            subheadline="A passionate group of builders and data experts."
            members={[
              {
                name: 'Alex Rivera',
                role: 'CEO & Co-Founder',
                bio: 'Former Head of Data at Stripe. Stanford CS.',
                avatarUrl: '/images/team.jpg',
              },
              {
                name: 'Jordan Kim',
                role: 'CTO & Co-Founder',
                bio: 'Ex-Google ML Engineer. MIT PhD in Machine Learning.',
                avatarUrl: '/images/team.jpg',
              },
              {
                name: 'Sam Patel',
                role: 'VP of Engineering',
                bio: 'Built data infrastructure at Netflix and Airbnb.',
                avatarUrl: '/images/team.jpg',
              },
              {
                name: 'Maya Thompson',
                role: 'VP of Product',
                bio: 'Former PM at Tableau and Looker.',
                avatarUrl: '/images/team.jpg',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <Badge className="mb-4">Backed By</Badge>
          <h2 className="text-3xl md:text-5xl font-semibold">Partners who believe in our vision</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {['Sequoia Capital', 'Andreessen Horowitz', 'Y Combinator', 'Index Ventures'].map(
              (investor) => (
                <Card key={investor} className="border-border/60 bg-card/70 py-6">
                  {investor}
                </Card>
              )
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
