'use client';

import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  title: string;
  subtitle?: string;
  items?: FAQItem[];
}

const defaultItems: FAQItem[] = [
  {
    question: 'How often should I service a performance vehicle?',
    answer:
      'We recommend a full inspection every 6 months or 5,000 miles, and before any track day to ensure optimal performance and safety.',
  },
  {
    question: 'Do you work on European and high-performance models?',
    answer:
      'Yes. Our technicians specialize in German, Italian, and high-performance vehicles with factory-grade diagnostic tools.',
  },
  {
    question: 'Can I get a same-day appointment?',
    answer:
      'Same-day slots are available for quick services. Book early to secure availability.',
  },
  {
    question: 'What’s included in the Track Ready package?',
    answer:
      'Brake and fluid upgrades, torque checks, alignment inspection, and a performance consultation tailored to your setup.',
  },
];

export default function FAQAccordion({ title, subtitle, items = defaultItems }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h2>
          {subtitle && <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="mt-12 space-y-4">
          {items.map(function (item, i) {
            const isOpen = openIndex === i;
            return (
              <div key={i} className="rounded-xl border border-border/60 bg-background">
                <button
                  className="flex w-full items-center justify-between p-5 text-left"
                  onClick={function () {
                    setOpenIndex(isOpen ? null : i);
                  }}
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium text-foreground">{item.question}</span>
                  <span className={'text-muted-foreground transition-transform ' + (isOpen ? 'rotate-180' : '')}>
                    &#9660;
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5">
                    <p className="text-muted-foreground">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
