import type { Metadata } from 'next';
import { site } from '@/lib/site';
import { jobs } from '@/lib/jobs';
import { WorkHero } from '@/components/work/WorkHero';
import { JobCard } from '@/components/work/JobCard';
import { Credentials } from '@/components/home/Credentials';
import { FinalCta } from '@/components/home/FinalCta';

// Our Work. Since 17/12/2026 this is the only photo page on the site:
// /gallery and /portfolio (and every /portfolio/<job>) 301 here.

const recent = jobs.filter((j) => j.recent);
const earlier = jobs.filter((j) => !j.recent);
const featured = recent[0];

export const metadata: Metadata = {
  title: { absolute: `Our Work: Before and After Photos of Real Jobs | ${site.name}` },
  description:
    'Real FBS Construction jobs in Massachusetts, one page per job: before and after photos side by side, what we found and what we did. Additions, siding, decks, sunrooms and new construction.',
  alternates: { canonical: '/projects' },
  openGraph: {
    type: 'website',
    url: `${site.url}/projects`,
    siteName: site.name,
    title: `Our Work | ${site.name}`,
    description: 'Real jobs, one page each, with before and after photos.',
    images: [{ url: featured.cover.src, alt: featured.cover.alt }],
  },
};

export default function ProjectsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${site.url}/projects#webpage`,
        url: `${site.url}/projects`,
        name: `Our Work | ${site.name}`,
        inLanguage: 'en-US',
        about: { '@id': `${site.url}/#business` },
      },
      {
        '@type': 'ItemList',
        itemListElement: jobs.map((j, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: j.title,
          url: `${site.url}/projects/${j.slug}`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
          { '@type': 'ListItem', position: 2, name: 'Our Work', item: `${site.url}/projects` },
        ],
      },
    ],
  };

  return (
    <>
    <main id="main">
      <WorkHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Our Work' }]}
        eyebrow={`${jobs.length} real jobs · Massachusetts`}
        title="Our work, job by job"
        text="Every photo on these pages is from an FBS job site. Pick a job to see it before and after, side by side, and what we did in between."
        image={featured.cover}
      />

      <section id="jobs" className="scroll-mt-28 bg-white py-20 sm:py-28">
        <div className="container-x">
          <p className="text-sm font-medium text-gold-dark">Recent jobs</p>
          <h2 className="mt-3 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
            Before and after
          </h2>
          <p className="mt-4 max-w-[60ch] text-lg text-ink-muted">
            Our latest jobs, with the photos from the day we started next to the day we finished.
          </p>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((j, i) => (
              <JobCard key={j.slug} job={j} priority={i < 3} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x">
          <p className="text-sm font-medium text-gold-dark">Earlier jobs</p>
          <h2 className="mt-3 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
            More exteriors and decks
          </h2>
          <p className="mt-4 max-w-[60ch] text-lg text-ink-muted">
            Siding, garage doors, decks and new construction from our earlier seasons.
          </p>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {earlier.map((j) => (
              <JobCard key={j.slug} job={j} />
            ))}
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
    <aside aria-label="More from FBS">
      <Credentials />
      <FinalCta />
    </aside>
    </>
  );
}
