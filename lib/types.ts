export interface NavItem {
  label: string;
  href: string;
}

export interface CtaLink {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
}

export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  title: string;
  avatarUrl?: string;
  rating?: number;
}

export interface PricingTier {
  name: string;
  price: string;
  description?: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  avatarUrl?: string;
}
