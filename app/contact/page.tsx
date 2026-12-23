import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Contact } from '@/components/sections/Contact';
import { Faq } from '@/components/sections/Faq';

export const metadata: Metadata = {
  title: 'Contact Us | Free Estimate in Whitinsville, MA',
  description:
    'Contact FBS Construction Inc for a free, no-obligation estimate on home additions, remodeling, siding or decks. Call (774) 458-7891 or request a quote online.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <main id="main">
      <PageHero
        title="Get In Touch"
        subtitle="Ready to transform your home? Request your free, no-obligation estimate today."
        image="/images/project-deck-white.webp"
        imageAlt="Contact FBS Construction for a free estimate"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />
      <Contact showForm={false} />
      <Faq />
    </main>
  );
}
