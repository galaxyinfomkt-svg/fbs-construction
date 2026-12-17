import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Geist } from 'next/font/google';
import { site } from '@/lib/site';
import { portfolio } from '@/lib/portfolio';
import { QuoteSection } from '@/components/home/QuoteSection';
import { Credentials } from '@/components/home/Credentials';
import { FinalCta } from '@/components/home/FinalCta';

const geist = Geist({ subsets: ['latin'], display: 'swap', variable: '--font-geist' });

export const metadata: Metadata = {
  title: { absolute: `Portfolio: Recent Siding, Deck and Renovation Projects | ${site.name}` },
  description:
    'Recent FBS Construction jobs in Groton, Billerica, Pepperell, Windham, Brockton, Foxboro and North Andover, with before, during and after photos of each one.',
  alternates: { canonical: '/portfolio' },
  openGraph: {
    type: 'website',
    url: `${site.url}/portfolio`,
    siteName: site.name,
    title: `Portfolio | ${site.name}`,
    description: 'Recent jobs with before, during and after photos.',
    images: [{ url: portfolio[0].cover, width: 1600, height: 1200, alt: portfolio[0].coverAlt }],
  },
};

export default function PortfolioPage() {
  const featured = portfolio.find((j) => j.slug === 'groton-siding-windows-deck-and-front-porch') ?? portfolio[0];
  const total = portfolio.reduce((n, j) => n + j.photos.length, 0);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${site.url}/portfolio#webpage`,
        url: `${site.url}/portfolio`,
        name: `Portfolio | ${site.name}`,
        inLanguage: 'en-US',
        about: { '@id': `${site.url}/#business` },
      },
      {
        '@type': 'ItemList',
        itemListElement: portfolio.map((j, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: j.title,
          url: `${site.url}/portfolio/${j.slug}`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
          { '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${site.url}/portfolio` },
        ],
      },
    ],
  };

  return (
    <div className={geist.variable}>
      <section className="relative isolate flex min-h-[78vh] items-end overflow-hidden bg-ink font-geist text-white">
        <Image src={featured.cover} alt={featured.coverAlt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
        <div className="container-x pb-16 pt-40 sm:pb-24">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gold">Portfolio</p>
          <h1 className="mt-4 max-w-[18ch] text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl">
            Recent work, job by job
          </h1>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-white/80">
            {portfolio.length} recent Massachusetts jobs and {total} photos from our own job sites. Open any job to see it before, during and
            after.
          </p>
          <a
            href="#jobs"
            className="mt-8 inline-flex rounded-full bg-gold px-8 py-4 font-semibold text-ink transition hover:bg-white"
          >
            See the jobs
          </a>
        </div>
      </section>

      <section id="jobs" className="scroll-mt-24 bg-white py-20 font-geist sm:py-28">
        <div className="container-x">
          <h2 className="max-w-[22ch] text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
            Every job has its own page
          </h2>
          <p className="mt-4 max-w-[62ch] text-lg text-gray-600">
            Real photos from FBS crews, no stock images. Older jobs are on our{' '}
            <Link href="/projects" className="font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4">
              projects page
            </Link>
            .
          </p>
          <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {portfolio.map((j) => (
              <Link key={j.slug} href={`/portfolio/${j.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-ink">
                  <Image
                    src={j.cover}
                    alt={j.coverAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-gold backdrop-blur-sm">
                    {j.category}
                  </span>
                </div>
                <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-ink-muted">
                  {j.city}, MA · {j.photos.length} photos
                </p>
                <h3 className="mt-2 text-xl font-semibold leading-snug text-ink group-hover:underline group-hover:decoration-gold group-hover:decoration-2 group-hover:underline-offset-4">
                  {j.title}
                </h3>
                <p className="mt-2 text-[0.98rem] leading-relaxed text-gray-600">{j.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <QuoteSection
        title="Want something like one of these?"
        text="Send the form or call. We will come out, look at the house and put a real number in writing."
        instance="portfolio"
      />
      <Credentials />
      <FinalCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
