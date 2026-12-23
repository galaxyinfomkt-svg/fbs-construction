import type { Metadata } from 'next';
import { LegalPage, Block, List, A } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms for using the FBS Construction Inc website, requesting an estimate and receiving text messages.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <main id="main">
      <LegalPage title="Terms & Conditions" subtitle="The rules for using this website and requesting an estimate.">
        <Block title="1. Using this website">
          <p>These terms apply to fbsconstructioninc.com, operated by FBS Construction Inc in Whitinsville, Massachusetts. If you do not agree with them, please do not use the website. You must be at least 18 to request work from us.</p>
        </Block>
        <Block title="2. Estimates and project work">
          <p>Information on this website is general and is not an offer or a contract. An estimate does not commit you or us to the job. Price, scope, schedule, payment and warranty are set only by the written contract both of us sign.</p>
          <p>Photos show past projects. Your result will depend on your home, the materials and the agreed scope.</p>
        </Block>
        <Block title="3. Text messages">
          <List items={[
            <><strong>Program:</strong> FBS Construction Inc text messages about your inquiry, estimate, appointments and project.</>,
            'You receive them only if you agreed to. Consent is not a condition of any purchase.',
            'Message frequency varies. Message and data rates may apply.',
            <>Reply <strong>STOP</strong> to cancel at any time. Reply <strong>HELP</strong> for help, or call (774) 458-7891.</>,
            'Mobile carriers are not liable for delayed or undelivered messages.',
          ]} />
          <p>See the full <A href="/sms-terms">SMS Terms</A> and our <A href="/privacy">Privacy Policy</A>.</p>
        </Block>
        <Block title="4. Content and links">
          <p>The text, photos and logo on this website belong to FBS Construction Inc or are used with permission. Please do not copy them without asking us. We are not responsible for other websites we link to.</p>
        </Block>
        <Block title="5. Website availability and liability">
          <p>The website is provided as is. We try to keep it accurate and online, but we cannot promise it will always be error-free. To the extent the law allows, we are not liable for indirect losses caused by using the website. This section does not limit your rights under a signed construction contract or under Massachusetts consumer and home improvement law.</p>
        </Block>
        <Block title="6. Governing law and changes">
          <p>Massachusetts law governs these terms. If you have a concern, please contact us first so we can try to resolve it. We may update these terms by posting a new version here with a new date.</p>
        </Block>
      </LegalPage>
    </main>
  );
}
