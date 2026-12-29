'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Linkedin, Instagram, MessageSquare, Globe } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const socialLinks = [
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/company/microsoft-student-community-srm-university/',
      icon: Linkedin,
      label: 'LinkedIn',
    },
    {
      name: 'Discord',
      href: 'https://discord.gg/K5NC5wAhg',
      icon: MessageSquare,
      label: 'Discord Community',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/msc.srmap/?igsh=YmEwdnlteHUwNjVs#/',
      icon: Instagram,
      label: 'Instagram',
    },
    {
      name: 'Reddit',
      href: 'https://www.reddit.com/user/MSC_SRMAP/',
      icon: Globe,
      label: 'Reddit',
    },
    {
      name: 'Email',
      href: 'mailto:msc.community@srmap.edu.in',
      icon: Mail,
      label: 'Email Us',
    },
  ];

  const columns = [
    {
      heading: 'Chapter',
      links: [
        { label: 'Home', href: '/' },
        { label: 'About', href: '/about' },
        { label: 'Team', href: '/team' },
        { label: 'Gallery', href: '/gallery' },
      ],
    },
    {
      heading: 'Programs',
      links: [
        { label: 'Events', href: '/events' },
        { label: 'Workshops', href: '/workshops' },
        { label: 'Hackathons', href: '/hackathons' },
      ],
    },
    {
      heading: 'Portal',
      links: [
        { label: 'Tickets', href: '/ticket' },
        { label: 'Sign in', href: '/login' },
        { label: 'Terms of use', href: '/terms' },
        { label: 'Privacy', href: '/privacy' },
      ],
    },
  ];

  return (
    <footer className="ms-footer">
      <div className="container">
        <div className="ms-footer-grid">
          {/* Identity & Contact */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <img
                src="https://lkbwunzswqbnoygxtilm.supabase.co/storage/v1/object/public/webpage/MSC%20Logo.png"
                alt="MSC"
                style={{ width: '26px', height: '26px', objectFit: 'contain' }}
              />
              <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-strong)' }}>
                MSC &middot; SRM-AP
              </span>
            </div>

            <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6, margin: '0 0 10px 0', maxWidth: '280px' }}>
              SRM University-AP, Neerukonda, Mangalagiri Mandal, Andhra Pradesh 522240
            </p>
            <a
              href="mailto:msc.community@srmap.edu.in"
              style={{ display: 'inline-block', fontSize: '12.5px', color: 'var(--brand)', textDecoration: 'none', fontWeight: 500, marginBottom: '14px' }}
            >
              msc.community@srmap.edu.in
            </a>

            <div style={{ display: 'flex', gap: '6px' }}>
              {socialLinks.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.label}
                    aria-label={s.label}
                    style={{
                      width: '30px',
                      height: '30px',
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      borderRadius: '2px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--text-muted)',
                      textDecoration: 'none',
                    }}
                  >
                    <Icon size={14} />
                  </a>
                );
              })}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="ms-footer-heading">{col.heading}</h3>
              <ul className="ms-footer-list">
                {col.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="ms-footer-link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="ms-footer-bottom">
          <span>&copy; 2026 Microsoft Student Community &middot; SRM University-AP</span>
          <div style={{ display: 'flex', gap: '18px', alignItems: 'center', flexWrap: 'wrap' }}>
            <Link href="/terms" className="ms-footer-link" style={{ fontSize: '11px' }}>
              Terms of use
            </Link>
            <Link href="/privacy" className="ms-footer-link" style={{ fontSize: '11px' }}>
              Privacy
            </Link>
            <Link href="/about" className="ms-footer-link" style={{ fontSize: '11px' }}>
              About
            </Link>
            <a href="mailto:msc.community@srmap.edu.in" className="ms-footer-link" style={{ fontSize: '11px' }}>
              Contact us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
