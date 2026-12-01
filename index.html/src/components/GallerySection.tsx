import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/doctorData';
import { ResilientImage } from './ResilientImage';

type GalleryFilter = 'all' | 'guides' | 'practice';

const FILTER_TABS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Visuals' },
  { id: 'guides', label: 'Patient Guides & Posters' },
  { id: 'practice', label: 'Practice & Community' },
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems: GalleryItem[] =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, visibleItems.length]);

  const activeItem =
    selectedIndex !== null && visibleItems[selectedIndex]
      ? visibleItems[selectedIndex]
      : null;

  return (
    <section id="gallery" className="bg-[#FBFBF9] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0E7C73]">
              Patient Guides &amp; Practice Gallery · চিকিৎসা নির্দেশিকা ও গ্যালারি
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F2A] sm:text-4xl">
              Visual care guides and community moments.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5D67]">
              Tap or click any treatment poster or practice photograph to inspect it in full resolution.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery items"
            className="flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-xl border border-[#0B1F2A]/10 bg-[#F3F6F6] p-1 md:self-end"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(tab.id);
                    setSelectedIndex(null);
                  }}
                  className={`touch-hover-btn cursor-pointer min-h-[44px] rounded-lg px-3.5 py-2 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-[#0E7C73] whitespace-nowrap shrink-0 sm:min-h-[40px] ${
                    active
                      ? 'bg-[#FFFFFF] text-[#0B1F2A] shadow-xs'
                      : 'text-[#4B5D67] hover:text-[#0B1F2A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Responsive Grid tailored for Uncropped Posters & Landscape Community Photo */}
        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => {
            const isLandscape = item.aspect === 'landscape';

            if (isLandscape) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="touch-hover-card cursor-pointer group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#0B1F2A]/10 bg-[#FFFFFF] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C73] sm:col-span-2 lg:col-span-3 lg:grid-cols-12"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F6F6] lg:col-span-7 lg:aspect-auto lg:min-h-[340px]">
                    <ResilientImage
                      src={item.src}
                      alt={item.alt}
                      fallbackTitle={item.titleEn}
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.025]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1F2A]/85 text-[#FFFFFF] shadow-sm transition-transform duration-200 group-hover:scale-105"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5">
                    <p className="text-xs font-semibold text-[#B58D4C]">
                      Practice &amp; Community · Murshidabad
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#0B1F2A] group-hover:text-[#0E7C73]">
                      {item.titleEn}
                    </h3>
                    <p className="font-bengali mt-1 text-base font-semibold text-[#0E7C73]">
                      {item.titleBn}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4B5D67]">
                      {item.captionEn}
                    </p>
                    <p className="mt-5 text-xs font-semibold text-[#0B1F2A]">
                      Tap to view full photograph
                    </p>
                  </div>
                </button>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="touch-hover-card cursor-pointer group flex flex-col overflow-hidden rounded-2xl border border-[#0B1F2A]/10 bg-[#FFFFFF] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C73]"
              >
                <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#F3F6F6] p-2.5">
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    fallbackTitle={item.titleEn}
                    className="h-full w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-4 bottom-4 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B1F2A]/85 text-[#FFFFFF] shadow-sm transition-transform duration-200 group-hover:scale-105"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold text-[#B58D4C]">
                    {item.category === 'guides' ? 'Patient Guide' : 'Practice & Profile'}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#0B1F2A] group-hover:text-[#0E7C73]">
                    {item.titleEn}
                  </h3>
                  <p className="font-bengali mt-0.5 text-sm font-medium text-[#0E7C73]">
                    {item.titleBn}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5D67]">{item.captionEn}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Resolution Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.titleEn}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F2A]/85 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#FFFFFF] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#0B1F2A]/10 bg-[#0B1F2A] px-5 py-3.5 text-[#FFFFFF]">
              <div className="min-w-0 pr-4">
                <p className="truncate font-display text-base font-bold text-[#FFFFFF]">
                  {activeItem.titleEn}
                </p>
                <p className="font-bengali truncate text-xs text-[#B58D4C]">
                  {activeItem.titleBn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close image preview"
                className="touch-hover-btn cursor-pointer inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FFFFFF]/20 bg-[#FFFFFF]/10 text-[#FFFFFF] hover:bg-[#0E7C73]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#F3F6F6] p-4 sm:p-6">
              <ResilientImage
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[70vh] w-auto rounded-lg object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Previous image"
                    className="touch-hover-btn cursor-pointer absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#0B1F2A]/15 bg-[#FFFFFF]/95 text-[#0B1F2A] shadow-sm hover:bg-[#0B1F2A] hover:text-[#FFFFFF]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % visibleItems.length
                      )
                    }
                    aria-label="Next image"
                    className="touch-hover-btn cursor-pointer absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#0B1F2A]/15 bg-[#FFFFFF]/95 text-[#0B1F2A] shadow-sm hover:bg-[#0B1F2A] hover:text-[#FFFFFF]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#0B1F2A]/10 px-5 py-3.5 text-sm text-[#4B5D67]">
              <span>{activeItem.captionEn}</span>
              <span className="text-xs font-semibold text-[#0B1F2A] tabular-nums">
                {(selectedIndex ?? 0) + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
