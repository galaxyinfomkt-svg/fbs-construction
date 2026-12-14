import { site } from '@/lib/site';
import { OpenChatButton } from './OpenChatButton';
import { PhoneIcon } from './icons';

// Stands where the estimate form used to be: open the chat or call.
export function QuoteActions() {
  return (
    <div className="rounded-2xl bg-white p-6 text-charcoal shadow-2xl sm:p-8">
      <p className="text-xl font-semibold leading-snug">Tell us about your project in the chat</p>
      <p className="mt-2 text-gray-600">
        Leave your name, your number and what you want to build. We will get back to you to set up a free visit.
      </p>
      <div className="mt-6 grid gap-3">
        <OpenChatButton className="inline-flex w-full items-center justify-center rounded-full bg-gold px-6 py-4 text-lg font-semibold text-charcoal transition hover:bg-gold-light active:scale-[0.98]">
          Start my free quote
        </OpenChatButton>
        <a
          href={`tel:${site.phoneRaw}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-charcoal/20 px-6 py-4 text-lg font-semibold text-charcoal transition hover:border-charcoal"
        >
          <PhoneIcon className="h-5 w-5" />
          Call {site.phone}
        </a>
      </div>
      <p className="mt-5 text-center text-sm text-gray-500">Free visit, written price. {site.licenses.combined}</p>
    </div>
  );
}
