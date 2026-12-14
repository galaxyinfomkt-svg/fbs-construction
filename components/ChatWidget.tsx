import Script from 'next/script';

// Bee Pro Hub "FBS SMS Opt-In Chat" (SMS / Email type: built-in form with consent checkbox). Loaded on /sms-terms only: it is the SMS opt-in
// registered with the carriers, and the other pages carry the estimate form.
export function ChatWidget() {
  return (
    <Script
      id="bph-chat-widget"
      src="https://widgets.leadconnectorhq.com/loader.js"
      data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
      data-widget-id="6b20298d6516820da5b49519"
      strategy="afterInteractive"
    />
  );
}
