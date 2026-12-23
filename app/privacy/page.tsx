import type { Metadata } from 'next';
import { LegalPage, Block, List, A } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How FBS Construction Inc collects, uses and protects your information, including mobile numbers and text message consent.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <main id="main">
      <LegalPage title="Privacy Policy" subtitle="What we collect, why we need it, and what we never do with it.">
        <Block title="1. Who we are">
          <p>FBS Construction Inc (&quot;FBS,&quot; &quot;we,&quot; &quot;us&quot;) is a home addition and remodeling contractor based in Whitinsville, Massachusetts. This policy covers fbsconstructioninc.com, our estimate form, our website chat, and the calls, emails and text messages we exchange with you.</p>
        </Block>
        <Block title="2. Information we collect">
          <List items={[
            <><strong>What you give us:</strong> your name, phone number, email, project address, and details or photos of the work you want done.</>,
            <><strong>Our conversations:</strong> messages sent through the form, chat, email or text, and notes from phone calls.</>,
            <><strong>Website data:</strong> pages visited, referring site, browser, device type and IP address, collected through cookies and similar tools.</>,
          ]} />
        </Block>
        <Block title="3. How we use it">
          <List items={[
            'To answer your questions and prepare your estimate.',
            'To schedule visits and keep you informed while we work on your project.',
            'To keep business, permit, warranty and tax records.',
            'To understand how the website is used and improve it.',
            'To meet our legal obligations.',
          ]} />
        </Block>
        <Block title="4. Text messages (SMS)" id="sms">
          <p>We send text messages only to people who agreed to receive them. Agreeing is optional and is never a condition of getting an estimate or hiring us. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Details are in our <A href="/sms-terms">SMS Terms</A>.</p>
          <p className="rounded-card border border-line bg-paper p-5 font-semibold text-ink">Mobile information will not be shared with any third parties for marketing or promotional purposes. Text messaging opt-in data and consent will not be shared with any third parties, except the providers that deliver our messages for us.</p>
        </Block>
        <Block title="5. Who can see your information">
          <p>We do not sell or rent your personal information. We share it only with:</p>
          <List items={[
            'Providers that run our website, customer records, email and phone systems, so they can do that work for us.',
            'Suppliers, subcontractors or building departments, when your project requires it.',
            'Authorities, when the law requires it.',
          ]} />
          <p>None of this includes sharing your mobile number or text message consent for someone else&apos;s marketing.</p>
        </Block>
        <Block title="6. Cookies">
          <p>The website uses cookies and similar tools to make the form and chat work and to measure visits. You can block or delete cookies in your browser settings. Some features may stop working if you do.</p>
        </Block>
        <Block title="7. How long we keep it, and how we protect it">
          <p>We keep your information for as long as we need it for your project, our records and the law. We take reasonable steps to protect it, but no website or electronic system is completely secure.</p>
        </Block>
        <Block title="8. Your choices">
          <p>You can ask us to show, correct or delete the information we hold about you by calling or emailing us. We may need to keep some records, such as contracts and invoices, when the law requires it.</p>
        </Block>
        <Block title="9. Children">
          <p>Our services are for adults. We do not knowingly collect information from children under 13. If you believe a child sent us information, contact us and we will delete it.</p>
        </Block>
        <Block title="10. Other websites and changes">
          <p>We are not responsible for the privacy practices of websites we link to. If this policy changes, we will post the new version here with a new date.</p>
        </Block>
      </LegalPage>
    </main>
  );
}
