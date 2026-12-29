import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ChevronRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | Microsoft Student Community | SRM University-AP',
  description:
    'The official charter, story, and community pillars of Microsoft Student Community at SRM University-AP. Founded by Jayanth Ramakrishnan, guided by Dr. Murali Krishna Enduri Sir and Dr. CV Tomy Sir.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Us | Microsoft Student Community | SRM University-AP',
    description:
      'The official charter, story, and community pillars of Microsoft Student Community at SRM University-AP.',
    url: '/about',
  },
};

const PRINCIPLES = [
  {
    num: '01',
    title: 'Our vision',
    statement: 'To position ourselves as a student-focused community and empower the visionaries of tomorrow.',
    tags: ['Impact', 'Innovation', 'Scale'],
  },
  {
    num: '02',
    title: 'Our mission',
    statement: 'To provide a student-led platform for interaction and ideas, bringing diversity across people and engineering domains.',
    tags: ['Interaction', 'Ideas', 'Diversity'],
  },
  {
    num: '03',
    title: 'Core technologies',
    statement: 'We utilize enterprise-grade ecosystems to build, scale, and ship real-world student applications.',
    tags: ['Azure Cloud', 'Open Source', 'AI Systems', 'Web Engineering', 'Data Pipelines'],
  },
];

const JOURNEY = [
  {
    phase: 'Phase I',
    badge: 'Milestone',
    title: 'Foundations',
    desc: 'Established student-first technical opportunities through flagship hackathons and workshops that built our campus foundation.',
  },
  {
    phase: 'Phase II',
    badge: 'Active chapter',
    title: 'Execution',
    desc: 'Expanded outreach across academic departments with hands-on bootcamps, Azure learning paths, and industry speaker sessions.',
  },
  {
    phase: 'Phase III',
    badge: 'Strategic vision',
    title: 'Evolution',
    desc: 'Scaling as a leading student technical community supporting student builders, open research, and high-impact regional initiatives.',
  },
];

export default function AboutPage() {
  return (
    <div style={{ background: 'var(--bg)', color: 'var(--text-body)', fontFamily: 'var(--font-family)' }}>
      {/* Calm Light Page Header */}
      <header className="ms-sub-header">
        <div className="container">
          <h1 className="ms-sub-title" style={{ maxWidth: '24ch' }}>
            Empowering every student to achieve more with technology
          </h1>
          <p className="ms-sub-lead">
            The student-led engineering community at SRM University-AP. We bridge academic study and modern cloud engineering through hackathons, workshops, and open collaboration.
          </p>
        </div>
      </header>

      {/* Split Artwork + Story */}
      <section style={{ padding: '56px 0', background: 'var(--bg)' }}>
        <div className="container">
          <div className="ms-split">
            <div className="ms-split-media">
              <img src="/about_visual.jpg" alt="Microsoft Student Community at SRM University-AP" loading="eager" />
            </div>
            <div className="ms-split-body">
              <h2 style={{ fontSize: 'clamp(22px, 2.8vw, 26px)', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 12px 0', letterSpacing: '-0.015em' }}>
                Our story
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--text-body)', lineHeight: 1.65, margin: '0 0 20px 0', maxWidth: '52ch' }}>
                Founded to create a focused technical home for aspiring engineers at SRM University-AP, Microsoft Student Community (MSC) began as a group exploring Azure Cloud, distributed systems, and software design. Guided by departmental faculty leadership, it grew into one of the largest builder collectives on campus.
              </p>
              <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', borderTop: '1px solid var(--border)', paddingTop: '14px' }}>
                Department of Computer Science &amp; Engineering &middot; SRM University-AP, Amaravati
              </div>
            </div>
          </div>

          <div className="ms-cols-3" style={{ marginTop: '24px' }}>
            <div style={{ padding: '22px 24px', background: 'var(--bg-soft)', border: '1px solid var(--border)', borderRadius: '2px' }}>
              <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--brand)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
                Founder
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 6px 0' }}>
                Jayanth Ramakrishnan
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.55, margin: 0 }}>
                Student founder who structured the chapter and laid the foundation for campus-wide developer engagement.
              </p>
            </div>

            <div style={{ padding: '22px 24px', background: 'var(--bg-soft)', border: '1px solid var(--border)', borderRadius: '2px' }}>
              <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--brand)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
                Faculty mentors
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 6px 0' }}>
                Dr. Murali Krishna Enduri &amp; Dr. CV Tomy
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.55, margin: 0 }}>
                Faculty professors providing institutional governance, research guidance, and university lab resources.
              </p>
            </div>

            <div style={{ padding: '22px 24px', background: 'var(--bg-soft)', border: '1px solid var(--border)', borderRadius: '2px' }}>
              <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--brand)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
                Campus chapter
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 6px 0' }}>
                SRM University-AP
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.55, margin: 0 }}>
                Neerukonda, Mangalagiri Mandal, Andhra Pradesh 522240.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Guiding Principles — Clean Hairline Rows */}
      <section style={{ padding: '56px 0', background: 'var(--bg-soft)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(22px, 2.8vw, 26px)', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 24px 0', letterSpacing: '-0.015em' }}>
            Our guiding principles
          </h2>

          <div className="ms-rule-list">
            {PRINCIPLES.map((item) => (
              <div key={item.num} className="ms-rule-row">
                <span
                  style={{
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                    fontVariantNumeric: 'tabular-nums',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: 'var(--brand)',
                  }}
                >
                  {item.num}
                </span>
                <h3 style={{ fontSize: '17px', fontWeight: 600, color: 'var(--text-strong)', margin: 0 }}>
                  {item.title}
                </h3>
                <div className="ms-rule-body">
                  <p style={{ fontSize: '14px', color: 'var(--text-body)', lineHeight: 1.65, margin: '0 0 10px 0', maxWidth: '60ch' }}>
                    {item.statement}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '11.5px',
                          padding: '2px 8px',
                          background: 'var(--surface)',
                          border: '1px solid var(--border)',
                          borderRadius: '2px',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section style={{ padding: '56px 0 64px', background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(22px, 2.8vw, 26px)', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 24px 0', letterSpacing: '-0.015em' }}>
            Our journey
          </h2>

          <div className="ms-cols-3" style={{ marginBottom: '48px' }}>
            {JOURNEY.map((phase) => (
              <div
                key={phase.phase}
                style={{
                  padding: '24px',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderTop: '2px solid var(--brand)',
                  borderRadius: '2px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--brand)', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace' }}>
                    {phase.phase}
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', background: 'var(--bg-soft)', border: '1px solid var(--border)', padding: '1px 7px', borderRadius: '2px' }}>
                    {phase.badge}
                  </span>
                </div>
                <h3 style={{ fontSize: '17px', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 8px 0' }}>
                  {phase.title}
                </h3>
                <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="ms-cta-strip">
            <div style={{ maxWidth: '540px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 6px 0' }}>
                Join the developer community
              </h2>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.55 }}>
                Participate in upcoming Azure workshops, compete in campus hackathons, or collaborate on open-source projects.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
              <Link href="/events" className="ms-btn">
                See upcoming events
              </Link>
              <Link href="/team" className="ms-link">
                <span>Meet the team</span>
                <ChevronRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
