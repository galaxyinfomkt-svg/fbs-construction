import { PhoneIcon, CheckCircleIcon } from '@phosphor-icons/react/ssr';
import { site } from '@/lib/site';
import { quote } from '@/lib/home';

type QuoteSectionProps = {
  /** City and service pages pass their own heading and lead-in. */
  title?: string;
  text?: string;
};

// What happens after the form, directly under the hero (the form itself is in the hero).
export function QuoteSection({ title, text }: QuoteSectionProps = {}) {
  return (
    <section className="bg-ink py-14 font-geist text-white sm:py-20">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <h2 className="text-4xl font-semibold leading-[1.06] tracking-[-0.035em] sm:text-5xl">{title ?? quote.title}</h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-white/70">{text ?? quote.text}</p>
        </div>
        <div className="lg:col-span-5">
          <ol className=" space-y-4">
            {quote.steps.map((s) => (
              <li key={s} className="flex items-center gap-3 text-[1.05rem] text-white/90">
                <CheckCircleIcon aria-hidden weight="fill" className="h-6 w-6 shrink-0 text-gold" />
                {s}
              </li>
            ))}
          </ol>
          <a
            href={`tel:${site.phoneRaw}`}
            className="mt-10 inline-flex items-center gap-3 text-2xl font-semibold tracking-[-0.02em] text-white transition hover:text-gold"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-ink">
              <PhoneIcon aria-hidden weight="fill" className="h-5 w-5" />
            </span>
            {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
