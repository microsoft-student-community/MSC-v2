import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, Clock3, UsersRound, Wrench } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Team | Microsoft Student Community | SRM University-AP',
  description:
    'The Microsoft Student Community team directory is currently being updated. Check back soon to meet the people behind the community.',
  alternates: {
    canonical: '/team',
  },
  openGraph: {
    title: 'Team | Microsoft Student Community | SRM University-AP',
    description:
      'Our team directory is being refreshed. Check back soon to meet the people behind Microsoft Student Community.',
    url: '/team',
  },
};

export default function TeamPage() {
  return (
    <main
      style={{
        minHeight: 'calc(100vh - 1px)',
        display: 'flex',
        alignItems: 'center',
        padding: 'clamp(56px, 9vw, 112px) 0',
        background:
          'radial-gradient(ellipse at 50% 0%, var(--brand-soft) 0%, transparent 52%), var(--bg)',
      }}
    >
      <div className="container" style={{ width: '100%' }}>
        <section
          aria-labelledby="team-development-title"
          style={{
            position: 'relative',
            isolation: 'isolate',
            overflow: 'hidden',
            maxWidth: '860px',
            margin: '0 auto',
            padding: 'clamp(28px, 6vw, 64px)',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            boxShadow: 'var(--shadow-rest)',
            textAlign: 'center',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              zIndex: -1,
              width: '280px',
              height: '280px',
              borderRadius: '50%',
              top: '-190px',
              right: '-100px',
              background: 'var(--brand-soft)',
              filter: 'blur(2px)',
            }}
          />

          <div
            aria-hidden="true"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 12px)',
              gridTemplateRows: 'repeat(2, 12px)',
              gap: '4px',
              width: 'fit-content',
              margin: '0 auto 30px',
            }}
          >
            <span style={{ background: '#f25022', borderRadius: '2px' }} />
            <span style={{ background: '#7fba00', borderRadius: '2px' }} />
            <span style={{ background: '#00a4ef', borderRadius: '2px' }} />
            <span style={{ background: '#ffb900', borderRadius: '2px' }} />
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '7px 12px',
              marginBottom: '22px',
              border: '1px solid var(--border)',
              borderRadius: '999px',
              background: 'var(--bg-soft)',
              color: 'var(--text-muted)',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
            }}
          >
            <Clock3 size={14} aria-hidden="true" />
            <span>Page under development</span>
          </div>

          <div
            aria-hidden="true"
            style={{
              width: '76px',
              height: '76px',
              display: 'grid',
              placeItems: 'center',
              margin: '0 auto 24px',
              borderRadius: '18px',
              color: 'var(--brand)',
              background: 'var(--brand-soft)',
              border: '1px solid var(--border)',
            }}
          >
            <UsersRound size={34} strokeWidth={1.7} />
          </div>

          <p
            style={{
              margin: '0 0 12px',
              color: 'var(--brand)',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            Microsoft Student Community
          </p>

          <h1
            id="team-development-title"
            style={{
              maxWidth: '650px',
              margin: '0 auto 16px',
              color: 'var(--text-strong)',
              fontSize: 'clamp(30px, 5vw, 48px)',
              fontWeight: 650,
              letterSpacing: '-0.035em',
              lineHeight: 1.12,
            }}
          >
            Our team is getting ready.
          </h1>

          <p
            style={{
              maxWidth: '560px',
              margin: '0 auto',
              color: 'var(--text-muted)',
              fontSize: 'clamp(15px, 2vw, 17px)',
              lineHeight: 1.75,
            }}
          >
            We’re refreshing this page to introduce the people who make our
            community happen. The team directory will be available soon.
          </p>

          <div
            style={{
              width: '100%',
              maxWidth: '360px',
              height: '4px',
              margin: '34px auto 30px',
              overflow: 'hidden',
              borderRadius: '999px',
              background: 'var(--bg-soft)',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: '38%',
                height: '100%',
                borderRadius: '999px',
                background:
                  'linear-gradient(90deg, #f25022 0 25%, #7fba00 25% 50%, #00a4ef 50% 75%, #ffb900 75% 100%)',
              }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <Link
              href="/"
              className="fluent-btn fluent-btn-primary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                minHeight: '42px',
                padding: '10px 18px',
                borderRadius: '4px',
                fontSize: '14px',
              }}
            >
              <ArrowLeft size={16} />
              Back to home
            </Link>

            <Link
              href="/about"
              className="fluent-btn fluent-btn-secondary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                minHeight: '42px',
                padding: '10px 18px',
                borderRadius: '4px',
                fontSize: '14px',
              }}
            >
              About our community
              <ArrowRight size={16} />
            </Link>
          </div>

          <p
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              margin: '34px 0 0',
              color: 'var(--text-muted)',
              fontSize: '12px',
            }}
          >
            <Wrench size={13} aria-hidden="true" />
            <span>We’re working behind the scenes.</span>
          </p>
        </section>
      </div>
    </main>
  );
}
