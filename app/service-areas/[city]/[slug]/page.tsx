import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Geist } from 'next/font/google';
import { getCity } from '@/lib/cities';
import { site } from '@/lib/site';
import { allServices, writtenOnlyServices, getService } from '@/lib/all-services';
import { buildCityServicePage } from '@/lib/local-copy';
import { HomeHero } from '@/components/home/HomeHero';
import { QuoteSection } from '@/components/home/QuoteSection';
import { Credentials } from '@/components/home/Credentials';
import { ProcessTimeline } from '@/components/home/ProcessTimeline';
import { ProjectsMasonry } from '@/components/home/ProjectsMasonry';
import { WinterBand } from '@/components/home/WinterBand';
import { FinalCta } from '@/components/home/FinalCta';
import { LocalIntro, LocalWhy, LocalServices, LocalFaq, NearbyTowns } from '@/components/local/LocalSections';
import { LocalBody } from '@/components/local/LocalBody';
import { cityServicePairs, getWrittenCityService, hasCityServicePage } from '@/lib/local-written';

const geist = Geist({ subsets: ['latin'], display: 'swap', variable: '--font-geist' });

type Params = { params: Promise<{ city: string; slug: string }> };

export function generateStaticParams() {
  return cityServicePairs();
}

function build(citySlug: string, serviceSlug: string) {
  const city = getCity(citySlug);
  const service = getService(serviceSlug);
  if (!city || !service || !hasCityServicePage(city.slug, service.slug)) return null;
  const index = [...allServices, ...writtenOnlyServices].findIndex((s) => s.slug === service.slug);
  return { city, service, page: buildCityServicePage(city, service, index) };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { city, slug } = await params;
  const built = build(city, slug);
  if (!built) return {};
  const { page, city: found, service } = built;
  const written = getWrittenCityService(found.slug, service.slug);
  const description = written?.meta || page.metaDescription;
  return {
    title: { absolute: page.metaTitle },
    description,
    alternates: { canonical: `/service-areas/${found.slug}/${service.slug}` },
    openGraph: {
      type: 'website',
      url: `${site.url}/service-areas/${found.slug}/${service.slug}`,
      siteName: site.name,
      title: page.metaTitle,
      description,
      images: [
        service.image
          ? { url: service.image, width: 1400, height: 1050, alt: service.imageAlt ?? service.title }
          : { url: '/images/og-image.png', width: 1200, height: 630, alt: `${site.name} in ${found.name}, MA` },
      ],
    },
  };
}

export default async function CityServicePage({ params }: Params) {
  const { city, slug } = await params;
  const built = build(city, slug);
  if (!built) notFound();
  const { city: found, service, page } = built;
  const written = getWrittenCityService(found.slug, service.slug);
  const faq = written ? written.faqs : page.faq;

  const url = `${site.url}/service-areas/${found.slug}/${service.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.metaTitle,
        description: written?.meta || page.metaDescription,
        inLanguage: 'en-US',
        about: { '@id': `${site.url}/#business` },
      },
      {
        '@type': 'Service',
        name: `${service.title} in ${found.name}, MA`,
        description: written?.meta || page.metaDescription,
        serviceType: service.title,
        provider: { '@id': `${site.url}/#business` },
        areaServed: { '@type': 'City', name: `${found.name}, MA` },
        url,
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
          { '@type': 'ListItem', position: 4, name: `${service.title} in ${found.name}`, item: url },
        ],
      },
    ],
  };

  const blocks: Record<string, React.ReactNode> = {
    'local-intro': <LocalIntro key="intro" page={page} />,
    'what-we-build': (
      <LocalServices
        key="services"
        city={found}
        services={allServices}
        title={`Other work we do in ${found.name}`}
        currentSlug={service.slug}
      />
    ),
    'why-this-town': <LocalWhy key="why" page={page} />,
    process: <ProcessTimeline key="process" />,
    gallery: <ProjectsMasonry key="gallery" />,
    credentials: <Credentials key="credentials" />,
    nearby: <NearbyTowns key="nearby" page={page} serviceSlug={service.slug} />,
    faq: <LocalFaq key="faq" page={page} />,
  };

  // Page's own words (fase 2): only this goes inside <main> (hero and quote strip sit above it). The blocks that
  // repeat on every town page (other services, process, gallery, credentials,
  // nearby towns, winter band, final call) sit after it in an <aside>.
  const own = ['local-intro', 'why-this-town', 'faq'];
  return (
    <div className={geist.variable}>
      <HomeHero
        eyebrow={`${service.title} · ${found.name}, MA`}
        title={page.heroTitle}
        subtitle={page.heroSubtitle}
        ariaLabel={`${service.title} in ${found.name}, Massachusetts`}
      />
      <QuoteSection
        title={`Free quote for ${service.title.toLowerCase()} in ${found.name}`}
        text={page.cta}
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
