import Image from 'next/image';
import Link from 'next/link';
import { PhoneIcon, ArrowDownIcon } from '@phosphor-icons/react/ssr';
import { site } from '@/lib/site';

type Crumb = { label: string; href?: string };

// Hero for the Our Work pages, in the home's type and colours: ink field,
// gold pill eyebrow, large Geist headline, gold and glass pill buttons.
// The photo sits beside the words instead of behind them, so it is seen whole.
export function WorkHero({
  crumbs,
  eyebrow,
  title,
  text,
  image,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  text: string;
  image: { src: string; alt: string };
}) {
  return (
    <section className="bg-ink pb-16 pt-32 text-white sm:pb-20 lg:pt-40">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {c.href ? (
                    <Link href={c.href} className="hover:text-gold">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-white/85">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <span aria-hidden>/</span>}
                </li>
              ))}
            </ol>
          </nav>
          <p className="mt-6 inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-gold ring-1 ring-white/15">
            {eyebrow}
          </p>
          <h1 className="mt-6 text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white/75">{text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#quote-bottom"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-base font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5 hover:bg-gold-light active:scale-[0.98]"
            >
              Get a free quote
              <ArrowDownIcon aria-hidden weight="bold" className="h-5 w-5" />
            </a>
            <a
              href={`tel:${site.phoneRaw}`}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-white/10 px-8 py-4 text-base font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/20 hover:ring-white/60"
            >
              <PhoneIcon aria-hidden weight="fill" className="h-5 w-5 text-gold" />
              {site.phone}
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-ink-soft lg:col-span-6">
          <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
