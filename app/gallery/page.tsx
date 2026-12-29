'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { FALLBACK_GALLERY, type GalleryItem } from '@/lib/data/mock-fallback';
import { createClient } from '@/lib/supabase/client';
import { SafeImage } from '@/components/SafeImage';
import { Search, X, ChevronLeft, ChevronRight } from 'lucide-react';

function normalizeKey(value: string): string {
  return (value || '').trim().toLowerCase().replace(/s$/, '');
}

function getPhotoKey(photo: { id: string; image_url: string }): string {
  return `${photo.id}::${photo.image_url}`;
}

const BASE_CATEGORIES = [
  { id: 'all', label: 'All photos' },
  { id: 'hackathon', label: 'Hackathons' },
  { id: 'workshop', label: 'Workshops' },
  { id: 'festival', label: 'Festivals' },
  { id: 'community', label: 'Community' },
  { id: 'award', label: 'Awards' },
];

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>(FALLBACK_GALLERY);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPhotoKey, setSelectedPhotoKey] = useState<string | null>(null);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from('gallery_items')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) {
          // Keep database records as the primary source, but retain fallback
          // photos that are not present in Supabase (for example, ORA/SYNORA).
          const databaseItems = data as GalleryItem[];
          const seenImageUrls = new Set(
            databaseItems
              .map((photo) => photo.image_url?.trim())
              .filter((url): url is string => Boolean(url))
          );
          const fallbackItems = FALLBACK_GALLERY.filter((photo) => {
            const imageUrl = photo.image_url?.trim();
            return Boolean(imageUrl) && !seenImageUrls.has(imageUrl);
          });

          setItems([...databaseItems, ...fallbackItems]);
        }
      } catch {
        // Offline fallback
      }
    };
    fetchGallery();
  }, []);

  // Preserve standard tabs and automatically surface any custom category added via admin
  const categories = useMemo(() => {
    const list = [...BASE_CATEGORIES];
    const known = new Set(list.map((c) => c.id));
    items.forEach((item) => {
      if (!item.category) return;
      const key = normalizeKey(item.category);
      if (key && !known.has(key)) {
        known.add(key);
        list.push({ id: key, label: item.category });
      }
    });
    return list;
  }, [items]);

  const matchesCategory = (category: string, catId: string) =>
    catId === 'all' || normalizeKey(category) === catId;

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (!matchesCategory(item.category, activeCategory)) return false;
      if (!q) return true;
      return (
        (item.title || '').toLowerCase().includes(q) ||
        (item.alt_text || '').toLowerCase().includes(q) ||
        (item.category || '').toLowerCase().includes(q)
      );
    });
  }, [items, activeCategory, searchQuery]);

  const selectedIndex = filteredItems.findIndex(
    (photo) => getPhotoKey(photo) === selectedPhotoKey
  );

  const handlePrev = useCallback(() => {
    if (selectedIndex < 0 || filteredItems.length === 0) return;
    const previousIndex = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedPhotoKey(getPhotoKey(filteredItems[previousIndex]));
  }, [selectedIndex, filteredItems]);

  const handleNext = useCallback(() => {
    if (selectedIndex < 0 || filteredItems.length === 0) return;
    const nextIndex = (selectedIndex + 1) % filteredItems.length;
    setSelectedPhotoKey(getPhotoKey(filteredItems[nextIndex]));
  }, [selectedIndex, filteredItems]);

  const handleClose = useCallback(() => {
    setSelectedPhotoKey(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhotoKey === null) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhotoKey, handlePrev, handleNext, handleClose]);

  const currentPhoto = selectedIndex >= 0 ? filteredItems[selectedIndex] : null;

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--text-body)', fontFamily: 'var(--font-family)' }}>
      {/* Calm Light Page Header */}
      <header className="ms-sub-header">
        <div className="container">
          <h1 className="ms-sub-title">Event gallery</h1>
          <p className="ms-sub-lead">
            Moments and highlights from hackathons, workshops, speaker sessions, and campus events at SRM University-AP.
          </p>
        </div>
      </header>

      <div style={{ padding: '40px 0 72px', background: 'var(--bg)', minHeight: '60vh' }}>
        <div className="container">
          {/* Search & Pivot Bar */}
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
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSelectedPhotoKey(null);
                  }}
                  placeholder="Search by title or category..."
                  aria-label="Search gallery photos"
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
                {filteredItems.length} {filteredItems.length === 1 ? 'photo' : 'photos'}
              </span>
            </div>

            <div className="ms-pivot" role="tablist" aria-label="Filter photos by category">
              {categories.map((cat) => {
                const active = activeCategory === cat.id;
                const count = items.filter((item) => matchesCategory(item.category, cat.id)).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-active={active ? 'true' : 'false'}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setSelectedPhotoKey(null);
                    }}
                    className="ms-pivot-tab"
                  >
                    <span>{cat.label}</span>
                    <span className="ms-pivot-num">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Photo Grid */}
          {filteredItems.length === 0 ? (
            <div style={{ padding: '56px 24px', textAlign: 'center', background: 'var(--bg-soft)', border: '1px solid var(--border)', borderRadius: '2px' }}>
              <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 6px 0' }}>
                No photos found
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '0 0 18px 0' }}>
                Try adjusting your search or resetting filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                  setSelectedPhotoKey(null);
                }}
                className="ms-btn ms-btn-outline"
                style={{ padding: '7px 16px', fontSize: '13px' }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="ms-card-grid">
              {filteredItems.map((photo, idx) => (
                <button
                  key={`${getPhotoKey(photo)}-${idx}`}
                  type="button"
                  onClick={() => setSelectedPhotoKey(getPhotoKey(photo))}
                  aria-label={`View photo: ${photo.title}`}
                  className="ms-photo-card"
                >
                  <div className="ms-card-media" style={{ width: '100%' }}>
                    <SafeImage
                      src={photo.image_url}
                      fallbackSrc="/about_visual.jpg"
                      alt={photo.alt_text || photo.title}
                    />
                  </div>
                  <div style={{ padding: '14px 16px 16px', width: '100%', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '10px' }}>
                      <h3 style={{ fontSize: '14.5px', fontWeight: 600, color: 'var(--text-strong)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {photo.title}
                      </h3>
                      {photo.category && (
                        <span style={{ fontSize: '11.5px', fontWeight: 500, color: 'var(--brand)', flexShrink: 0 }}>
                          {photo.category}
                        </span>
                      )}
                    </div>
                    {photo.alt_text && (
                      <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.45, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {photo.alt_text}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Clean Lightbox Dialog */}
      {currentPhoto && selectedIndex >= 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentPhoto.title}
          onClick={handleClose}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(10, 14, 20, 0.86)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
        >
          {filteredItems.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous photo"
              style={{
                position: 'fixed',
                left: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(0, 0, 0, 0.65)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                color: '#ffffff',
                width: '40px',
                height: '40px',
                borderRadius: '2px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 1010,
              }}
            >
              <ChevronLeft size={20} />
            </button>
          )}

          {filteredItems.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next photo"
              style={{
                position: 'fixed',
                right: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(0, 0, 0, 0.65)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                color: '#ffffff',
                width: '40px',
                height: '40px',
                borderRadius: '2px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 1010,
              }}
            >
              <ChevronRight size={20} />
            </button>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '920px',
              width: '100%',
              background: 'var(--surface)',
              borderRadius: '2px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lift)',
              display: 'flex',
              flexDirection: 'column',
              border: '1px solid var(--border)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 16px', borderBottom: '1px solid var(--border)', background: 'var(--bg-soft)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="fluent-badge badge-info" style={{ borderRadius: '2px', fontSize: '11px' }}>
                  {currentPhoto.category}
                </span>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>
                  {selectedIndex + 1} of {filteredItems.length}
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close dialog"
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-strong)', padding: '4px', display: 'flex' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ maxHeight: '62vh', minHeight: '300px', background: '#0a0a0c', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <SafeImage
                src={currentPhoto.image_url}
                fallbackSrc="/about_visual.jpg"
                alt={currentPhoto.alt_text || currentPhoto.title}
                loading="eager"
                style={{ maxWidth: '100%', maxHeight: '62vh', objectFit: 'contain', userSelect: 'none' }}
              />
            </div>

            <div style={{ padding: '16px 20px', background: 'var(--surface)' }}>
              <h2 style={{ fontSize: '17px', fontWeight: 600, color: 'var(--text-strong)', margin: '0 0 4px 0' }}>
                {currentPhoto.title}
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--text-body)', margin: 0, lineHeight: 1.55 }}>
                {currentPhoto.alt_text}
              </p>
              <div style={{ marginTop: '12px', fontSize: '11.5px', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', borderTop: '1px solid var(--border)', paddingTop: '10px' }}>
                <span>Microsoft Student Community &middot; SRM University-AP</span>
                <span>Arrow keys to browse &middot; Esc to close</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
