'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Calendar, MapPin, Users, ExternalLink, ChevronRight, Search, X } from 'lucide-react';
import { EventItem } from '@/lib/data/mock-fallback';
import { SafeImage } from '@/components/SafeImage';
import EventTicketBubble from '@/components/EventTicketBubble';

function normalizeKey(value: string): string {
  return value.trim().toLowerCase().replace(/s$/, '');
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

function formatDate(dateStr?: string): string {
  const d = dateStr ? new Date(dateStr) : null;
  if (!d || isNaN(d.getTime())) return 'Date to be announced';
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function getStatus(ev: EventItem): { label: string; style: React.CSSProperties } {
  const isCompleted =
    ev.status === 'completed' ||
    Boolean(
      ev.date_end &&
        !isNaN(new Date(ev.date_end).getTime()) &&
        new Date(ev.date_end).getTime() < Date.now()
    );

  if (isCompleted) {
    return {
      label: 'Completed',
      style: { background: 'var(--bg-soft)', color: 'var(--text-muted)', border: '1px solid var(--border)' },
    };
  }
  if (ev.registration_open) {
    return {
      label: 'Registration open',
      style: { background: 'var(--success-bg)', color: 'var(--success)', border: '1px solid rgba(14, 122, 13, 0.2)' },
    };
  }
  if (ev.show_opening_soon) {
    return {
      label: 'Opening soon',
      style: { background: 'var(--info-bg)', color: 'var(--info)', border: '1px solid rgba(0, 103, 184, 0.2)' },
    };
  }
  return {
    label: 'Closed',
    style: { background: 'var(--warning-bg)', color: 'var(--warning)', border: '1px solid rgba(216, 59, 1, 0.2)' },
  };
}

const BASE_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'hackathon', label: 'Hackathons' },
  { id: 'workshop', label: 'Workshops' },
  { id: 'webinar', label: 'Webinars' },
  { id: 'speaker', label: 'Speaker sessions' },
];

export default function EventsClient({ events }: { events: EventItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Keep standard tabs and automatically surface any custom event.type created in admin
  const categories = useMemo(() => {
    const list = [...BASE_CATEGORIES];
    const ids = new Set(list.map((c) => c.id));
    events.forEach((ev) => {
      if (!ev.type) return;
      const key = normalizeKey(ev.type);
      if (key && !Array.from(ids).some((k) => k !== 'all' && key.includes(k))) {
        ids.add(key);
        list.push({ id: key, label: ev.type });
      }
    });
    return list;
  }, [events]);

  const matchesCategory = (ev: EventItem, catId: string) =>
    catId === 'all' || normalizeKey(ev.type || '').includes(catId);

  const openUpcoming = events.filter((e) => e.status === 'upcoming' && e.registration_open);
  const upcomingEvents = events.filter((e) => e.status === 'upcoming');
  const featuredEvent = openUpcoming[0] || upcomingEvents[0] || events[0];

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events.filter((ev) => {
      if (!matchesCategory(ev, activeCategory)) return false;
      if (!q) return true;
      return (
        ev.title.toLowerCase().includes(q) ||
        stripHtml(ev.description).toLowerCase().includes(q) ||
        (ev.location || '').toLowerCase().includes(q) ||
        (ev.type || '').toLowerCase().includes(q)
      );
    });
  }, [events, activeCategory, searchQuery]);

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--text-body)', fontFamily: 'var(--font-family)' }}>
      {/* Calm Light Page Header */}
      <header className="ms-sub-header">
        <div className="container">
          <h1 className="ms-sub-title">Events &amp; workshops</h1>
          <p className="ms-sub-lead">
            Explore upcoming hackathons, hands-on workshops, cloud sessions, and technical events hosted at SRM University-AP.
          </p>
        </div>
      </header>

      <div style={{ padding: '48px 0 72px', background: 'var(--bg)' }}>
        <div className="container">
          {/* Featured Event Split Banner */}
          {featuredEvent && (() => {
            const status = getStatus(featuredEvent);
            const isPaid = featuredEvent.form_requirements?.event_pricing === 'paid';
            const priceLabel = isPaid ? `₹${featuredEvent.form_requirements?.registration_fee || 0}` : 'Free entry';
            const cleanDesc = stripHtml(featuredEvent.description);

            return (
              <section style={{ marginBottom: '48px' }} aria-label="Featured event">
                <div className="ms-split">
                  <div className="ms-split-media">
                    <SafeImage
                      src={featuredEvent.image_url}
                      fallbackSrc="/hero_bg.png"
                      alt={featuredEvent.title}
                      loading="eager"
                    />
                  </div>
                  <div className="ms-split-body">
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '12px' }}>
                      <span className="fluent-badge" style={{ ...status.style, borderRadius: '2px', fontSize: '11.5px' }}>
                        {status.label}
                      </span>
                      {featuredEvent.type && (
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500 }}>
                          {featuredEvent.type}
                        </span>
                      )}
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>&middot; {priceLabel}</span>
                    </div>

                    <h2 style={{ fontSize: 'clamp(22px, 3vw, 26px)', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 10px 0', lineHeight: 1.25 }}>
                      {featuredEvent.title}
                    </h2>
                    <p style={{ fontSize: '14px', color: 'var(--text-body)', lineHeight: 1.6, margin: '0 0 20px 0', maxWidth: '52ch' }}>
                      {cleanDesc}
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '24px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <Calendar size={14} color="var(--brand)" /> {formatDate(featuredEvent.date_start)}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <MapPin size={14} color="var(--brand)" /> {featuredEvent.location}
                      </span>
                      {featuredEvent.max_capacity ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                          <Users size={14} color="var(--brand)" /> {featuredEvent.max_capacity} seats capacity
                        </span>
                      ) : null}
                    </div>

                    <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
                      <Link href={`/events/${featuredEvent.slug}`} className="ms-btn">
                        View event details
                      </Link>
                      {featuredEvent.slug === 'synora-26' && (
                        <a href="/custom-events/synora/index.html" className="ms-btn ms-btn-outline">
                          <span>View microsite</span>
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            );
          })()}

          {/* Search & Pivot Filter Bar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '28px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <div style={{ position: 'relative', maxWidth: '340px', width: '100%' }}>
                <Search
                  size={14}
                  aria-hidden="true"
                  style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search events..."
                  aria-label="Search events"
                  className="fluent-input"
                  style={{ paddingLeft: '34px', paddingRight: searchQuery ? '32px' : '12px', fontSize: '13px', height: '36px', borderRadius: '2px' }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px', display: 'flex' }}
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <span style={{ fontSize: '12.5px', color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>
                {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
              </span>
            </div>

            <div className="ms-pivot" role="tablist" aria-label="Filter events by category">
              {categories.map((cat) => {
                const active = activeCategory === cat.id;
                const count = events.filter((e) => matchesCategory(e, cat.id)).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-active={active ? 'true' : 'false'}
                    onClick={() => setActiveCategory(cat.id)}
                    className="ms-pivot-tab"
                  >
                    <span>{cat.label}</span>
                    <span className="ms-pivot-num">{count}</span>
                  </button>
                );
              })}

              {activeCategory === 'hackathon' && (
                <Link href="/hackathons" className="ms-link" style={{ marginLeft: 'auto', fontSize: '12.5px', padding: '6px 8px', whiteSpace: 'nowrap' }}>
                  <span>Hackathons guide</span>
                  <ChevronRight size={14} />
                </Link>
              )}
              {activeCategory === 'workshop' && (
                <Link href="/workshops" className="ms-link" style={{ marginLeft: 'auto', fontSize: '12.5px', padding: '6px 8px', whiteSpace: 'nowrap' }}>
                  <span>Workshops guide</span>
                  <ChevronRight size={14} />
                </Link>
              )}
            </div>
          </div>

          {/* Event Card Grid */}
          {filteredEvents.length === 0 ? (
            <div style={{ padding: '56px 24px', textAlign: 'center', background: 'var(--bg-soft)', border: '1px solid var(--border)', borderRadius: '2px' }}>
              <p style={{ fontSize: '15px', color: 'var(--text-strong)', fontWeight: 600, margin: '0 0 6px 0' }}>
                No matching events found
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '0 0 18px 0' }}>
                Try clearing your search or selecting &ldquo;All&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="ms-btn ms-btn-outline"
                style={{ padding: '7px 16px', fontSize: '13px' }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="ms-card-grid">
              {filteredEvents.map((evt) => {
                const status = getStatus(evt);
                const isPaid = evt.form_requirements?.event_pricing === 'paid';
                const priceLabel = isPaid ? `₹${evt.form_requirements?.registration_fee || 0}` : 'Free';
                const cleanDesc = stripHtml(evt.description);

                return (
                  <article key={evt.id} className="ms-card">
                    <div className="ms-card-media">
                      <SafeImage src={evt.image_url} fallbackSrc="/hero_bg.png" alt={evt.title} />
                    </div>
                    <div className="ms-card-body">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                          <span className="fluent-badge" style={{ ...status.style, borderRadius: '2px', fontSize: '11px' }}>
                            {status.label}
                          </span>
                          {evt.type && (
                            <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                              {evt.type}
                            </span>
                          )}
                        </div>
                        <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-strong)', fontVariantNumeric: 'tabular-nums' }}>
                          {priceLabel}
                        </span>
                      </div>

                      <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 8px 0', lineHeight: 1.3 }}>
                        {evt.title}
                      </h3>

                      <p
                        style={{
                          fontSize: '13.5px',
                          color: 'var(--text-muted)',
                          lineHeight: 1.55,
                          flex: 1,
                          margin: '0 0 16px 0',
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {cleanDesc}
                      </p>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '12px', color: 'var(--text-muted)', borderTop: '1px solid var(--border)', paddingTop: '12px', marginBottom: '16px' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <Calendar size={13} color="var(--brand)" style={{ flexShrink: 0 }} /> {formatDate(evt.date_start)}
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <MapPin size={13} color="var(--brand)" style={{ flexShrink: 0 }} /> {evt.location}
                        </span>
                      </div>

                      <Link href={`/events/${evt.slug}`} className="ms-link" style={{ marginTop: 'auto', fontSize: '13.5px' }}>
                        <span>View details</span>
                        <ChevronRight size={15} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <EventTicketBubble />
    </div>
  );
}
