import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

interface Props {
  brand: string;
  description: string;
  columns: FooterColumn[];
  copyright: string;
}

export default function Footer({ brand, description, columns, copyright }: Props) {
  return (
    <footer className="border-t border-transparent bg-black text-white">
      <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500" />
              <span className="text-xl font-semibold">{brand}</span>
            </div>
            <p className="mt-4 text-sm text-white/60">{description}</p>
            <div className="mt-6 flex items-center gap-2">
              <Badge variant="outline" className="border-white/20 text-white/70">
                SOC2
              </Badge>
              <Badge variant="outline" className="border-white/20 text-white/70">
                GDPR
              </Badge>
            </div>
            <div className="mt-6 flex gap-3">
              {["LinkedIn", "X", "YouTube"].map((social) => (
                <Link
                  key={social}
                  href="#"
                  className="text-sm font-medium text-white/60 hover:text-white"
                >
                  {social}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
                  {column.title}
                </h4>
                <div className="mt-4 flex flex-col gap-3">
                  {column.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h5 className="text-base font-semibold">Stay ahead with InsightFlow</h5>
              <p className="text-sm text-white/60">
                Monthly insights, product updates, and AI analytics tips.
              </p>
            </div>
            <form className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Work email"
                className={cn(
                  "h-11 flex-1 rounded-xl border border-white/10 bg-black/40 px-4 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500"
                )}
              />
              <button className="h-11 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 px-6 text-sm font-semibold">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 text-xs text-white/50">{copyright}</div>
      </div>
    </footer>
  );
}
