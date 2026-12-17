import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Gallery } from '@/components/sections/Gallery';
import { StatsBand } from '@/components/sections/StatsBand';
import { CtaBanner } from '@/components/sections/CtaBanner';

export const metadata: Metadata = {
  title: 'Project Gallery | Additions, Remodeling & Exteriors',
  description:
    'Browse real addition, remodeling, siding and deck projects completed by FBS Construction across Massachusetts.',
  alternates: { canonical: '/gallery' },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Project Gallery"
        subtitle="Real transformations from real Massachusetts homes. See the FBS Construction difference."
        image="/images/project-townhomes.webp"
        imageAlt="Row of new construction townhomes built by FBS Construction"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Gallery' }]}
      />
      <Gallery />
      <StatsBand />
      <CtaBanner />
    </>
  );
}
