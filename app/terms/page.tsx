import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import LegalLayout, { LegalSection } from '@/components/LegalLayout';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description:
    'Terms governing use of the Microsoft Student Community SRM University-AP portal, event registrations, Razorpay payments, tickets, certificates, and community conduct.',
  alternates: {
    canonical: '/terms',
  },
  openGraph: {
    title: 'Terms of Use | Microsoft Student Community | SRM University-AP',
    description:
      'Terms governing use of the Microsoft Student Community SRM University-AP portal, event registrations, tickets, and community conduct.',
    url: '/terms',
  },
};

const SECTIONS: LegalSection[] = [
  {
    id: 'acceptance',
    number: '01',
    title: 'Acceptance of these terms',
    content: (
      <>
        <p>
          Welcome to the Microsoft Student Community (MSC) at SRM University-AP portal (&ldquo;the Portal&rdquo;,
          operated at <code>mscsrmap.xyz</code>). By accessing this website, registering for an event, purchasing a
          paid pass, verifying a ticket or certificate, or signing in to a member or administrator account, you agree
          to be bound by these Terms of Use and our <Link href="/privacy">Privacy Policy</Link>.
        </p>
        <p>
          If you do not agree with these terms, please do not use the Portal or register for events through it.
        </p>
      </>
    ),
  },
  {
    id: 'community',
    number: '02',
    title: 'Student chapter operations',
    content: (
      <p>
        MSC SRM-AP is a student-led technical community at SRM University-AP. All event logistics, tickets, payments,
        certificates, and portal services described here are managed by the student chapter organizers at SRM
        University-AP.
      </p>
    ),
  },
  {
    id: 'accounts',
    number: '03',
    title: 'Eligibility & portal accounts',
    content: (
      <>
        <p>
          You must provide accurate, current, and complete information when creating an account or registering for an
          event (including your name, email address, phone number, college/university, and registration number when
          requested).
        </p>
        <ul>
          <li>Member and administrator accounts are provisioned by chapter administrators.</li>
          <li>You are responsible for maintaining the confidentiality of your login credentials and all activity under your account.</li>
          <li>Password resets submitted through the Portal are reviewed and approved by chapter administrators.</li>
          <li>We may suspend or revoke portal access if an account is compromised, misused, or violates these terms.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'registration',
    number: '04',
    title: 'Event registrations, teams & promotions',
    content: (
      <>
        <p>
          Events, workshops, and hackathons published on the Portal may have eligibility criteria (such as internal
          SRM University-AP students vs. external students), team size limits, registration windows, and maximum seat
          capacities.
        </p>
        <ul>
          <li>
            <strong>Capacity &amp; availability:</strong> Registrations are accepted subject to available attendee
            seats and may close automatically once capacity or the registration deadline is reached.
          </li>
          <li>
            <strong>Team entries:</strong> The team lead submitting a registration confirms that all listed team
            members have consented to participate and to share their details for event administration.
          </li>
          <li>
            <strong>Early-bird &amp; coupon codes:</strong> Promotional pricing and discount codes are subject to
            eligibility, expiry dates, and redemption limits, and are strictly validated on our servers at checkout.
            Misuse or sharing of restricted codes may result in cancellation of the discount or registration.
          </li>
          <li>
            <strong>Schedule changes:</strong> Organizers may update event dates, venues, speakers, agendas, or rules
            when reasonably necessary.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'refund-policy',
    number: '05',
    title: 'Payments & no-refund policy',
    content: (
      <>
        <div
          style={{
            padding: '12px 16px',
            background: 'var(--warning-bg)',
            border: '1px solid rgba(216, 59, 1, 0.25)',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--text-strong)',
            fontSize: '13px',
            marginBottom: '12px',
          }}
        >
          <strong>No-refund policy (version 2026-11-01):</strong> All successful payments for paid MSC SRM-AP events
          are final and non-refundable. Refund requests are not accepted after payment is completed.
        </div>
        <p>
          Paid event fees are processed in Indian Rupees (INR) through <strong>Razorpay</strong>. By accepting the
          no-refund checkbox during registration and completing checkout, you acknowledge that:
        </p>
        <ul>
          <li>Your acceptance timestamp and policy version are recorded alongside your registration.</li>
          <li>
            Failure to attend, scheduling conflicts, late arrival, or disqualification for misconduct do not qualify
            for a refund.
          </li>
          <li>
            Incomplete or unverified payment attempts do not confirm a ticket. If money is debited for a duplicate or
            failed order, contact <a href="mailto:msc.community@srmap.edu.in">msc.community@srmap.edu.in</a> with
            your Razorpay payment ID so organizers can review and reconcile it.
          </li>
          <li>
            If an event is canceled outright by the organizers, affected participants will be notified via their
            registered email address regarding next steps.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'tickets',
    number: '06',
    title: 'Digital tickets, QR passes & check-in',
    content: (
      <>
        <p>
          Confirmed registrations receive a digital ticket with a unique verification token and QR code. When enabled
          for an event, you may also save a confirmed pass to Google Wallet or Apple Wallet.
        </p>
        <ul>
          <li>Tickets are personal to the registered attendee or team member and may not be resold or forged.</li>
          <li>Keep your QR token private; do not post screenshots of active ticket codes publicly.</li>
          <li>Organizers may request valid student or government photo identification during venue check-in.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'certificates',
    number: '07',
    title: 'Certificates & verification',
    content: (
      <>
        <p>
          Participation or achievement certificates are generated only for events that offer them and only for
          eligible attendees with confirmed attendance or organizer approval.
        </p>
        <p>
          Altering, forging, or misrepresenting a certificate or its verification link is strictly prohibited. Public
          verification tools on the Portal confirm whether a certificate record is genuine.
        </p>
      </>
    ),
  },
  {
    id: 'conduct',
    number: '08',
    title: 'Code of conduct & acceptable use',
    content: (
      <>
        <p>
          Everyone using the Portal or attending MSC SRM-AP events is expected to act respectfully, ethically, and
          inclusively. You agree not to:
        </p>
        <ul>
          <li>Harass, discriminate against, intimidate, or disrupt other attendees, speakers, or organizers.</li>
          <li>Submit false registrations, impersonate another student, or use disposable/fraudulent details.</li>
          <li>
            Attempt to bypass authentication, rate limits, payment verification, seat capacity checks, or security
            controls, or run unauthorized scans or penetration tests against the Portal.
          </li>
          <li>Upload malicious files, scripts, or unlawful, defamatory, or infringing content.</li>
          <li>Scrape, copy, or interfere with the availability of the Portal or its APIs.</li>
        </ul>
        <p>
          Organizers may deny entry, disqualify teams, revoke certificates, or block portal access for violations of
          this section.
        </p>
      </>
    ),
  },
  {
    id: 'intellectual-property',
    number: '09',
    title: 'Intellectual property & media',
    content: (
      <>
        <p>
          Portal content, event graphics, copy, layouts, and chapter branding are owned by MSC SRM-AP or used with
          permission. Trademarks such as Microsoft, Azure, GitHub, Google Wallet, Apple Wallet, and Razorpay belong
          to their respective owners.
        </p>
        <p>
          Photographs and highlights from public MSC SRM-AP events may be featured in our campus gallery and social
          channels to document community activities. If you would like a photo of yourself removed, please email us
          with the relevant page link or photo title.
        </p>
      </>
    ),
  },
  {
    id: 'third-party',
    number: '10',
    title: 'Third-party services & external links',
    content: (
      <p>
        The Portal integrates with and links to external platforms including Supabase, Razorpay, Google Wallet, Apple
        Wallet, Discord, LinkedIn, Instagram, GitHub, and Reddit. Those services are governed by their own terms and
        privacy policies, and MSC SRM-AP is not responsible for their availability or practices.
      </p>
    ),
  },
  {
    id: 'liability',
    number: '11',
    title: 'Disclaimers & limitation of liability',
    content: (
      <p>
        The Portal is maintained by a student community and is provided on an &ldquo;as is&rdquo; and &ldquo;as
        available&rdquo; basis without warranties of any kind. To the fullest extent permitted by applicable law,
        MSC SRM-AP and its student organizers are not liable for indirect, incidental, or consequential damages,
        third-party outages, or temporary network interruptions (including university Wi-Fi or ISP restrictions).
      </p>
    ),
  },
  {
    id: 'changes',
    number: '12',
    title: 'Changes to these terms',
    content: (
      <p>
        We may update these Terms of Use from time to time to reflect new portal features, event policies, or legal
        requirements. Updates take effect when posted on this page with a revised &ldquo;Last updated&rdquo; date.
        Continued use of the Portal after changes are posted constitutes acceptance of the updated terms.
      </p>
    ),
  },
  {
    id: 'contact',
    number: '13',
    title: 'Governing law & contact information',
    content: (
      <>
        <p>
          These terms are governed by the laws of India, with subject-matter jurisdiction in the courts of Andhra
          Pradesh, subject to applicable SRM University-AP student policies.
        </p>
        <p>
          For questions, reconciliation requests, or policy concerns, contact us at:
        </p>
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

export default function TermsPage() {
  return (
    <LegalLayout
      activePage="terms"
      eyebrow="LEGAL & GOVERNANCE • SRM UNIVERSITY-AP"
      title="Terms of use"
      subtitle="The rules and expectations that apply when you browse the MSC SRM-AP portal, register for events, purchase passes, or use member tools."
      effectiveDate="December 27, 2026"
      lastUpdated="December 27, 2026"
      summary={
        <>
          <strong>Quick summary:</strong> Provide accurate registration details, follow our event code of conduct,
          and note that all successful paid event registrations are final and non-refundable under policy version{' '}
          <code>2026-11-01</code>.
        </>
      }
      sections={SECTIONS}
    />
  );
}
