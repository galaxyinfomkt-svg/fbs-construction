import Image from 'next/image';
import Link from 'next/link';
import { site, services, coreCities, remodelingServices } from '@/lib/site';
import { PhoneIcon, MailIcon, PinIcon } from '../icons';

const year = 2026;

export function Footer() {
  return (
    <footer className="bg-charcoal text-white/70">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link
            href="/#home"
            aria-label={`${site.name} — back to top of home`}
            className="inline-flex px-2 py-1 transition-transform duration-300 hover:scale-105"
          >
            <Image
              src="/images/logo-dark.webp"
              alt={`${site.name} logo`}
              width={150}
              height={100}
              className="h-12 w-auto"
            />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Home additions and remodeling for Worcester County, Massachusetts — building out of
            Whitinsville since {site.founded}.
          </p>
          <p className="mt-4 text-xs font-semibold leading-relaxed text-white/90">
            {site.licenses.cslLabel}
            <br />
            {site.licenses.csl}
            <br />
            <span className="mt-1 inline-block">
              {site.licenses.hicLabel} {site.licenses.hic}
            </span>
          </p>
          <div className="mt-5 flex gap-3">
            <Social href={site.social.facebook} label="Facebook">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </Social>
            <Social href={site.social.instagram} label="Instagram">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
            </Social>
          </div>
        </div>

        <div>
          <h3 className="font-display text-base font-bold uppercase tracking-wide text-white">
            Additions &amp; Remodeling
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {remodelingServices.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="transition-colors hover:text-gold">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-bold uppercase tracking-wide text-white">
            Exterior
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="transition-colors hover:text-gold">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-bold uppercase tracking-wide text-white">
            Company
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link href="/services" className="hover:text-gold">Services</Link></li>
            <li><Link href="/projects" className="hover:text-gold">Our Projects</Link></li>
            <li><Link href="/gallery" className="hover:text-gold">Project Gallery</Link></li>
            <li><Link href="/blog" className="hover:text-gold">Blog</Link></li>
            <li><Link href="/#reviews" className="hover:text-gold">Reviews</Link></li>
            <li><Link href="/contact" className="hover:text-gold">Free Estimate</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-bold uppercase tracking-wide text-white">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={`tel:${site.phoneRaw}`} className="flex items-center gap-2.5 hover:text-gold">
                <PhoneIcon className="h-4 w-4 text-gold" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 text-[0.8rem] hover:text-gold">
                <MailIcon className="h-4 w-4 shrink-0 text-gold" /> {site.email}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.officeEmail}`} className="flex items-center gap-2.5 text-[0.8rem] hover:text-gold">
                <MailIcon className="h-4 w-4 shrink-0 text-gold" /> {site.officeEmail}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region} {site.address.postalCode}
              </span>
            </li>
          </ul>
          <p className="mt-4 text-xs">{site.hoursLabel}</p>
        </div>
      </div>

      {/* Service areas */}
      <div className="border-t border-white/10">
        <div className="container-x py-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-base font-bold uppercase tracking-wide text-white">
              Service Areas
            </h3>
            <Link
              href="/service-areas"
              className="text-xs font-bold uppercase tracking-wide text-gold hover:underline"
            >
              View all service areas →
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {coreCities.map((c) => (
              <Link
                key={c.slug}
                href={`/service-areas/${c.slug}`}
                className="rounded-full bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/75 ring-1 ring-white/10 transition-colors hover:bg-gold hover:text-charcoal hover:ring-gold"
              >
                {c.name}, MA
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved. {site.licenses.combined} · Fully insured.
          </p>
          <p className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            <Link href="/privacy" className="underline underline-offset-2 hover:text-gold">Privacy Policy</Link>
            <Link href="/terms" className="underline underline-offset-2 hover:text-gold">Terms &amp; Conditions</Link>
            <Link href="/sms-terms" className="underline underline-offset-2 hover:text-gold">SMS Terms</Link>
          </p>
          <p>
            Website by{' '}
            <a
              href="https://galaxyinfo.us"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold transition-colors hover:text-gold-light"
            >
              galaxyinfo.us
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-gold hover:text-charcoal"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        {children}
      </svg>
    </a>
  );
}
