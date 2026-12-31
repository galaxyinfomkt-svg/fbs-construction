import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import { PhoneIcon, ArrowRightIcon, ShieldIcon } from './icons';
import { LeadForm } from './LeadForm';
import { HeroActions } from './HeroActions';
import { hero } from '@/lib/home';

type Crumb = { label: string; href?: string };

export function PageHero({
  title,
  subtitle,
  image,
  imageAlt,
  crumbs,
  showCtas = true,
  showForm = true,
}: {
  title: string;
  subtitle?: string;
  /** Optional: the Additions & Remodeling pages have no photo of their own yet,
   *  so they render the same hero on a plain charcoal field instead of stock. */
  image?: string;
  imageAlt?: string;
  crumbs: Crumb[];
  showCtas?: boolean;
  showForm?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-charcoal pt-32 pb-16 lg:pt-40 md:pb-20">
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
        className={`container-x relative z-10 grid items-center gap-6 lg:gap-10 ${
          showForm ? 'lg:grid-cols-[1fr_27rem]' : ''
        }`}
      >
        <div className={showForm ? 'max-lg:text-center' : ''}>
          {showForm && (
            <p className="mx-auto w-fit rounded-full bg-gold px-4 py-1.5 text-sm font-medium text-ink lg:hidden">{hero.eyebrow}</p>
          )}
          <nav aria-label="Breadcrumb" className={`mb-4 animate-fadeUp ${showForm ? 'max-lg:hidden' : ''}`}>
            <ol className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-white/60">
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
            className={`max-w-3xl font-semibold leading-[1.05] tracking-[-0.035em] text-white animate-fadeUp sm:text-5xl lg:text-6xl ${
              showForm ? 'text-[2.5rem] max-lg:mx-auto max-lg:mt-5 max-lg:text-balance' : 'text-4xl'
            }`}
            style={{ animationDelay: '80ms' }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`mt-4 max-w-2xl text-lg text-white/85 animate-fadeUp ${showForm ? 'max-lg:mx-auto max-lg:max-w-[26rem] max-lg:text-balance' : ''}`}
              style={{ animationDelay: '160ms' }}
            >
              {subtitle}
            </p>
          )}
          {showForm && (
            <div className="mx-auto max-w-[27rem]">
              <HeroActions href="#get-estimate" />
            </div>
          )}
          {showCtas && (
            <div
              className={`mt-7 flex-col gap-3 sm:flex-row animate-fadeUp ${showForm ? 'hidden lg:flex' : 'flex'}`}
              style={{ animationDelay: '240ms' }}
            >
              {showForm ? (
                <a href="#get-estimate" className="btn-primary shine">
                  Get Free Estimate
                  <ArrowRightIcon className="h-5 w-5" />
                </a>
              ) : (
                <Link href="/contact" className="btn-primary shine">
                  Get Free Estimate
                  <ArrowRightIcon className="h-5 w-5" />
                </Link>
              )}
              <a href={`tel:${site.phoneRaw}`} className="btn-outline">
                <PhoneIcon className="h-5 w-5" />
                {site.phone}
              </a>
            </div>
          )}
          {!image && (
            <p
              className={`mt-6 items-center gap-2 text-sm text-white/70 animate-fadeUp ${showForm ? 'hidden lg:flex' : 'flex'}`}
              style={{ animationDelay: '320ms' }}
            >
              <ShieldIcon className="h-4 w-4 text-gold" />
              {site.licenses.combined} · Fully insured · {site.hoursLabel}
            </p>
          )}
        </div>

        {showForm && (
          <div
            id="get-estimate"
            className="mx-auto w-full max-w-[27rem] animate-fadeUp scroll-mt-32 max-lg:scroll-mt-2 lg:mx-0 lg:max-w-none"
            style={{ animationDelay: '200ms' }}
          >
            <div className="relative">
              <div
                className="absolute -inset-1 -z-10 rounded-3xl bg-gradient-to-br from-gold/40 to-gold/0 blur-xl"
                aria-hidden
              />
              <div className="rounded-2xl border border-white/15 bg-white/95 p-5 max-lg:border-t-[6px] max-lg:border-t-gold shadow-2xl backdrop-blur-md sm:p-6">
                <h2 className="relative z-10 text-xl font-semibold tracking-[-0.02em] text-charcoal max-lg:text-center">
                  Get Your Free Estimate
                </h2>
                <div className="-mt-5">
                  <LeadForm eager />
                </div>
                <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-[11px] text-gray-400">
                  <ShieldIcon className="h-3.5 w-3.5" />
                  Licensed &amp; insured · Your info stays private
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
