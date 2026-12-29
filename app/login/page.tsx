'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
  AlertCircle,
  CheckCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Calendar,
  Award,
  Users,
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'signin' | 'reset'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const supabase = createClient();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      if (mode === 'signin') {
        const cleanEmail = email.trim().toLowerCase();

        // Strict Supabase cryptographic password verification
        const { data, error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
        if (error) throw error;

        if (data?.user) {
          const { data: profile } = await supabase
            .from('member_profiles')
            .select('role, is_onboarded')
            .eq('id', data.user.id)
            .single();

          if (profile?.role === 'admin') {
            router.push('/admin');
            return;
          }

          if (!profile?.is_onboarded) {
            router.push('/onboarding');
            return;
          }
        }

        router.push('/events');
      } else if (mode === 'reset') {
        const res = await fetch('/api/auth/request-password-reset', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to submit reset request.');
        setMessage({
          type: 'success',
          text: 'If your account exists, your reset request has been submitted for administrator review.',
        });
      }
    } catch (err: any) {
      if (err.message === 'Failed to fetch' || err.message?.includes('fetch')) {
        setMessage({
          type: 'error',
          text: 'Cannot reach authentication service. Please check your network connection.',
        });
      } else {
        setMessage({ type: 'error', text: err.message || 'Authentication error.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ms-auth-page">
      <div className="ms-auth-shell">
        {/* Visual Brand Panel (matches homepage hero wave) */}
        <aside className="ms-auth-aside" aria-label="Chapter Portal overview">
          <img
            src="/hero_bg.png"
            alt=""
            aria-hidden="true"
            className="ms-auth-aside-img"
          />
          <div className="ms-auth-aside-scrim" />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div
              style={{
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.04em',
                color: 'rgba(255, 255, 255, 0.82)',
                textTransform: 'uppercase',
              }}
            >
              Microsoft Student Community
            </div>
            <div
              style={{
                fontSize: '13px',
                color: 'rgba(255, 255, 255, 0.72)',
                marginTop: '2px',
              }}
            >
              SRM University-AP
            </div>
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2
              style={{
                fontSize: '26px',
                fontWeight: 600,
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
                color: '#ffffff',
                margin: '0 0 10px 0',
              }}
            >
              Chapter Portal
            </h2>
            <p
              style={{
                fontSize: '13.5px',
                lineHeight: 1.55,
                color: 'rgba(255, 255, 255, 0.84)',
                margin: '0 0 20px 0',
                maxWidth: '34ch',
              }}
            >
              Manage events, registrations, team profiles, and member operations from one workspace.
            </p>
            <ul className="ms-auth-aside-list">
              <li>
                <Calendar size={15} strokeWidth={1.7} aria-hidden="true" />
                <span>Events &amp; registrations</span>
              </li>
              <li>
                <Award size={15} strokeWidth={1.7} aria-hidden="true" />
                <span>Attendance &amp; certificates</span>
              </li>
              <li>
                <Users size={15} strokeWidth={1.7} aria-hidden="true" />
                <span>Team &amp; gallery updates</span>
              </li>
            </ul>
          </div>
        </aside>

        {/* Sign-in / Reset Form Panel */}
        <section className="ms-auth-panel" aria-labelledby="login-heading">
          {/* Chapter Portal Wordmark */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '22px' }}>
            {!logoFailed && (
              <img
                src="https://lkbwunzswqbnoygxtilm.supabase.co/storage/v1/object/public/webpage/MSC%20Logo.png"
                alt="MSC Logo"
                onError={() => setLogoFailed(true)}
                style={{ width: '28px', height: '28px', objectFit: 'contain', flexShrink: 0 }}
              />
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: 'var(--text-strong)',
                  letterSpacing: '-0.01em',
                }}
              >
                MSC Portal
              </span>
              <span
                aria-hidden="true"
                style={{ width: '1px', height: '14px', backgroundColor: 'var(--border)' }}
              />
              <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
                SRM-AP Chapter
              </span>
            </div>
          </div>

          {/* Heading */}
          <h1
            id="login-heading"
            style={{
              fontSize: '26px',
              fontWeight: 600,
              color: 'var(--text-strong)',
              margin: '0 0 6px 0',
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
            }}
          >
            {mode === 'signin' && 'Sign in'}
            {mode === 'reset' && 'Reset password'}
          </h1>
          <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', margin: '0 0 24px 0', lineHeight: 1.5 }}>
            {mode === 'signin' && 'Sign in with your member or administrator account.'}
            {mode === 'reset' && 'Submit a password reset request for administrator approval.'}
          </p>

          {/* Status Message */}
          {message && (
            <div
              role="alert"
              aria-live="polite"
              style={{
                padding: '10px 12px',
                borderRadius: '2px',
                fontSize: '12.5px',
                lineHeight: 1.5,
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                background: message.type === 'error' ? 'var(--danger-bg)' : 'var(--success-bg)',
                color: message.type === 'error' ? 'var(--danger)' : 'var(--success)',
                border: `1px solid ${message.type === 'error' ? 'rgba(197, 15, 31, 0.22)' : 'rgba(14, 122, 13, 0.22)'}`,
              }}
            >
              {message.type === 'error' ? (
                <AlertCircle size={15} style={{ flexShrink: 0, marginTop: '2px' }} />
              ) : (
                <CheckCircle size={15} style={{ flexShrink: 0, marginTop: '2px' }} />
              )}
              <span>{message.text}</span>
            </div>
          )}

          <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label
                htmlFor="login-email"
                style={{
                  display: 'block',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  marginBottom: '6px',
                  color: 'var(--text-strong)',
                }}
              >
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                required
                placeholder="name@srmap.edu.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="ms-auth-input"
              />
            </div>

            {mode === 'signin' && (
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '6px',
                    gap: '12px',
                  }}
                >
                  <label
                    htmlFor="login-password"
                    style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--text-strong)' }}
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('reset');
                      setMessage(null);
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--brand)',
                      fontSize: '12px',
                      fontWeight: 500,
                      cursor: 'pointer',
                      padding: 0,
                      fontFamily: 'var(--font-family)',
                    }}
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="ms-auth-pw-wrap">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="ms-auth-input"
                    style={{ paddingRight: '40px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="ms-auth-pw-toggle"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'reset' && (
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setMessage(null);
                }}
                style={{
                  alignSelf: 'flex-start',
                  background: 'none',
                  border: 'none',
                  color: 'var(--brand)',
                  cursor: 'pointer',
                  fontSize: '12.5px',
                  fontWeight: 500,
                  fontFamily: 'var(--font-family)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: 0,
                }}
              >
                <ArrowLeft size={13} /> Back to sign in
              </button>
            )}

            <button
              type="submit"
              disabled={loading}
              className="ms-auth-submit"
              style={{ marginTop: '6px' }}
            >
              {loading && <Loader2 size={15} className="ms-spin" aria-hidden="true" />}
              <span>
                {loading
                  ? 'Processing...'
                  : mode === 'signin'
                  ? 'Sign in'
                  : 'Submit request'}
              </span>
            </button>
          </form>

          {mode === 'signin' && (
            <div
              style={{
                marginTop: '24px',
                paddingTop: '18px',
                borderTop: '1px solid var(--border)',
                fontSize: '12.5px',
                color: 'var(--text-muted)',
                textAlign: 'center',
              }}
            >
              No account?{' '}
              <a
                href="mailto:msc.community@srmap.edu.in"
                style={{ color: 'var(--brand)', textDecoration: 'none', fontWeight: 600 }}
              >
                Contact your administrator
              </a>
            </div>
          )}
        </section>
      </div>

      {/* Quiet Legal Micro-footer */}
      <nav aria-label="Portal legal links" className="ms-auth-meta-links">
        <Link href="/terms">Terms of use</Link>
        <span aria-hidden="true">&middot;</span>
        <Link href="/privacy">Privacy</Link>
        <span aria-hidden="true">&middot;</span>
        <Link href="/">Return to home</Link>
      </nav>
    </div>
  );
}
