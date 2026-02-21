import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'InsightFlow | AI-Powered Analytics Platform for Modern Data Teams',
  description:
    'Transform your data into actionable insights with InsightFlow. Real-time dashboards, AI predictions, and seamless team collaboration. Trusted by 2,500+ companies. Start your free trial today.',
};

const navItems = [
  { label: 'Features', href: '/#features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const footerColumns = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '/#features' },
      { label: 'Integrations', href: '/#integrations' },
      { label: 'Security', href: '/#faq' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Careers', href: '/about' },
      { label: 'Press', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '/#faq' },
      { label: 'Guides', href: '/#features' },
      { label: 'API Status', href: '/#metrics' },
      { label: 'Support', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/#faq' },
      { label: 'Terms of Service', href: '/#faq' },
      { label: 'Security', href: '/#faq' },
      { label: 'Compliance', href: '/#faq' },
    ],
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-background text-foreground`}>
        <Navbar navItems={navItems} ctaLabel="Start Free Trial" ctaHref="/signup" />
        {children}
        <Footer
          brand="InsightFlow"
          description="AI-powered analytics that turns real-time data into confident decisions for modern teams."
          columns={footerColumns}
          copyright="© 2024 InsightFlow. All rights reserved."
        />
      </body>
    </html>
  );
}
