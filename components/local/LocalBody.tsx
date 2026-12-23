import Link from 'next/link';
import type { WrittenPage } from '@/lib/local-written';

/** Renders [text](/path) links inside written copy; everything else is plain text. */
function Rich({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link
        key={i++}
        href={m[2]}
        className="font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4 hover:decoration-ink"
      >
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/**
 * Body of a city or city + service page that has its own written text.
 * Same look as the generated blocks (white / paper bands, Geist, gold).
 */
export function LocalBody({ doc, faqTitle }: { doc: WrittenPage; faqTitle: string }) {
  return (
    <>
      <section className="bg-white py-20 font-geist sm:py-24">
        <div className="container-x max-w-4xl">
          <p className="text-xl leading-relaxed text-gray-800">
            <Rich text={doc.answer} />
          </p>
          {doc.sections.map((s) => (
            <div key={s.heading} className="mt-12">
              <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-4xl">
                {s.heading}
              </h2>
              <div className="mt-5 space-y-5">
                {s.paragraphs.map((p, i) => (
                  <p key={i} className="text-lg leading-relaxed text-gray-700">
                    <Rich text={p} />
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      {doc.faqs.length > 0 && (
        <section className="bg-paper py-20 font-geist sm:py-24">
          <div className="container-x grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="max-w-[14ch] text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl">
                {faqTitle}
              </h2>
            </div>
            <div className="space-y-4 lg:col-span-8">
              {doc.faqs.map((f) => (
                <details
                  key={f.question}
                  className="group rounded-card bg-white px-6 py-5 shadow-[0_20px_60px_-45px_rgba(0,0,0,0.5)]"
                >
                  <summary className="cursor-pointer list-none text-lg font-semibold text-ink marker:hidden">
                    {f.question}
                  </summary>
                  <p className="mt-4 text-[1.02rem] leading-relaxed text-gray-600">
                    <Rich text={f.answer} />
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
      {doc.sources && (
        <div className="bg-white pb-10 font-geist">
          <p className="container-x max-w-4xl text-sm text-gray-500">Sources: {doc.sources}</p>
        </div>
      )}
    </>
  );
}
