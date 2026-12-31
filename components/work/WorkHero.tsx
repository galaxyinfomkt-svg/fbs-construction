import Image from 'next/image';
import Link from 'next/link';
import { PhoneIcon } from '@phosphor-icons/react/ssr';
import { site } from '@/lib/site';
import { hero } from '@/lib/home';
import { LeadForm } from '@/components/LeadForm';
import { HeroActions } from '@/components/HeroActions';

type Crumb = { label: string; href?: string };

// Hero for the Our Work pages, in the home's type and colours: ink field,
// gold pill eyebrow, large Geist headline. The job photo is the background and
// the quote form sits beside the words, in the first screen (id="estimate").
export function WorkHero({
  crumbs,
  eyebrow,
  title,
  text,
  image,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  text: string;
  image: { src: string; alt: string };
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/75 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink/90 lg:via-ink/70 lg:to-ink/35" />
      <div className="container-x grid gap-x-14 pb-12 pt-32 lg:min-h-[min(100dvh,50rem)] lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[1fr_auto_auto_1fr]">
        <div className="max-lg:text-center lg:row-start-2">
          <nav aria-label="Breadcrumb" className="hidden lg:block">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {c.href ? (
                    <Link href={c.href} className="hover:text-gold">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-white/85">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <span aria-hidden>/</span>}
                </li>
              ))}
            </ol>
          </nav>
          <p className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium max-lg:bg-gold max-lg:text-ink lg:mt-6 lg:bg-white/10 lg:text-gold lg:ring-1 lg:ring-white/15">
            {eyebrow}
          </p>
          <h1 className="max-w-[20ch] text-balance text-[2.375rem] font-semibold leading-[1.05] tracking-[-0.035em] max-lg:mx-auto max-lg:mt-5 lg:mt-6 sm:text-5xl lg:text-[3.5rem]">{title}</h1>
        </div>
        <div className="mt-5 max-lg:mx-auto max-lg:max-w-[26rem] max-lg:text-center lg:mt-7 lg:row-start-3">
          <p className="max-w-[46ch] text-lg leading-relaxed text-white/75 max-lg:text-balance max-lg:text-white/85">{text}</p>
          <HeroActions />
          <div className="mt-9 hidden gap-3 lg:flex">
            <a
              href={`tel:${site.phoneRaw}`}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-white/10 px-8 py-4 text-base font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/20 hover:ring-white/60"
            >
              <PhoneIcon aria-hidden weight="fill" className="h-5 w-5 text-gold" />
              {site.phone}
            </a>
          </div>
        </div>
        <div
          id="estimate"
          className="mt-8 w-full max-w-[26rem] scroll-mt-28 justify-self-center rounded-2xl border-gold bg-white px-2 pb-2 pt-5 text-ink shadow-2xl max-lg:scroll-mt-0 max-lg:border-t-[6px] lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:mt-0 lg:self-center"
        >
          {/* z-10: the form's own blank top margin slides under the title */}
          <h2 className="relative z-10 text-center text-2xl font-semibold tracking-[-0.03em]">{hero.formTitle}</h2>
          <LeadForm instance="hero" eager className="-mt-5" />
        </div>
      </div>
    </section>
  );
}
