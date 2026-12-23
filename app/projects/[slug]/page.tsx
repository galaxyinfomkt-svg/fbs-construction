import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CheckCircleIcon, ArrowRightIcon } from '@phosphor-icons/react/ssr';
import { site } from '@/lib/site';
import { jobs, getJobBySlug } from '@/lib/jobs';
import { getService } from '@/lib/all-services';
import { WorkHero } from '@/components/work/WorkHero';
import { JobCard } from '@/components/work/JobCard';
import { PhotoGrid } from '@/components/work/PhotoGrid';
import { FinalCta } from '@/components/home/FinalCta';
import { LocalBody } from '@/components/local/LocalBody';
import { getWrittenProject } from '@/lib/local-written';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) return {};
  const title = job.title.includes(job.place) ? job.title : `${job.title} in ${job.place}`;
  const written = getWrittenProject(job.slug);
  return {
    title: { absolute: `${title} | ${site.name}` },
    description: written?.meta ?? job.summary,
    alternates: { canonical: `/projects/${job.slug}` },
    openGraph: {
      type: 'article',
      url: `${site.url}/projects/${job.slug}`,
      siteName: site.name,
      title: job.title,
      description: job.summary,
      images: [{ url: job.cover.src, alt: job.cover.alt }],
    },
  };
}

export default async function JobPage({ params }: Params) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) notFound();

  const service = getService(job.service);
  const written = getWrittenProject(job.slug);
  const url = `${site.url}/projects/${job.slug}`;
  const pool = jobs.filter((j) => j.slug !== job.slug);
  const others = [...pool.filter((j) => j.recent && j.pairs.length), ...pool].filter(
    (j, i, a) => a.findIndex((x) => x.slug === j.slug) === i,
  ).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: job.title,
        description: written?.meta ?? job.summary,
        inLanguage: 'en-US',
        about: { '@id': `${site.url}/#business` },
        primaryImageOfPage: { '@type': 'ImageObject', url: `${site.url}${job.cover.src}` },
      },
      {
        '@type': 'Service',
        name: service?.title ?? job.category,
        provider: { '@id': `${site.url}/#business` },
        areaServed: { '@type': 'AdministrativeArea', name: job.place },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
          { '@type': 'ListItem', position: 2, name: 'Our Work', item: `${site.url}/projects` },
          { '@type': 'ListItem', position: 3, name: job.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
    <main id="main">
      <WorkHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Our Work', href: '/projects' }, { label: job.place }]}
        eyebrow={`${job.category} · ${job.place}`}
        title={job.title}
        text={job.summary}
        image={job.cover}
      />

      {job.pairs.length > 0 && (
        <section className="bg-white py-20 sm:py-28">
          <div className="container-x">
            <p className="text-sm font-medium text-gold-dark">Same spot, before and after</p>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
              Before and after
            </h2>
            <div className="mt-12 space-y-14">
              {job.pairs.map((pair) => (
                <figure key={pair.label}>
                  <figcaption className="text-xl font-semibold tracking-[-0.01em] text-ink">{pair.label}</figcaption>
                  <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-4">
                    {[pair.before, pair.after].map((p, i) => (
                      <div key={p.src} className="relative aspect-[4/5] overflow-hidden rounded-card bg-paper sm:aspect-[4/3]">
                        <Image
                          src={p.src}
                          alt={p.alt}
                          fill
                          sizes="(min-width: 1280px) 600px, 50vw"
                          className="object-cover"
                        />
                        <span
                          className={`absolute left-3 top-3 rounded-full px-3.5 py-1.5 text-sm font-semibold sm:left-4 sm:top-4 ${
                            i === 0 ? 'bg-white/90 text-ink' : 'bg-gold text-ink'
                          }`}
                        >
                          {i === 0 ? 'Before' : 'After'}
                        </span>
                      </div>
                    ))}
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={`${job.pairs.length ? 'bg-paper' : 'bg-white'} py-20 sm:py-28`}>
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">What we did</h2>
            {job.brief && <p className="mt-5 text-lg leading-relaxed text-ink-muted">{job.brief}</p>}
            <dl className="mt-10 grid grid-cols-2 gap-6">
              {job.specs.map((s) => (
                <div key={s.label} className="border-l-2 border-gold pl-4">
                  <dt className="text-sm text-ink-muted">{s.label}</dt>
                  <dd className="mt-1 font-semibold leading-snug text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-7">
            <ul className="space-y-6">
              {job.work.map((w) => (
                <li key={w} className="flex gap-4">
                  <CheckCircleIcon aria-hidden weight="fill" className="mt-0.5 h-6 w-6 shrink-0 text-gold" />
                  <p className="text-[1.05rem] leading-relaxed text-ink">{w}</p>
                </li>
              ))}
            </ul>
            {job.outcome && (
              <p className="mt-10 rounded-card bg-ink p-7 text-lg leading-relaxed text-white/85">{job.outcome}</p>
            )}
          </div>
        </div>
      </section>

      {written && <LocalBody doc={written} faqTitle="Questions about a job like this" />}

      {job.video && (
        <section className={`${job.pairs.length ? 'bg-white' : 'bg-paper'} py-20 sm:py-28`}>
          <div className="container-x">
            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">Walkthrough</h2>
            <video
              src={job.video}
              controls
              playsInline
              preload="metadata"
              aria-label={`Walkthrough video of ${job.title} in ${job.place}`}
              className="mt-10 max-h-[80vh] w-full rounded-card bg-ink"
            />
          </div>
        </section>
      )}

      {job.photos.length > 0 && (
        <section className={`${job.video ? 'bg-paper' : 'bg-white'} py-20 sm:py-28`}>
          <div className="container-x">
            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">More photos</h2>
            <p className="mt-4 text-lg text-ink-muted">The finished job first, then the work in progress. Tap a photo to see it larger.</p>
            <div className="mt-10">
              <PhotoGrid photos={job.photos} />
            </div>
            {service && (
              <Link
                href={`/services/${service.slug}`}
                className="group mt-10 inline-flex items-center gap-2 text-base font-semibold text-ink underline decoration-gold decoration-2 underline-offset-[6px] hover:decoration-ink"
              >
                More about {service.title.toLowerCase()}
                <ArrowRightIcon aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
    <aside aria-label="More jobs">
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">More jobs</h2>
            <Link href="/projects" className="font-semibold text-ink underline decoration-gold decoration-2 underline-offset-[6px] hover:decoration-ink">
              See all our work
            </Link>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <JobCard key={o.slug} job={o} />
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </aside>
    </>
  );
}
