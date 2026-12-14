'use client';

import type { ReactNode } from 'react';
import { site } from '@/lib/site';

type ChatWindow = Window & {
  leadConnector?: { chatWidget?: { openWidget?: () => void } };
};

// Opens the website chat. If the chat was blocked or has not loaded, it calls instead,
// so the button always does something.
export function OpenChatButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        const chat = (window as ChatWindow).leadConnector?.chatWidget;
        if (chat?.openWidget) chat.openWidget();
        else window.location.href = `tel:${site.phoneRaw}`;
      }}
    >
      {children}
    </button>
  );
}
