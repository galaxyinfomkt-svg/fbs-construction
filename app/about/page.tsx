import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { About } from '@/components/sections/About';
import { WhyUs } from '@/components/sections/WhyUs';
import { StatsBand } from '@/components/sections/StatsBand';
import { Process } from '@/components/sections/Process';
import { Reviews } from '@/components/sections/Reviews';
import { CtaBanner } from '@/components/sections/CtaBanner';

export const metadata: Metadata = {
  title: 'About Us | Additions & Remodeling in MA',
  description:
    'Learn about FBS Construction Inc — a licensed and insured Massachusetts contractor for home additions, remodeling, siding and decks, serving Worcester County and nearby towns.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
    <main id="main">
      <PageHero
        title="About FBS Construction"
        subtitle="Home additions, remodeling and exteriors from Whitinsville, MA — 15+ years of craftsmanship."
        image="/images/about-deck-white.webp"
        imageAlt="FBS Construction completed home exterior project in Massachusetts"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />
      <About />
      <WhyUs />
    </main>
    <aside aria-label="More from FBS">
      <StatsBand />
      <Process />
      <Reviews />
      <CtaBanner />
    </aside>
    </>
  );
}
