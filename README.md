# InsightFlow

> AI-Powered Analytics That Predict Your Future

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## About

Transform your data into actionable insights with InsightFlow. Real-time dashboards, AI predictions, and seamless team collaboration. Trusted by 2,500+ companies. Start your free trial today.

## Features

- Fully responsive design (mobile, tablet, desktop)
- Dark mode support
- Smooth animations and transitions
- SEO optimized with meta tags
- Hero section with call-to-action
- Customer testimonials
- Pricing plans display
- FAQ section

## Tech Stack

| Technology | Description |
|-----------|-------------|
| Next.js | React framework with App Router & SSR |
| React | UI component library |
| TypeScript | Type-safe JavaScript |
| Tailwind CSS | Utility-first CSS framework |

## Pages

- **Home** (`/`) — hero, logo-cloud, features-grid, product-showcase, stats-section, testimonials, pricing, integrations-grid, faq, cta
- **Pricing** (`/pricing`) — hero, pricing, faq
- **About** (`/about`) — hero, content, team, logo-cloud
- **Contact** (`/contact`) — hero, contact-form, contact-info

## Project Structure

```
├── .env.example
├── _no_backend.txt
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── error.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── not-found.tsx
│   ├── page.tsx
│   └── pricing/
│       └── page.tsx
├── components.json
├── components/
│   ├── AnimatedBackground.tsx
│   ├── BillingToggle.tsx
│   ├── ContactForm.tsx
│   ├── FeatureCard3D.tsx
│   ├── Footer.tsx
│   ├── GradientButton.tsx
│   ├── HeroSection.tsx
│   ├── IntegrationGrid.tsx
│   ├── Navbar.tsx
│   ├── PricingCard.tsx
│   ├── ProductMockup.tsx
│   ├── SectionHeading.tsx
│   ├── StatsCounter.tsx
│   ├── TestimonialCard.tsx
│   ├── blocks/
│   │   ├── CTAVortex.tsx
│   │   ├── FAQAccordion.tsx
│   │   ├── FeaturesCards3D.tsx
│   │   ├── HeroAurora.tsx
│   │   ├── LogoCloud.tsx
│   │   ├── PricingTable.tsx
│   │   ├── TeamGrid.tsx
│   │   └── TestimonialsAnimated.tsx
│   └── ui/
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── label.tsx
│       ├── skeleton.tsx
│       └── textarea.tsx
├── error.txt
├── lib/
│   ├── types.ts
│   └── utils.ts
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Primary | ![#6366F1](https://via.placeholder.com/15/6366F1/000000?text=+) | `#6366F1` |
| Secondary | ![#8B5CF6](https://via.placeholder.com/15/8B5CF6/000000?text=+) | `#8B5CF6` |
| Accent | ![#06B6D4](https://via.placeholder.com/15/06B6D4/000000?text=+) | `#06B6D4` |
| Background | ![#030712](https://via.placeholder.com/15/030712/000000?text=+) | `#030712` |

## Typography

- **Headings:** Inter
- **Body:** Inter

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/CyberParv/proj_mlwr902p.git

# Navigate to the project
cd proj_mlwr902p

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Deployment

The easiest way to deploy is with [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/CyberParv/proj_mlwr902p)

Alternatively, you can build for production:

```bash
npm run build
npm run start
```

## License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/CyberParv">Codex Studio</a>
</p>
