import Image from "next/image";

interface Integration {
  name: string;
  imageSrc: string;
}

interface IntegrationGroup {
  category: string;
  integrations: Integration[];
}

interface Props {
  title: string;
  subtitle: string;
  items: IntegrationGroup[];
}

export default function IntegrationGrid({ title, subtitle, items }: Props) {
  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white">{title}</h2>
        <p className="mt-3 text-sm text-white/60">{subtitle}</p>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {items.map((group) => (
          <div key={group.category} className="rounded-2xl border border-white/10 bg-black/40 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/60">
              {group.category}
            </h3>
            <div className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-4">
              {group.integrations.map((integration) => (
                <div
                  key={integration.name}
                  className="group flex flex-col items-center justify-center rounded-xl border border-white/10 bg-white/5 p-3 text-center"
                >
                  <Image
                    src={integration.imageSrc}
                    alt={integration.name}
                    width={80}
                    height={48}
                    className="object-contain"
                  />
                  <span className="mt-2 text-xs text-white/60 group-hover:text-white">
                    {integration.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
