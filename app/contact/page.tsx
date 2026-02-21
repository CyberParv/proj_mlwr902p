import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { HeroAurora } from '@/components/blocks/HeroAurora';
import ContactForm from '@/components/ContactForm';

export default function ContactPage() {
  return (
    <main>
      <HeroAurora
        badge="Contact"
        title="Let's Talk"
        subheadline="Have questions? Our team is here to help you find the right solution."
        primaryCta={{ label: 'Schedule a Demo', href: '/demo' }}
        secondaryCta={{ label: 'Start Free Trial', href: '/signup' }}
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <ContactForm
            headline="Tell us about your team"
            subheadline="We respond within one business day. Let us know what you're looking for."
          />
          <div className="space-y-6">
            <Card className="border-border/60 bg-card/70 p-6">
              <Badge className="mb-4">Contact</Badge>
              <p className="text-sm text-muted-foreground">hello@insightflow.ai</p>
              <p className="mt-2 text-sm text-muted-foreground">sales@insightflow.ai</p>
              <p className="mt-2 text-sm text-muted-foreground">support@insightflow.ai</p>
            </Card>
            <Card className="border-border/60 bg-card/70 p-6">
              <Badge className="mb-4">Headquarters</Badge>
              <p className="text-sm text-muted-foreground">
                548 Market St, Suite 95879, San Francisco, CA 94104
              </p>
            </Card>
            <Card className="border-border/60 bg-card/70 p-6">
              <Badge className="mb-4">Social</Badge>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="https://twitter.com/insightflow" className="hover:text-foreground">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com/company/insightflow" className="hover:text-foreground">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="https://github.com/insightflow" className="hover:text-foreground">
                    GitHub
                  </a>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
