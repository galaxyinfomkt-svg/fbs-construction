import { site } from '@/lib/site';
import { OpenChatButton } from './OpenChatButton';
import { PhoneIcon } from './icons';

export function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px bg-charcoal/10 shadow-[0_-4px_20px_rgba(0,0,0,0.15)] lg:hidden">
      <a
        href={`tel:${site.phoneRaw}`}
        className="flex items-center justify-center gap-2 bg-charcoal py-3.5 text-sm font-bold uppercase tracking-wide text-white"
      >
        <PhoneIcon className="h-4 w-4" />
        Call Now
      </a>
      {/* Right padding: the chat bubble sits over this corner. */}
      <OpenChatButton className="flex items-center justify-center bg-gold py-3.5 pr-16 text-sm font-bold uppercase tracking-wide text-charcoal">
        Free Quote
      </OpenChatButton>
    </div>
  );
}
