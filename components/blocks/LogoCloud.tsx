interface LogoCloudProps {
  title?: string;
  logos?: { name: string; imageSrc: string }[];
}

const defaultLogos = [
  { name: 'Bosch', imageSrc: '/images/logos/bosch.svg' },
  { name: 'Michelin', imageSrc: '/images/logos/michelin.svg' },
  { name: 'Brembo', imageSrc: '/images/logos/brembo.svg' },
  { name: 'Shell', imageSrc: '/images/logos/shell.svg' },
  { name: 'Pirelli', imageSrc: '/images/logos/pirelli.svg' },
  { name: 'Mobil 1', imageSrc: '/images/logos/mobil1.svg' },
];

export default function LogoCloud({ title = 'Trusted by performance brands', logos = defaultLogos }: LogoCloudProps) {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto max-w-7xl px-4">
        {title && (
          <p className="mb-8 text-center text-sm font-medium uppercase tracking-wider text-muted-foreground">{title}</p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {logos.map(function (logo, i) {
            return (
              <img
                key={i}
                src={logo.imageSrc}
                alt={logo.name}
                className="h-8 max-w-[120px] object-contain opacity-50 grayscale transition-all hover:opacity-100 hover:grayscale-0 md:h-10"
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
