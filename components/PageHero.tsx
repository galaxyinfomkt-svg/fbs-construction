import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import { PhoneIcon, ArrowRightIcon, ShieldIcon } from './icons';
import { OpenChatButton } from './OpenChatButton';

type Crumb = { label: string; href?: string };

export function PageHero({
  title,
  subtitle,
  image,
  imageAlt,
  crumbs,
  showCtas = true,
}: {
  title: string;
  subtitle?: string;
  /** Optional: the Additions & Remodeling pages have no photo of their own yet,
   *  so they render the same hero on a plain charcoal field instead of stock. */
  image?: string;
  imageAlt?: string;
  crumbs: Crumb[];
  showCtas?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-charcoal pt-32 pb-16 md:pt-40 md:pb-20">
      {image ? (
        <Image
          src={image}
          alt={imageAlt || title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(1200px_500px_at_15%_-10%,rgba(226,186,56,0.18),transparent_60%)]"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/85 to-charcoal/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />

      <div
        className="container-x relative z-10"
      >
        <div>
          <nav aria-label="Breadcrumb" className="mb-4 animate-fadeUp">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-white/60">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {c.href ? (
                    <Link href={c.href} className="transition-colors hover:text-gold">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-gold">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <span className="text-white/30">/</span>}
                </li>
              ))}
            </ol>
          </nav>
          <h1
            className="max-w-3xl font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight text-white animate-fadeUp sm:text-5xl lg:text-6xl"
            style={{ animationDelay: '80ms' }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className="mt-4 max-w-2xl text-lg text-white/85 animate-fadeUp"
              style={{ animationDelay: '160ms' }}
            >
              {subtitle}
            </p>
          )}
          {showCtas && (
            <div
              className="mt-7 flex flex-col gap-3 sm:flex-row animate-fadeUp"
              style={{ animationDelay: '240ms' }}
            >
              <OpenChatButton className="btn-primary shine">
                Get Free Estimate
                <ArrowRightIcon className="h-5 w-5" />
              </OpenChatButton>
              <a href={`tel:${site.phoneRaw}`} className="btn-outline">
                <PhoneIcon className="h-5 w-5" />
                {site.phone}
              </a>
            </div>
          )}
          {!image && (
            <p
              className="mt-6 flex items-center gap-2 text-sm text-white/70 animate-fadeUp"
              style={{ animationDelay: '320ms' }}
            >
              <ShieldIcon className="h-4 w-4 text-gold" />
              {site.licenses.combined} · Fully insured · {site.hoursLabel}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
