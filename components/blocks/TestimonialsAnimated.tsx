"use client";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

interface TestimonialItem {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

interface TestimonialsAnimatedProps {
  title: string;
  subtitle?: string;
  testimonials?: TestimonialItem[];
  autoplay?: boolean;
}

const defaultTestimonials: TestimonialItem[] = [
  {
    quote:
      "The team treated my M4 like a race car. The diagnostics were precise and the turnaround was faster than any shop I’ve used.",
    name: "Logan Pierce",
    designation: "BMW M4 Owner",
    src: "/images/testimonials/logan-pierce.jpg",
  },
  {
    quote:
      "From the moment I booked, everything felt premium. They explained every upgrade and the car feels razor sharp now.",
    name: "Priya Desai",
    designation: "Audi RS5 Owner",
    src: "/images/testimonials/priya-desai.jpg",
  },
  {
    quote:
      "Track prep was flawless. Brake feel and suspension balance were spot-on, and their team was a pleasure to work with.",
    name: "Ethan Ward",
    designation: "Porsche 911 Driver",
    src: "/images/testimonials/ethan-ward.jpg",
  },
];

export default function TestimonialsAnimated({
  title,
  subtitle,
  testimonials = defaultTestimonials,
  autoplay = true,
}: TestimonialsAnimatedProps) {
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h2>
          {subtitle && <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>}
        </div>
        <AnimatedTestimonials testimonials={testimonials} autoplay={autoplay} />
      </div>
    </section>
  );
}
