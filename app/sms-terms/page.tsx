import type { Metadata } from 'next';
import { LegalPage, Block, List, A } from '@/components/LegalPage';
import { ChatWidget } from '@/components/ChatWidget';

export const metadata: Metadata = {
  title: 'SMS Terms & Opt-In',
  description: 'How to opt in to FBS Construction Inc text messages, what we send, how often, and how to stop.',
  alternates: { canonical: '/sms-terms' },
};

const samples = [
  'FBS Construction: Hi Mike, thanks for contacting us about your home addition. What is the best time to call you? Reply STOP to opt out, HELP for help.',
  'FBS Construction: Hi Mike, this confirms your estimate visit on Tuesday at 3 PM. Reply here if you need to reschedule. Reply STOP to opt out.',
  'FBS Construction: Hi Mike, our crew will arrive Monday at 8 AM to start your project. Questions? Call (774) 458-7891. Reply STOP to opt out.',
];

export default function SmsTermsPage() {
  return (
    <main id="main">
      <LegalPage title="SMS Terms & Opt-In" subtitle="Text messages from FBS Construction Inc, only if you ask for them.">
        <Block title="1. Who sends the messages">
          <p>FBS Construction Inc, a home addition and remodeling contractor in Whitinsville, Massachusetts (MA CSL CS-117744, HIC 179686).</p>
        </Block>
        <Block title="2. How you opt in">
          <p>You opt in through the <strong>chat on this page</strong>: open the chat button in the corner of the screen, enter your name, mobile number and question, read the consent notice shown above the Send button, and press Send. By pressing Send you authorize FBS Construction, Inc. to text or call that number about your inquiry and project.</p>
          <p>This is the only way to opt in. Filling out our estimate form, calling or emailing us does not sign you up for text messages, so if you do not want texts, use the form, call (774) 458-7891 or email us instead. Consent is optional and is not a condition of any purchase.</p>
        </Block>
        <Block title="3. What we send">
          <List items={['Replies to the questions you send us.', 'Estimate and appointment confirmations or changes.', 'Scheduling and progress updates for your project.']} />
          <p>We do not send promotional text messages.</p>
        </Block>
        <Block title="4. Frequency and cost">
          <p>Message frequency varies with your inquiry and project. FBS does not charge for text messages. Message and data rates from your carrier may apply.</p>
        </Block>
        <Block title="5. How to stop or get help">
          <List items={[
            <>Reply <strong>STOP</strong> to any message to opt out. You will get one confirmation and no further texts.</>,
            <>Reply <strong>START</strong> to opt back in.</>,
            <>Reply <strong>HELP</strong>, call (774) 458-7891 or email info@fbsconstructioninc.com for help.</>,
          ]} />
        </Block>
        <Block title="6. Your mobile information">
          <p className="rounded-card border border-line bg-paper p-5 font-semibold text-ink">Mobile information will not be shared with any third parties for marketing or promotional purposes. Text messaging opt-in data and consent will not be shared with any third parties, except the providers that deliver our messages for us.</p>
          <p>Read the full <A href="/privacy">Privacy Policy</A>.</p>
        </Block>
        <Block title="7. Message examples">
          <div className="space-y-3">
            {samples.map((s) => (
              <p key={s} className="rounded-card bg-paper px-5 py-4 text-sm text-ink">{s}</p>
            ))}
          </div>
        </Block>
        <Block title="8. Carriers">
          <p>Mobile carriers are not liable for delayed or undelivered messages.</p>
        </Block>
        <ChatWidget />
      </LegalPage>
    </main>
  );
}
