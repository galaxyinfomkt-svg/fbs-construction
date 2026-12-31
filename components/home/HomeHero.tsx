'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { CheckIcon, PhoneIcon } from '@phosphor-icons/react';
import { site } from '@/lib/site';
import { hero } from '@/lib/home';
import { LeadForm } from '@/components/LeadForm';

const ease = [0.16, 1, 0.3, 1] as const;
const SLIDE_MS = 6500;

/**
 * Hero over a slideshow of real FBS jobs: the words on the left and the quote
 * form on the right, both in the first screen (phones: title, form, details).
 * The form box owns id="estimate", the target of every quote button.
 *
 * Slides cross-fade while each one settles from a slow zoom (Ken Burns), so
 * the background is always moving a little without ever cutting. The bars at
 * the bottom show the timing and let people pick a photo. Under reduced
 * motion the photos still change, as a slow cross-fade with no zoom: a fade
 * is not the kind of movement that setting is meant to stop, and on many
 * Windows machines it is on by default, which would freeze the slideshow.
 *
 * The headline words rise into place; they are never hidden (no opacity 0,
 * no blur), so the H1 is readable in the server HTML and before hydration.
 */
type HomeHeroProps = {
  /** City and service pages reuse this hero with their own words. */
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  /** Set false on inner pages so the home page keeps the only H1 that matters. */
  ariaLabel?: string;
};

export function HomeHero({ eyebrow, title, subtitle, ariaLabel }: HomeHeroProps = {}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const slides = hero.slides;
  // The home page passes no words of its own. Below lg it shows a centered stack
  // (badge, H1, text, two buttons, checks) with the form after it.
  const home = title === undefined;
  const copy = {
    eyebrow: eyebrow ?? hero.eyebrow,
    title: title ?? hero.title,
    subtitle: subtitle ?? hero.subtitle,
  };

  useEffect(() => {
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, slides.length]);

  const words = copy.title.split(' ');
  // Always the same props on server and client: a conditional on `reduce`
  // here left the server's starting style stuck on screen once hydration
  // decided not to animate. A short rise in place is fine for everyone; under
  // reduced motion it simply runs instantly.
  const rise = (delay: number) => ({
    initial: { y: 18 },
    animate: { y: 0 },
    transition: reduce ? { duration: 0 } : { duration: 0.9, delay, ease },
  });

  const slide = slides[index];

  return (
    <section
      id="home"
      aria-label={ariaLabel ?? 'FBS Construction home additions and remodeling'}
      className="relative isolate overflow-hidden bg-ink font-geist text-white"
    >
      {/* Slideshow */}
      <div aria-hidden className="absolute inset-0 -z-20">
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          >
            <motion.div
              className="absolute inset-0 will-change-transform"
              initial={reduce ? false : { scale: 1.14 }}
              animate={{ scale: 1 }}
              transition={{ duration: (SLIDE_MS + 1600) / 1000, ease: 'linear' }}
            >
              <Image
                src={slide.src}
                alt=""
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: slide.focus }}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Veil: darkest behind the words, lighter to the right so the
          houses still read, and fading to ink at the bottom into the next section. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-ink/75 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink/90 lg:via-ink/70 lg:to-ink/35"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink to-transparent" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink/70 to-transparent" />

      <div className="container-x relative grid gap-x-14 pb-16 pt-32 lg:min-h-[min(100dvh,50rem)] lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[1fr_auto_auto_1fr] lg:pb-16 lg:pt-32">
        <div className={`lg:row-start-2 ${home ? 'max-lg:text-center' : ''}`}>
          <motion.p
            {...rise(0)}
            className={`items-center rounded-full px-4 py-1.5 text-sm font-medium lg:bg-white/10 lg:text-gold lg:ring-1 lg:ring-white/15 lg:backdrop-blur-md ${
              home ? 'inline-flex max-lg:bg-gold max-lg:text-ink' : 'hidden bg-white/10 text-gold ring-1 ring-white/15 backdrop-blur-md sm:inline-flex'
            }`}
          >
            {copy.eyebrow}
          </motion.p>

          <h1
            className={`max-w-[20ch] text-balance font-semibold leading-[1.05] tracking-[-0.035em] [text-shadow:0_2px_30px_rgba(0,0,0,0.35)] sm:mt-6 sm:text-5xl lg:text-[3.5rem] ${
              home ? 'text-[2.5rem] max-lg:mx-auto max-lg:mt-5' : 'text-[1.875rem]'
            }`}
          >
            {words.map((w, i) => (
              <motion.span key={`${w}-${i}`} {...rise(0.12 + i * 0.06)} className={`inline-block whitespace-pre ${home && i < hero.accentWords ? 'max-lg:text-gold' : ''}`}>
                {w}
                {i < words.length - 1 ? ' ' : ''}
              </motion.span>
            ))}
          </h1>

          {home && (
            <div className="mx-auto mt-5 max-w-[26rem] lg:hidden">
              <p className="text-balance text-lg leading-relaxed text-white/85 [text-shadow:0_1px_16px_rgba(0,0,0,0.6)]">
                {copy.subtitle}
              </p>
              <a
                href={`tel:${site.phoneRaw}`}
                className="mt-7 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-gold px-8 text-lg font-semibold text-ink transition active:scale-[0.98]"
              >
                <PhoneIcon aria-hidden weight="fill" className="h-5 w-5" />
                {site.phone}
              </a>
              <a
                href="#estimate"
                className="mt-3 flex min-h-14 w-full items-center justify-center rounded-full px-8 text-lg font-semibold text-white ring-2 ring-inset ring-white transition active:scale-[0.98]"
              >
                {hero.cta}
              </a>
              <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-base font-medium">
                {hero.checks.map((c) => (
                  <li key={c} className="inline-flex items-center gap-2">
                    <CheckIcon aria-hidden weight="bold" className="h-4 w-4 text-gold" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div
          id="estimate"
          className={`w-full max-w-[26rem] scroll-mt-28 justify-self-center rounded-2xl bg-white px-2 pb-2 pt-5 text-ink shadow-2xl lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:mt-0 lg:self-center ${
            home ? 'mt-8 max-lg:scroll-mt-0 max-lg:border-t-[6px] max-lg:border-gold' : 'mt-5'
          }`}
        >
          {/* z-10: the form's own blank top margin slides under the title */}
          <h2 className="relative z-10 text-center text-2xl font-semibold tracking-[-0.03em]">{hero.formTitle}</h2>
          <LeadForm instance="hero" eager className="-mt-5" />
        </div>

        <div className={`mt-7 lg:row-start-3 ${home ? 'max-lg:hidden' : ''}`}>
          <p className="max-w-[36rem] text-lg leading-relaxed text-white/85 [text-shadow:0_1px_16px_rgba(0,0,0,0.6)] sm:text-xl">
            {copy.subtitle}
          </p>
          <a
            href={`tel:${site.phoneRaw}`}
            className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-white/10 px-8 py-4 text-lg font-semibold text-white ring-1 ring-white/30 backdrop-blur-md transition hover:bg-white/20 hover:ring-white/60 active:scale-[0.98] sm:w-auto"
          >
            <PhoneIcon aria-hidden weight="fill" className="h-5 w-5 text-gold" />
            {site.phone}
          </a>
        </div>
      </div>

      {/* Slide timing / picker */}
      {(
        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2.5">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}: ${s.alt}`}
              aria-current={i === index}
              className="group relative h-6 w-10 sm:w-14"
            >
              <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/25 transition group-hover:bg-white/40">
                {i === index && (
                  <motion.span
                    key={index}
                    className="absolute inset-y-0 left-0 rounded-full bg-gold"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }}
                  />
                )}
                {i < index && <span className="absolute inset-0 rounded-full bg-white/70" />}
              </span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
