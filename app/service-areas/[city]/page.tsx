import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Geist } from 'next/font/google';
import { cities, getCity } from '@/lib/cities';
import { site } from '@/lib/site';
import { allServices } from '@/lib/all-services';
import { buildCityPage } from '@/lib/local-copy';
import { HomeHero } from '@/components/home/HomeHero';
import { QuoteSection } from '@/components/home/QuoteSection';
import { Credentials } from '@/components/home/Credentials';
import { ProcessTimeline } from '@/components/home/ProcessTimeline';
import { ProjectsMasonry } from '@/components/home/ProjectsMasonry';
import { WinterBand } from '@/components/home/WinterBand';
import { FinalCta } from '@/components/home/FinalCta';
import { LocalIntro, LocalWhy, LocalServices, LocalFaq, NearbyTowns } from '@/components/local/LocalSections';
import { LocalBody } from '@/components/local/LocalBody';
import { getWrittenCity } from '@/lib/local-written';

const geist = Geist({ subsets: ['latin'], display: 'swap', variable: '--font-geist' });

type Params = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { city } = await params;
  const found = getCity(city);
  if (!found) return {};
  const page = buildCityPage(found, allServices);
  const written = getWrittenCity(found.slug);
  const description = written?.meta || page.metaDescription;
  return {
    title: { absolute: page.metaTitle },
    description,
    alternates: { canonical: `/service-areas/${found.slug}` },
    openGraph: {
      type: 'website',
      url: `${site.url}/service-areas/${found.slug}`,
      siteName: site.name,
      title: page.metaTitle,
      description,
      images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: `${site.name} in ${found.name}, MA` }],
    },
  };
}

export default async function CityPage({ params }: Params) {
  const { city } = await params;
  const found = getCity(city);
  if (!found) notFound();

  const page = buildCityPage(found, allServices);
  const written = getWrittenCity(found.slug);
  const faq = written ? written.faqs : page.faq;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${site.url}/service-areas/${found.slug}#webpage`,
        url: `${site.url}/service-areas/${found.slug}`,
        name: page.metaTitle,
        description: written?.meta || page.metaDescription,
        inLanguage: 'en-US',
        about: { '@id': `${site.url}/#business` },
      },
      {
        '@type': 'Service',
        name: `Home additions and remodeling in ${found.name}, MA`,
        serviceType: 'Home additions and remodeling',
        provider: { '@id': `${site.url}/#business` },
        areaServed: { '@type': 'City', name: `${found.name}, MA` },
        url: `${site.url}/service-areas/${found.slug}`,
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
          { '@type': 'ListItem', position: 2, name: 'Service Areas', item: `${site.url}/service-areas` },
          {
            '@type': 'ListItem',
            position: 3,
            name: `${found.name}, MA`,
            item: `${site.url}/service-areas/${found.slug}`,
          },
        ],
      },
    ],
  };

  // The order of the middle sections is chosen per town, so two city pages do
  // not scroll the same way either.
  const blocks: Record<string, React.ReactNode> = {
    'local-intro': <LocalIntro key="intro" page={page} />,
    'what-we-build': (
      <LocalServices key="services" city={found} services={allServices} title="What we build in this town" />
    ),
    'why-this-town': <LocalWhy key="why" page={page} />,
    process: <ProcessTimeline key="process" />,
    gallery: <ProjectsMasonry key="gallery" />,
    credentials: <Credentials key="credentials" />,
    nearby: <NearbyTowns key="nearby" page={page} />,
    faq: <LocalFaq key="faq" page={page} />,
  };

  // Page's own words (fase 2): only this goes inside <main> (hero and quote strip sit above it). The blocks that
  // repeat on every town page (other services, process, gallery, credentials,
  // nearby towns, winter band, final call) sit after it in an <aside>.
  const own = ['local-intro', 'why-this-town', 'faq'];
  return (
    <div className={geist.variable}>
      <HomeHero
        eyebrow={`Licensed MA builder · serving ${found.name}`}
        title={page.heroTitle}
        subtitle={page.heroSubtitle}
        ariaLabel={`FBS Construction in ${found.name}, Massachusetts`}
      />
      <QuoteSection
        title={`Free quote in ${found.name}`}
        text={page.cta}
        instance={`city-${found.slug}`}
      />
      <main id="main">
        {written ? (
          <LocalBody doc={written} faqTitle={page.faqTitle} />
        ) : (
          page.sections.filter((name) => own.includes(name)).map((name) => blocks[name])
        )}
      </main>
      <aside aria-label="More from FBS Construction">
        {page.sections.filter((name) => !own.includes(name)).map((name) => blocks[name])}
        <WinterBand />
        <FinalCta />
      </aside>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
