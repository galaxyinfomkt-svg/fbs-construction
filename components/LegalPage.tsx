import Link from 'next/link';
import { PageHero } from './PageHero';
import { site } from '@/lib/site';

// Shared shell for /privacy, /terms and /sms-terms.
// Carriers want a single SMS opt-in (the chat widget) on
// the page they review, so no phone-collecting form may appear on these pages.
export const LEGAL_UPDATED = 'December 14, 2026';

export function LegalPage({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero title={title} subtitle={subtitle} crumbs={[{ label: 'Home', href: '/' }, { label: title }]} showCtas={false} />
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-3xl space-y-10 px-5 text-base leading-relaxed text-ink-muted">
          <p className="text-sm">Last updated: {LEGAL_UPDATED}</p>
          {children}
          <Block title="Contact us">
            <p>
              FBS Construction, Inc.
              <br />
              {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}
              <br />
              Phone: <a className="font-semibold text-ink underline" href={`tel:${site.phoneRaw}`}>{site.phone}</a>
              <br />
              Email: <a className="font-semibold text-ink underline" href={`mailto:${site.email}`}>{site.email}</a> or <a className="font-semibold text-ink underline" href={`mailto:${site.officeEmail}`}>{site.officeEmail}</a>
            </p>
            <p>
              <A href="/privacy">Privacy Policy</A> · <A href="/terms">Terms &amp; Conditions</A> · <A href="/sms-terms">SMS Terms</A>
            </p>
          </Block>
        </div>
      </section>
    </>
  );
}

export function Block({ title, id, children }: { title: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 space-y-4">
      <h2 className="font-display text-2xl font-bold tracking-tight text-ink">{title}</h2>
      {children}
    </section>
  );
}

export function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="ml-5 list-disc space-y-2">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="font-semibold text-ink underline underline-offset-2">{children}</Link>;
}
