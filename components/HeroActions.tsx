import { CheckIcon, PhoneIcon } from '@phosphor-icons/react/ssr';
import { site } from '@/lib/site';
import { hero } from '@/lib/home';

/** Phones and tablets, on every hero with a form: call button, quote button (jumps to the form) and checks. */
export function HeroActions({ href = '#estimate' }: { href?: string }) {
  return (
    <div className="mt-7 lg:hidden">
      <a
        href={`tel:${site.phoneRaw}`}
        className="flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-gold px-8 text-lg font-semibold text-ink transition active:scale-[0.98]"
      >
        <PhoneIcon aria-hidden weight="fill" className="h-5 w-5" />
        {site.phone}
      </a>
      <a
        href={href}
        className="mt-3 flex min-h-14 w-full items-center justify-center rounded-full px-8 text-lg font-semibold text-white ring-2 ring-inset ring-white transition active:scale-[0.98]"
      >
        {hero.cta}
      </a>
      <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-base font-medium text-white">
        {hero.checks.map((c) => (
          <li key={c} className="inline-flex items-center gap-2">
            <CheckIcon aria-hidden weight="bold" className="h-4 w-4 text-gold" />
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Phones: how many opening words of a title take the brand gold (the words before " in "). */
export function accentWords(title: string) {
  const at = title.indexOf(' in ');
  return at < 3 || at > 44 ? 0 : title.slice(0, at).split(' ').length;
}
