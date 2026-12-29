import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ChevronRight,
  Calendar,
  MapPin,
  Users,
  Ticket,
  Terminal,
  Trophy,
  Images,
  Mail,
} from 'lucide-react';
import { SafeImage, SafeAvatar } from '@/components/SafeImage';
import {
  FALLBACK_EVENTS,
  FALLBACK_GALLERY,
  FALLBACK_TEAM,
  EventItem,
  GalleryItem,
  TeamMemberItem,
} from '@/lib/data/mock-fallback';
import { getAdminClient } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Microsoft Student Community | SRM University-AP',
  description:
    'The student developer community at SRM University-AP. Hands-on Azure and AI workshops, hackathons, and open-source collaboration.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Microsoft Student Community | SRM University-AP',
    description:
      'Hands-on Azure and AI workshops, hackathons, and peer-led engineering sessions at SRM University-AP.',
    url: '/',
  },
};

const AVATAR_PALETTE = ['#0067b8', '#107c10', '#d83b01', '#5c2d91', '#008272', '#004e8c'];

function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_PALETTE[Math.abs(hash) % AVATAR_PALETTE.length];
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function stripHtml(text?: string): string {
  if (!text) return '';
  return text
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function withTimeout<T>(promise: PromiseLike<T>, ms: number): Promise<T> {
  return Promise.race([
    Promise.resolve(promise),
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error('Fetch timeout')), ms)),
  ]);
}

function formatDate(dateStr?: string) {
  const d = dateStr ? new Date(dateStr) : null;
  if (!d || isNaN(d.getTime())) {
    return { short: 'TBA', year: '', full: 'Date to be announced' };
  }
  return {
    short: d.toLocaleDateString('en-US', { month: 'short', day: '2-digit' }).toUpperCase(),
    year: String(d.getFullYear()),
    full: d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }),
  };
}

function getStatus(ev: EventItem): { label: string; style: React.CSSProperties } {
  const completed = ev.status === 'completed' || Boolean(ev.date_end && new Date(ev.date_end) < new Date());
  if (completed) {
    return {
      label: 'Completed',
      style: { background: 'var(--bg-soft)', color: 'var(--text-muted)', border: '1px solid var(--border)' },
    };
  }
  if (ev.registration_open) {
    return {
      label: 'Open',
      style: { background: 'var(--success-bg)', color: 'var(--success)', border: '1px solid rgba(14, 122, 13, 0.2)' },
    };
  }
  return {
    label: 'Closed',
    style: { background: 'var(--warning-bg)', color: 'var(--warning)', border: '1px solid rgba(216, 59, 1, 0.2)' },
  };
}

export default async function HomePage() {
  let allEvents: EventItem[] = FALLBACK_EVENTS;
  let teamList: TeamMemberItem[] = FALLBACK_TEAM;
  let galleryList: GalleryItem[] = FALLBACK_GALLERY;

  try {
    const supabase = getAdminClient();
    const [eventsRes, teamRes, galleryRes] = await Promise.allSettled([
      withTimeout(
        supabase.from('events').select('*').eq('is_published', true).order('date_start', { ascending: false }),
        2200
      ),
      withTimeout(
        supabase.from('team_members').select('*').order('display_order', { ascending: true }).limit(8),
        1800
      ),
      withTimeout(
        supabase.from('gallery_items').select('*').order('created_at', { ascending: false }).limit(8),
        1800
      ),
    ]);

    if (eventsRes.status === 'fulfilled' && !eventsRes.value.error && eventsRes.value.data?.length) {
      allEvents = eventsRes.value.data as EventItem[];
    }
    if (teamRes.status === 'fulfilled' && !teamRes.value.error && teamRes.value.data?.length) {
      teamList = teamRes.value.data as TeamMemberItem[];
    }
    if (galleryRes.status === 'fulfilled' && !galleryRes.value.error && galleryRes.value.data?.length) {
      galleryList = galleryRes.value.data as GalleryItem[];
    }
  } catch {
    // Fallback catalogs already loaded
  }

  const openUpcoming = allEvents.filter((e) => e.status === 'upcoming' && e.registration_open);
  const upcomingList = allEvents.filter((e) => e.status === 'upcoming');
  const flagship = openUpcoming[0] || upcomingList[0] || allEvents[0];
  const moreEvents = allEvents.filter((e) => e.id !== flagship?.id).slice(0, 3);

  const workshopImg =
    allEvents.find((e) => e.type?.toLowerCase().includes('workshop'))?.image_url ||
    galleryList.find((g) => g.category?.toLowerCase().includes('workshop'))?.image_url ||
    '/about_visual.jpg';
  const hackathonImg =
    allEvents.find((e) => e.type?.toLowerCase().includes('hackathon'))?.image_url ||
    galleryList.find((g) => g.category?.toLowerCase().includes('hackathon'))?.image_url ||
    '/hero_bg.png';
  const galleryImg =
    galleryList.find((g) => g.image_url && g.image_url !== hackathonImg && g.image_url !== workshopImg)?.image_url ||
    '/about_visual.jpg';

  const people = teamList
    .filter((m) => m.tier === 'chief' || m.tier === 'board' || m.tier === 'lead')
    .slice(0, 4);
  const displayPeople = people.length > 0 ? people : teamList.slice(0, 4);

  const quickLinks = [
    { label: 'Events', href: '/events', icon: Calendar },
    { label: 'Workshops', href: '/workshops', icon: Terminal },
    { label: 'Hackathons', href: '/hackathons', icon: Trophy },
    { label: 'Tickets', href: '/ticket', icon: Ticket },
    { label: 'Team', href: '/team', icon: Users },
    { label: 'Gallery', href: '/gallery', icon: Images },
  ];

  const cards = [
    {
      title: 'Cloud & AI workshops',
      desc: 'Hands-on labs with Azure, Qiskit, web systems, and applied AI designed for campus developers.',
      image: workshopImg,
      fallback: '/about_visual.jpg',
      href: '/workshops',
      cta: 'Explore workshops',
    },
    {
      title: 'Hackathons & sprints',
      desc: 'Team events like SYNORA where students build and demo working software under real deadlines.',
      image: hackathonImg,
      fallback: '/hero_bg.png',
      href: '/hackathons',
      cta: 'View hackathons',
    },
    {
      title: 'Campus photo archive',
      desc: 'Highlights from keynotes, Ora sessions, lab workshops, and demos across SRM University-AP.',
      image: galleryImg,
      fallback: '/about_visual.jpg',
      href: '/gallery',
      cta: 'Open gallery',
    },
  ];

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--text-body)', fontFamily: 'var(--font-family)' }}>
      {/* 1. Hero Banner (clean full-bleed Microsoft Fluent wave) */}
      <section className="ms-hero" aria-label="Introduction">
        <img src="/hero_bg.png" alt="" aria-hidden="true" className="ms-hero-img" />
        <div className="ms-hero-scrim" />

        <div className="container" style={{ position: 'relative', zIndex: 1, padding: '64px 0' }}>
          <div style={{ maxWidth: '580px' }}>
            <h1
              style={{
                fontSize: 'clamp(32px, 4.6vw, 48px)',
                fontWeight: 600,
                lineHeight: 1.14,
                letterSpacing: '-0.02em',
                color: '#ffffff',
                margin: '0 0 16px 0',
              }}
            >
              Microsoft Student Community
            </h1>
            <p
              style={{
                fontSize: 'clamp(15px, 1.8vw, 17px)',
                lineHeight: 1.55,
                color: 'rgba(255, 255, 255, 0.88)',
                margin: '0 0 28px 0',
                maxWidth: '48ch',
              }}
            >
              The student-led engineering community at SRM University-AP for Azure, AI workshops, hackathons, and open source.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '20px' }}>
              <Link href="/events" className="ms-btn">
                Explore events
              </Link>
              <a
                href="https://discord.gg/K5NC5wAhg"
                target="_blank"
                rel="noopener noreferrer"
                className="ms-link-light"
              >
                <span>Join Discord</span>
                <ChevronRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Links Row (Microsoft.com pattern) */}
      <nav className="container" aria-label="Quick links">
        <div className="ms-quicklinks">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="ms-quicklink">
                <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* 3. Photo-Led Feature Cards (Microsoft.com pattern) */}
      <section style={{ padding: '8px 0 64px', background: 'var(--bg)' }}>
        <div className="container">
          <div className="ms-card-grid">
            {cards.map((card) => (
              <article key={card.href} className="ms-card">
                <div className="ms-card-media">
                  <SafeImage src={card.image} fallbackSrc={card.fallback} alt={card.title} />
                </div>
                <div className="ms-card-body">
                  <h2
                    style={{
                      fontSize: '20px',
                      fontWeight: 600,
                      color: 'var(--text-strong)',
                      margin: '0 0 8px 0',
                      lineHeight: 1.25,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {card.title}
                  </h2>
                  <p style={{ fontSize: '14px', color: 'var(--text-body)', lineHeight: 1.55, margin: '0 0 20px 0', flex: 1 }}>
                    {card.desc}
                  </p>
                  <Link href={card.href} className="ms-link" style={{ marginTop: 'auto' }}>
                    <span>{card.cta}</span>
                    <ChevronRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Event + Quiet Agenda List */}
      <section style={{ padding: '64px 0', background: 'var(--bg-soft)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 28px)', fontWeight: 600, color: 'var(--text-strong)', margin: 0, letterSpacing: '-0.015em' }}>
              Featured event
            </h2>
            <Link href="/events" className="ms-link">
              <span>All events</span>
              <ChevronRight size={15} />
            </Link>
          </div>

          {flagship && (() => {
            const dateInfo = formatDate(flagship.date_start);
            const status = getStatus(flagship);
            const isPaid = flagship.form_requirements?.event_pricing === 'paid';
            const priceLabel = isPaid ? `₹${flagship.form_requirements.registration_fee}` : 'Free';
            const cleanDesc = stripHtml(flagship.description);

            return (
              <div className="ms-split">
                <div className="ms-split-media">
                  <SafeImage src={flagship.image_url} fallbackSrc="/hero_bg.png" alt={flagship.title} loading="eager" />
                </div>
                <div className="ms-split-body">
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '12px' }}>
                    <span className="fluent-badge" style={{ ...status.style, borderRadius: '2px', fontSize: '11.5px' }}>
                      {status.label}
                    </span>
                    {flagship.type && (
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500 }}>
                        {flagship.type}
                      </span>
                    )}
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>&middot; {priceLabel}</span>
                  </div>

                  <h3 style={{ fontSize: 'clamp(22px, 2.8vw, 26px)', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 10px 0', lineHeight: 1.25 }}>
                    {flagship.title}
                  </h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-body)', lineHeight: 1.6, margin: '0 0 20px 0', maxWidth: '50ch' }}>
                    {cleanDesc.length > 220 ? `${cleanDesc.slice(0, 217).trimEnd()}…` : cleanDesc}
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '24px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <Calendar size={14} color="var(--brand)" /> {dateInfo.full}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <MapPin size={14} color="var(--brand)" /> {flagship.location}
                    </span>
                    {flagship.max_capacity ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <Users size={14} color="var(--brand)" /> {flagship.max_capacity} seats
                      </span>
                    ) : null}
                  </div>

                  <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <Link href={`/events/${flagship.slug}`} className="ms-btn">
                      View event details
                    </Link>
                    <Link href="/ticket" className="ms-link">
                      <span>Find your ticket</span>
                      <ChevronRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })()}

          {moreEvents.length > 0 && (
            <div className="ms-agenda" style={{ marginTop: '32px' }}>
              {moreEvents.map((ev) => {
                const d = formatDate(ev.date_start);
                const s = getStatus(ev);
                return (
                  <div key={ev.id} className="ms-agenda-row">
                    <div
                      className="ms-agenda-date"
                      style={{
                        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                        fontVariantNumeric: 'tabular-nums',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        color: 'var(--text-strong)',
                      }}
                    >
                      {d.short} {d.year}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <Link
                        href={`/events/${ev.slug}`}
                        style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-strong)', textDecoration: 'none' }}
                      >
                        {ev.title}
                      </Link>
                      <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {[ev.type, ev.location].filter(Boolean).join(' · ')}
                      </div>
                    </div>
                    <span className="fluent-badge" style={{ ...s.style, borderRadius: '2px', fontSize: '11px' }}>
                      {s.label}
                    </span>
                    <Link href={`/events/${ev.slug}`} className="ms-link" style={{ fontSize: '13px' }}>
                      <span>Details</span>
                      <ChevronRight size={14} />
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 5. About the Chapter Split Banner */}
      <section style={{ padding: '64px 0', background: 'var(--bg)' }}>
        <div className="container">
          <div className="ms-split">
            <div className="ms-split-body">
              <h2 style={{ fontSize: 'clamp(24px, 3vw, 30px)', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 12px 0', lineHeight: 1.2, letterSpacing: '-0.015em' }}>
                Built by students at SRM University-AP
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--text-body)', lineHeight: 1.65, margin: '0 0 24px 0', maxWidth: '48ch' }}>
                Founded by Jayanth Ramakrishnan and mentored by Dr. Murali Krishna Enduri and Dr. CV Tomy, our chapter brings students together across departments to learn cloud engineering, AI, and software development.
              </p>

              <div
                style={{
                  display: 'flex',
                  gap: '28px',
                  flexWrap: 'wrap',
                  paddingTop: '18px',
                  marginBottom: '24px',
                  borderTop: '1px solid var(--border)',
                }}
              >
                {[
                  { num: '1,200+', label: 'Members' },
                  { num: '18+', label: 'Hackathons' },
                  { num: '45+', label: 'Workshops' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--text-strong)', fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em' }}>
                      {stat.num}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{stat.label}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', alignItems: 'center' }}>
                <Link href="/about" className="ms-btn">
                  About our chapter
                </Link>
                <Link href="/team" className="ms-link">
                  <span>Meet the team</span>
                  <ChevronRight size={15} />
                </Link>
              </div>
            </div>

            <div className="ms-split-media">
              <img src="/about_visual.jpg" alt="Microsoft Student Community artwork" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Chapter Leads + Contact Strip */}
      <section style={{ padding: '56px 0 64px', background: 'var(--bg-soft)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          {displayPeople.length > 0 && (
            <div style={{ marginBottom: '48px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
                <h2 style={{ fontSize: '22px', fontWeight: 600, color: 'var(--text-strong)', margin: 0, letterSpacing: '-0.01em' }}>
                  Leadership
                </h2>
                <Link href="/team" className="ms-link" style={{ fontSize: '13.5px' }}>
                  <span>View full team</span>
                  <ChevronRight size={14} />
                </Link>
              </div>

              <div className="ms-team-row">
                {displayPeople.map((person) => (
                  <Link key={person.id} href="/team" className="ms-team-mini">
                    <SafeAvatar
                      src={person.image_url}
                      name={person.name}
                      initials={getInitials(person.name)}
                      color={getAvatarColor(person.name)}
                      size={44}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {person.name}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {person.role}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '20px',
              padding: '28px 32px',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '2px',
            }}
          >
            <div style={{ maxWidth: '560px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 6px 0' }}>
                Get in touch
              </h2>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.55 }}>
                For speaker invites, sponsorships, or club collaborations, write to us at{' '}
                <a href="mailto:msc.community@srmap.edu.in" style={{ fontWeight: 500 }}>
                  msc.community@srmap.edu.in
                </a>
                .
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
              <a href="mailto:msc.community@srmap.edu.in" className="ms-btn">
                <Mail size={14} /> Email us
              </a>
              <a
                href="https://discord.gg/K5NC5wAhg"
                target="_blank"
                rel="noopener noreferrer"
                className="ms-btn ms-btn-outline"
              >
                Join Discord
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
