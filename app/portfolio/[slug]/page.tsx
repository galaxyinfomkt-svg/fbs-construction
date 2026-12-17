import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Geist } from 'next/font/google';
import { CheckCircleIcon, ArrowRightIcon } from '@phosphor-icons/react/ssr';
import { site } from '@/lib/site';
import { portfolio, getJob } from '@/lib/portfolio';
import { getService } from '@/lib/all-services';
import { QuoteSection } from '@/components/home/QuoteSection';
import { Credentials } from '@/components/home/Credentials';
import { FinalCta } from '@/components/home/FinalCta';

const geist = Geist({ subsets: ['latin'], display: 'swap', variable: '--font-geist' });
type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return portfolio.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) return {};
  const first = job.photos.find((p) => p.src === job.cover) ?? job.photos[0];
  return {
    title: { absolute: `${job.title} in ${job.city}, MA | ${site.name}` },
    description: job.summary,
    alternates: { canonical: `/portfolio/${job.slug}` },
    openGraph: {
      type: 'article',
      url: `${site.url}/portfolio/${job.slug}`,
      siteName: site.name,
      title: `${job.title} in ${job.city}, MA`,
      description: job.summary,
      images: [{ url: first.src, width: first.w, height: first.h, alt: first.alt }],
    },
  };
}

const stages = ['Before', 'During', 'After'] as const;

export default async function PortfolioJobPage({ params }: Params) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();
  const service = getService(job.service);
  const others = portfolio.filter((j) => j.slug !== job.slug).slice(0, 3);
  const url = `${site.url}/portfolio/${job.slug}`;
  const cover = job.photos.find((p) => p.src === job.cover) ?? job.photos[0];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: `${job.title} in ${job.city}, MA`,
        description: job.summary,
        inLanguage: 'en-US',
        about: { '@id': `${site.url}/#business` },
        primaryImageOfPage: { '@type': 'ImageObject', url: `${site.url}${cover.src}` },
      },
      {
        '@type': 'ImageGallery',
        name: job.title,
        image: job.photos.map((p) => ({ '@type': 'ImageObject', contentUrl: `${site.url}${p.src}`, caption: p.alt })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
          { '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${site.url}/portfolio` },
          { '@type': 'ListItem', position: 3, name: job.title, item: url },
        ],
      },
    ],
  };

  return (
    <div className={geist.variable}>
      <section className="relative isolate flex min-h-[80vh] items-end overflow-hidden bg-ink font-geist text-white">
        <Image src={cover.src} alt={cover.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/50 to-ink/5" />
        <div className="container-x pb-14 pt-40 sm:pb-20">
          <nav aria-label="Breadcrumb" className="text-sm text-white/70">
            <Link href="/portfolio" className="underline decoration-gold decoration-2 underline-offset-4">
              Portfolio
            </Link>{' '}
            / {job.city}, MA
          </nav>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-gold">
            {job.category} · {job.city}, MA
          </p>
          <h1 className="mt-3 max-w-[22ch] text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl">{job.title}</h1>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-white/80">{job.summary}</p>
        </div>
      </section>

      <section className="bg-paper py-14 font-geist sm:py-16">
        <div className="container-x grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Location', value: `${job.city}, MA` },
            { label: 'Type of work', value: job.category },
            { label: 'Photos', value: `${job.photos.length} from the job site` },
            { label: 'Licensed', value: `CSL ${site.licenses.csl} · HIC ${site.licenses.hic}` },
          ].map((s) => (
            <div key={s.label} className="border-l-2 border-gold pl-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">{s.label}</p>
              <p className="mt-2 text-[1.05rem] font-semibold leading-snug text-ink">{s.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20 font-geist sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="max-w-[16ch] text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl">
              What we did
            </h2>
          </div>
          <ul className="space-y-5 lg:col-span-8">
            {job.scope.map((s) => (
              <li key={s} className="flex gap-4">
                <CheckCircleIcon aria-hidden weight="fill" className="mt-1 h-6 w-6 shrink-0 text-gold" />
                <p className="text-[1.05rem] leading-relaxed text-gray-700">{s}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {job.video && (
        <section className="bg-white pb-20 font-geist">
          <div className="container-x">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">Walkthrough</h2>
            <video
              src={job.video}
              controls
              playsInline
              preload="metadata"
              aria-label={`Walkthrough video of ${job.title} in ${job.city}, MA`}
              className="mt-8 max-h-[80vh] w-full rounded-card bg-ink"
            />
          </div>
        </section>
      )}

      {stages.map((st) => {
        const list = job.photos.filter((p) => p.stage === st);
        if (!list.length) return null;
        return (
          <section key={st} className={`${st === 'After' ? 'bg-ink' : 'bg-paper'} py-16 font-geist sm:py-20`}>
            <div className="container-x">
              <h2
                className={`text-3xl font-semibold tracking-[-0.03em] sm:text-4xl ${st === 'After' ? 'text-white' : 'text-ink'}`}
              >
                {st === 'Before' ? 'Before' : st === 'During' ? 'During the work' : 'After'}
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((p, i) => (
                  <figure
                    key={p.src}
                    className={`overflow-hidden rounded-card bg-ink ${st === 'After' && i === 0 && list.length > 2 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
                  >
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={p.src}
                        alt={p.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <QuoteSection
        title="Want a result like this?"
        text="Send the form or call. We will come out, look at your house and put a real number in writing."
        instance={`portfolio-${job.slug}`}
      />

      {service && (
        <section className="bg-paper py-14 font-geist">
          <div className="container-x">
            <Link
              href={`/services/${service.slug}`}
              className="group inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 font-semibold text-white transition hover:bg-gold hover:text-ink"
            >
              More on {service.title.toLowerCase()}
              <ArrowRightIcon aria-hidden weight="bold" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      )}

      <section className="bg-white py-20 font-geist sm:py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">More jobs</h2>
            <Link href="/portfolio" className="font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4">
              See the whole portfolio
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/portfolio/${o.slug}`} className="group overflow-hidden rounded-card border border-gray-200 transition hover:border-gold">
                <div className="relative aspect-[4/3] bg-ink">
                  <Image src={o.cover} alt={o.coverAlt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
                <p className="px-5 py-5 font-semibold leading-snug text-ink">{o.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Credentials />
      <FinalCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
