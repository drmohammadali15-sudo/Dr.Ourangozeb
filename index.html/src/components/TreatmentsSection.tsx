import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  TREATMENTS,
  buildWhatsAppLink,
  type LanguageMode,
  type TreatmentGroup,
} from '../data/doctorData';
import { ResilientImage } from './ResilientImage';

const LANGUAGE_OPTIONS: { id: LanguageMode; label: string }[] = [
  { id: 'both', label: 'বাংলা + English' },
  { id: 'bn', label: 'বাংলা' },
  { id: 'en', label: 'English' },
];

const GROUP_OPTIONS: { id: TreatmentGroup; label: string }[] = [
  { id: 'all', label: 'All Specialties' },
  { id: 'acute', label: 'Fever & Infections' },
  { id: 'chronic', label: 'Chronic Care' },
  { id: 'organ', label: 'Gastric & Respiratory' },
  { id: 'general', label: 'Pain & General' },
];

export function TreatmentsSection() {
  const [language, setLanguage] = useState<LanguageMode>('both');
  const [group, setGroup] = useState<TreatmentGroup>('all');
  const [touchedId, setTouchedId] = useState<string | null>(null);

  const visibleTreatments =
    group === 'all' ? TREATMENTS : TREATMENTS.filter((item) => item.group === group);

  return (
    <section id="treatments" className="bg-[#FBFBF9] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header with Interactive Language & Category Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0E7C73]">
              Clinical Specialties · চিকিৎসাসমূহ
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F2A] sm:text-4xl">
              Comprehensive internal medicine for acute and chronic care.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5D67]">
              Evidence-based diagnosis, personalized medication plans, and ongoing follow-up across six core areas of adult medicine.
            </p>
          </div>

          {/* Language Segmented Control */}
          <div
            role="group"
            aria-label="Select treatment description language"
            className="grid w-full grid-cols-3 rounded-xl border border-[#0B1F2A]/10 bg-[#F3F6F6] p-1 sm:inline-flex sm:w-auto lg:self-end"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const active = language === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setLanguage(option.id)}
                  aria-pressed={active}
                  className={`touch-hover-btn cursor-pointer min-h-[44px] rounded-lg px-3 py-2 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-[#0E7C73] whitespace-nowrap shrink-0 sm:min-h-[40px] sm:px-3.5 ${
                    active
                      ? 'bg-[#FFFFFF] text-[#0B1F2A] shadow-xs'
                      : 'text-[#4B5D67] hover:text-[#0B1F2A]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Bar — swipeable single-row on mobile */}
        <div
          role="tablist"
          aria-label="Filter medical specialties"
          className="-mx-4 mt-7 flex flex-nowrap items-center gap-2 overflow-x-auto border-b border-[#0B1F2A]/10 px-4 pb-4 sm:mx-0 sm:mt-8 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {GROUP_OPTIONS.map((tab) => {
            const active = group === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setGroup(tab.id)}
                className={`touch-hover-btn cursor-pointer min-h-[44px] rounded-xl px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-[#0E7C73] whitespace-nowrap shrink-0 sm:min-h-[40px] ${
                  active
                    ? 'bg-[#0B1F2A] text-[#FFFFFF]'
                    : 'bg-[#F3F6F6] text-[#4B5D67] hover:bg-[#E7EFEF] hover:text-[#0B1F2A]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Editorial 3-Column Treatments Grid with Clean Generated Medical Images */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleTreatments.map((item) => {
            const waHref = buildWhatsAppLink(
              `Hello Dr. Ourangozeb, I would like to consult regarding ${item.titleEn} (${item.titleBn}) at SS Medicate.`
            );
            const isTouched = touchedId === item.id;

            return (
              <article
                key={item.id}
                data-touched={isTouched ? 'true' : 'false'}
                onTouchStart={() => setTouchedId(item.id)}
                onClick={() => setTouchedId((prev) => (prev === item.id ? null : item.id))}
                className="touch-hover-card group relative flex flex-col overflow-hidden rounded-2xl border border-[#0B1F2A]/10 bg-[#FFFFFF]"
              >
                {/* Clean Generated 4:3 Disease / Specialty Visual */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F6F6]">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.titleEn}
                    className={`h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.04] ${
                      isTouched ? 'scale-[1.03]' : ''
                    }`}
                  />
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#0B1F2A]">
                      <span className="mr-1.5 font-sans text-sm font-semibold tabular-nums text-[#B58D4C]">
                        {item.index}
                      </span>
                      {language === 'bn' ? (
                        <span className="font-bengali">{item.titleBn}</span>
                      ) : (
                        <span>{item.titleEn}</span>
                      )}
                    </h3>

                    {language === 'both' && (
                      <p className="font-bengali mt-1 text-base font-semibold text-[#0E7C73]">
                        {item.titleBn}
                      </p>
                    )}

                    {/* Unboxed conditions metadata with clean separators */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs font-medium text-[#60727C]">
                      {item.conditions.map((cond, idx) => (
                        <span key={cond} className="inline-flex items-center gap-1.5">
                          <span>{cond}</span>
                          {idx < item.conditions.length - 1 && (
                            <span aria-hidden="true" className="text-[#B58D4C]/60">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    {/* Descriptions */}
                    <div className="mt-4 space-y-3">
                      {(language === 'both' || language === 'bn') && (
                        <p className="font-bengali text-[14.5px] leading-[1.8] text-[#2D3E48]">
                          {item.descriptionBn}
                        </p>
                      )}
                      {(language === 'both' || language === 'en') && (
                        <p className="text-sm leading-relaxed text-[#4B5D67]">
                          {item.descriptionEn}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Direct Consultation Link */}
                  <div className="mt-6 border-t border-[#0B1F2A]/8 pt-4">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="touch-hover-btn inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-[#0B1F2A] transition-colors hover:text-[#0E7C73] focus-visible:outline-2 focus-visible:outline-[#0E7C73]"
                    >
                      <span>Consult on WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4 text-[#0E7C73]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
