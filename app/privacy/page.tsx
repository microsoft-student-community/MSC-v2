import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import LegalLayout, { LegalSection } from '@/components/LegalLayout';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Microsoft Student Community at SRM University-AP collects, uses, secures, and manages personal information for event registrations, payments, tickets, and accounts.',
  alternates: {
    canonical: '/privacy',
  },
  openGraph: {
    title: 'Privacy Policy | Microsoft Student Community | SRM University-AP',
    description:
      'How Microsoft Student Community at SRM University-AP collects, uses, and protects your information across registrations, tickets, and portal accounts.',
    url: '/privacy',
  },
};

const SECTIONS: LegalSection[] = [
  {
    id: 'overview',
    number: '01',
    title: 'Overview & scope',
    content: (
      <>
        <p>
          This Privacy Policy explains how the Microsoft Student Community (MSC) at SRM University-AP collects, uses,
          stores, and protects information when you visit <code>mscsrmap.xyz</code>, register for events, complete
          payments, download tickets or certificates, or sign in to a member or administrator account.
        </p>
        <p>
          MSC SRM-AP is a student-run technical community at SRM University-AP. Please review this policy alongside
          our <Link href="/terms">Terms of Use</Link>.
        </p>
      </>
    ),
  },
  {
    id: 'information-collected',
    number: '02',
    title: 'Information we collect',
    content: (
      <>
        <p>We collect only the information needed to operate events, tickets, certificates, and portal accounts:</p>
        <ul>
          <li>
            <strong>Event registration details:</strong> Full name, email address, phone number, college/university
            name, city, university registration number, branch/specialization, role, and any event-specific responses.
          </li>
          <li>
            <strong>Team registration details:</strong> Team name, size, and member details submitted by the team lead
            for team-based hackathons or workshops.
          </li>
          <li>
            <strong>Account information:</strong> Email address, authentication credentials (managed via Supabase
            Auth), role, onboarding status, and password-reset request records for chapter members and administrators.
          </li>
          <li>
            <strong>Payment &amp; promotion records:</strong> Order IDs, payment IDs, amounts, currency, coupon or
            early-bird discounts applied, payment status, receipts, and no-refund policy acceptance timestamps.
          </li>
          <li>
            <strong>Attendance &amp; ticket data:</strong> Ticket IDs, hashed/unique QR verification tokens, check-in
            status, session attendance timestamps, and certificate issuance records.
          </li>
          <li>
            <strong>Technical &amp; security data:</strong> IP address, request metadata, and browser/user-agent
            information used strictly for rate limiting, abuse prevention, CSRF protection, and troubleshooting.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'how-we-use',
    number: '03',
    title: 'How we use your information',
    content: (
      <ul>
        <li>Process and manage event, workshop, and hackathon registrations and team rosters.</li>
        <li>Issue, look up, verify, and check in digital QR tickets and mobile wallet passes.</li>
        <li>Process paid event orders, apply eligible promotions, verify payments, and issue receipts.</li>
        <li>Generate and publicly verify attendance or participation certificates.</li>
        <li>Send essential event updates, confirmations, and account/reset communications.</li>
        <li>Authenticate authorized members and administrators and protect the Portal from spam, fraud, and abuse.</li>
        <li>Compile aggregate, non-identifying attendance and event participation statistics for chapter planning.</li>
      </ul>
    ),
  },
  {
    id: 'payments',
    number: '04',
    title: 'Payments & Razorpay',
    content: (
      <>
        <p>
          Online payments for paid events are processed by <strong>Razorpay</strong>. MSC SRM-AP does{' '}
          <strong>not</strong> collect, view, or store your full debit/credit card number, CVV, bank password, or UPI
          PIN on our servers.
        </p>
        <p>
          We receive only transaction references (such as Razorpay order IDs, payment IDs, signature verification
          results, amount, and payment status) so we can confirm your registration and generate a receipt.
          Razorpay&apos;s processing of your payment information is governed by Razorpay&apos;s own privacy policy.
        </p>
      </>
    ),
  },
  {
    id: 'wallet-passes',
    number: '05',
    title: 'Mobile wallet passes (Google & Apple Wallet)',
    content: (
      <p>
        When wallet support is enabled for a confirmed ticket, generating a Google Wallet link or Apple Wallet
        (<code>.pkpass</code>) file occurs only after you explicitly click the corresponding save button. The minimal
        pass fields required to display and validate your ticket (such as event title, attendee name, ticket ID, and
        QR verification value) are shared with Google or Apple strictly to create that pass under their respective
        privacy policies.
      </p>
    ),
  },
  {
    id: 'cookies-storage',
    number: '06',
    title: 'Cookies & browser storage',
    content: (
      <>
        <p>We keep browser storage minimal and functional — we do not run third-party advertising trackers:</p>
        <ul>
          <li>
            <strong>Authentication session cookies:</strong> Used by Supabase Auth to keep signed-in members and
            administrators securely authenticated across requests.
          </li>
          <li>
            <strong>Theme preference (<code>localStorage</code>):</strong> Stored under <code>msc_theme</code> to
            remember your light or dark display preference on this device.
          </li>
          <li>
            <strong>Payment checkout storage:</strong> Razorpay&apos;s embedded checkout script may set functional
            cookies or storage required to complete secure payment verification.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'third-party-sharing',
    number: '07',
    title: 'Service providers & data sharing',
    content: (
      <>
        <p>
          <strong>We do not sell or rent your personal information.</strong> We share data only as needed with:
        </p>
        <ul>
          <li>
            <strong>Supabase:</strong> Database, authentication, and file storage hosting event, registration, team,
            gallery, and account data.
          </li>
          <li>
            <strong>Razorpay:</strong> Payment gateway processing paid event transactions.
          </li>
          <li>
            <strong>Upstash Redis:</strong> Rate limiting and abuse prevention using short-lived counters.
          </li>
          <li>
            <strong>Transactional email providers (when enabled):</strong> Services such as Resend or Brevo to deliver
            confirmations or account-related notifications.
          </li>
          <li>
            <strong>Hosting infrastructure:</strong> Web hosting platform serving the Portal and security logs.
          </li>
          <li>
            <strong>Authorized chapter organizers &amp; faculty mentors:</strong> Strictly for running events,
            verifying check-ins, issuing certificates, and fulfilling campus administrative requirements.
          </li>
          <li>
            <strong>Legal compliance:</strong> When required by applicable law, valid legal process, or to protect
            attendee safety and platform security.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'security',
    number: '08',
    title: 'How we protect your data',
    content: (
      <>
        <p>
          We apply practical technical and organizational safeguards appropriate for a student-run portal, including:
        </p>
        <ul>
          <li>HTTPS/TLS encryption in transit and strict security headers (including Content-Security-Policy).</li>
          <li>Role-based access controls separating public pages from authenticated administrator operations.</li>
          <li>Cryptographic HMAC verification for Razorpay payments and webhooks.</li>
          <li>Server-side input validation, sanitization, and rate limiting on sensitive endpoints.</li>
          <li>Application-level encryption (AES-256-GCM) for configured sensitive database fields.</li>
        </ul>
        <p>
          While we work to keep your data safe, no online system can guarantee absolute security. If you suspect a
          security issue or unauthorized access to your ticket or account, contact us immediately.
        </p>
      </>
    ),
  },
  {
    id: 'retention',
    number: '09',
    title: 'Data retention',
    content: (
      <p>
        We retain registration, attendance, certificate, and payment records for as long as needed to operate the
        event, maintain certificate verification integrity, reconcile payments, and comply with university or legal
        recordkeeping requirements. Member accounts remain active until removed by chapter administrators or upon
        verified deletion request. Temporary rate-limiting records expire automatically.
      </p>
    ),
  },
  {
    id: 'your-rights',
    number: '10',
    title: 'Your rights & choices',
    content: (
      <>
        <p>
          In line with applicable Indian privacy laws, including the Digital Personal Data Protection Act, 2023 (DPDP
          Act), you may contact us to:
        </p>
        <ul>
          <li>Request a copy of the personal data associated with your registration or account.</li>
          <li>Correct inaccurate or outdated registration or profile details.</li>
          <li>Request removal of your event photo from the gallery or deletion of eligible personal data (note that
            we may retain minimal financial or certificate-audit records where legally or operationally required).</li>
          <li>Withdraw optional consent or report a privacy concern.</li>
        </ul>
        <p>
          To submit a request, email <a href="mailto:msc.community@srmap.edu.in">msc.community@srmap.edu.in</a> from
          the email address tied to your registration or account so we can verify your identity before acting.
        </p>
      </>
    ),
  },
  {
    id: 'minors',
    number: '11',
    title: 'Student & campus participant notice',
    content: (
      <p>
        The Portal is intended for university students, prospective attendees, and authorized community members. If
        you are under 18 years of age, please obtain permission from a parent or legal guardian before registering for
        an event or submitting personal details.
      </p>
    ),
  },
  {
    id: 'changes',
    number: '12',
    title: 'Changes to this policy',
    content: (
      <p>
        We may revise this Privacy Policy as the Portal evolves. Any updates will be published on this page with an
        updated &ldquo;Last updated&rdquo; date. We encourage you to check this page periodically, especially before
        registering for new events.
      </p>
    ),
  },
  {
    id: 'contact',
    number: '13',
    title: 'Contact us',
    content: (
      <>
        <p>If you have questions, requests, or concerns about how your data is handled, please contact:</p>
        <p>
          <strong>Microsoft Student Community &middot; SRM University-AP</strong>
          <br />
          SRM University-AP, Neerukonda, Mangalagiri Mandal, Andhra Pradesh 522240
          <br />
          Email: <a href="mailto:msc.community@srmap.edu.in">msc.community@srmap.edu.in</a>
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalLayout
      activePage="privacy"
      eyebrow="PRIVACY & DATA PROTECTION • SRM UNIVERSITY-AP"
      title="Privacy policy"
      subtitle="A clear breakdown of what information MSC SRM-AP collects, why we need it, which third-party services process it, and how you can request updates or deletion."
      effectiveDate="December 27, 2026"
      lastUpdated="December 27, 2026"
      summary={
        <>
          <strong>Quick summary:</strong> We collect only what is needed to run events, issue QR tickets and
          certificates, verify Razorpay payments, and secure portal accounts. We never sell personal data, store card
          numbers, or run advertising trackers.
        </>
      }
      sections={SECTIONS}
    />
  );
}
