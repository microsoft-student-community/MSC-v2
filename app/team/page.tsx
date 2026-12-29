import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { FALLBACK_TEAM, TeamMemberItem } from '@/lib/data/mock-fallback';
import { SafePortrait } from '@/components/SafeImage';
import { Linkedin, Github, Twitter, Instagram, Globe, Mail, ChevronRight } from 'lucide-react';
import { getAdminClient } from '@/lib/supabase/admin';

export const metadata: Metadata = {
  title: 'Executive Board & Team | Microsoft Student Community | SRM University-AP',
  description:
    'Meet the student executives, engineering domain leads, and coordinators driving Microsoft Student Community at SRM University-AP.',
  alternates: { canonical: '/team' },
  openGraph: {
    title: 'Executive Board & Team | Microsoft Student Community | SRM University-AP',
    description:
      'Meet the student executives, engineering domain leads, and coordinators driving Microsoft Student Community at SRM University-AP.',
    url: '/team',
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

function sortByOrder(list: TeamMemberItem[]): TeamMemberItem[] {
  return [...list].sort((a, b) => (a.display_order ?? 999) - (b.display_order ?? 999));
}

export default async function TeamPage() {
  let teamList = FALLBACK_TEAM;
  try {
    const supabase = getAdminClient();
    const queryPromise = supabase
      .from('team_members')
      .select('*')
      .order('tier', { ascending: true });

    const timeoutPromise = new Promise<{ data: null; error: Error }>((_, reject) =>
      setTimeout(() => reject(new Error('Team fetch timeout')), 1500)
    );

    const { data, error } = (await Promise.race([queryPromise, timeoutPromise])) as any;
    if (!error && data && data.length > 0) {
      teamList = data as TeamMemberItem[];
    }
  } catch {
    // Fall back to mock team if table is empty or unreachable
  }

  const chiefBoard = sortByOrder(teamList.filter((m) => m.tier === 'chief'));
  const boardMembers = sortByOrder(teamList.filter((m) => m.tier === 'board' || m.tier === 'lead'));
  const teamMembers = sortByOrder(teamList.filter((m) => m.tier === 'member'));

  const sections = [
    {
      id: 'leadership',
      title: 'Leadership',
      subtitle: 'Strategic governance, university relations, and chapter direction',
      members: chiefBoard,
    },
    {
      id: 'leads',
      title: 'Team leads',
      subtitle: 'Cloud engineering, technical architecture, brand communications, and operations',
      members: boardMembers,
    },
    {
      id: 'members',
      title: 'Members',
      subtitle: 'Developers, moderators, and student community coordinators',
      members: teamMembers,
    },
  ].filter((section) => section.members.length > 0);

  const renderMemberCard = (member: TeamMemberItem) => {
    const hasSocials = Boolean(
      member.linkedin_url ||
        member.github_url ||
        member.twitter_url ||
        member.instagram_url ||
        member.portfolio_url
    );

    return (
      <article key={member.id} className="ms-member-card">
        <div className="ms-member-body">
          <SafePortrait
            src={member.image_url}
            name={member.name}
            initials={getInitials(member.name)}
            color={getAvatarColor(member.name)}
            className="ms-member-photo"
          />

          <div className="ms-member-meta">
            {member.category && (
              <div className="ms-member-cat">
                {member.category}
              </div>
            )}

            <h3 className="ms-member-name">
              {member.name}
            </h3>

            <span className="ms-member-role">
              {member.role}
            </span>

            {member.email && (
              <a
                href={`mailto:${member.email}`}
                title={member.email}
                className="ms-member-email"
              >
                <Mail size={13} color="var(--brand)" style={{ flexShrink: 0 }} />
                <span>{member.email}</span>
              </a>
            )}
          </div>
        </div>

        {hasSocials && (
          <div className="ms-member-footer">
            {member.linkedin_url && (
              <a href={member.linkedin_url} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} LinkedIn`} title="LinkedIn Profile" className="ms-social">
                <Linkedin size={14} />
              </a>
            )}
            {member.github_url && (
              <a href={member.github_url} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} GitHub`} title="GitHub Profile" className="ms-social">
                <Github size={14} />
              </a>
            )}
            {member.twitter_url && (
              <a href={member.twitter_url} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} Twitter / X`} title="Twitter Profile" className="ms-social">
                <Twitter size={14} />
              </a>
            )}
            {member.instagram_url && (
              <a href={member.instagram_url} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} Instagram`} title="Instagram Profile" className="ms-social">
                <Instagram size={14} />
              </a>
            )}
            {member.portfolio_url && (
              <a href={member.portfolio_url} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} Portfolio`} title="Personal Website" className="ms-social">
                <Globe size={14} />
              </a>
            )}
          </div>
        )}
      </article>
    );
  };

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--text-body)', fontFamily: 'var(--font-family)' }}>
      {/* Calm Light Page Header */}
      <header className="ms-sub-header">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h1 className="ms-sub-title">Our team</h1>
              <p className="ms-sub-lead">
                Meet the student leads, domain architects, and engineers organizing hackathons, workshops, and technical sessions at SRM University-AP.
              </p>
            </div>
            {sections.length > 1 && (
              <nav aria-label="Team sections" style={{ display: 'flex', gap: '18px', flexWrap: 'wrap' }}>
                {sections.map((section) => (
                  <a key={section.id} href={`#${section.id}`} className="ms-link" style={{ fontSize: '13px' }}>
                    <span>{section.title}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 400 }}>
                      ({section.members.length})
                    </span>
                  </a>
                ))}
              </nav>
            )}
          </div>
        </div>
      </header>

      <div style={{ padding: '48px 0 64px', background: 'var(--bg)' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '56px' }}>
          {sections.map((section) => (
            <section key={section.id} id={section.id} style={{ scrollMarginTop: '72px' }}>
              <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '12px', marginBottom: '22px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <h2 style={{ fontSize: '21px', fontWeight: 600, color: 'var(--text-strong)', margin: 0, letterSpacing: '-0.01em' }}>
                    {section.title}
                  </h2>
                  <span style={{ fontSize: '11.5px', fontWeight: 600, fontVariantNumeric: 'tabular-nums', padding: '1px 7px', borderRadius: '2px', background: 'var(--bg-soft)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                    {section.members.length}
                  </span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>
                  {section.subtitle}
                </p>
              </div>

              <div className="ms-member-grid">
                {section.members.map((member) => renderMemberCard(member))}
              </div>
            </section>
          ))}

          <div className="ms-cta-strip">
            <div style={{ maxWidth: '540px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 6px 0' }}>
                Interested in joining the team?
              </h2>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.55 }}>
                Applications for student leads, developers, and event coordinators open each semester at SRM University-AP.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
              <Link href="/events" className="ms-btn">
                See upcoming events
              </Link>
              <Link href="/about" className="ms-link">
                <span>About our chapter</span>
                <ChevronRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
