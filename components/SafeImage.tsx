'use client';

import React, { useState, useEffect } from 'react';

interface SafeImageProps {
  src?: string | null;
  fallbackSrc: string;
  alt: string;
  style?: React.CSSProperties;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  fallbackSrc,
  alt,
  style,
  className,
  loading = 'lazy',
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src && src.trim() ? src : fallbackSrc);

  useEffect(() => {
    setCurrentSrc(src && src.trim() ? src : fallbackSrc);
  }, [src, fallbackSrc]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      className={className}
      style={style}
      onError={() => {
        if (currentSrc !== fallbackSrc) setCurrentSrc(fallbackSrc);
      }}
    />
  );
}

interface SafeAvatarProps {
  src?: string | null;
  name: string;
  initials: string;
  color: string;
  size?: number;
}

export function SafeAvatar({ src, name, initials, color, size = 48 }: SafeAvatarProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || !src.trim() || failed) {
    return (
      <div
        aria-hidden="true"
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          backgroundColor: color,
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: Math.max(12, Math.round(size * 0.34)),
          fontWeight: 600,
          letterSpacing: '0.03em',
          flexShrink: 0,
        }}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        objectFit: 'cover',
        objectPosition: 'center',
        display: 'block',
        flexShrink: 0,
      }}
    />
  );
}

interface SafePortraitProps {
  src?: string | null;
  name: string;
  initials: string;
  color: string;
  className?: string;
}

export function SafePortrait({ src, name, initials, color, className }: SafePortraitProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || !src.trim() || failed) {
    return (
      <div
        aria-hidden="true"
        className={className}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: color,
          color: '#ffffff',
          fontSize: '26px',
          fontWeight: 600,
          letterSpacing: '0.03em',
          userSelect: 'none',
        }}
      >
        {initials}
      </div>
    );
  }

  return (
    <div className={className} style={{ background: 'var(--bg-soft)' }}>
      <img
        src={src}
        alt={name}
        loading="lazy"
        onError={() => setFailed(true)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          display: 'block',
        }}
      />
    </div>
  );
}
