import { MapPin, MessageCircle, Phone, PlayCircle } from 'lucide-react';
import { DOCTOR_INFO, buildWhatsAppLink } from '../data/doctorData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenVideosPage: () => void;
}

export function HeroSection({ onOpenVideosPage }: HeroSectionProps) {
  const defaultWhatsappHref = buildWhatsAppLink(
    'Hello Dr. Ourangozeb, I would like to book a consultation at SS Medicate, Berhampore.'
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#F4FAFA] via-[#EAF4F4] to-[#DFEFEF] pt-10 pb-14 text-[#0B1F2A] sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* First: Signature Arched Luxury Doctor Portrait Showcase */}
          <div className="flex justify-center lg:col-span-5 lg:justify-start">
            <div className="relative mx-auto w-full max-w-[400px] px-4 py-4 sm:max-w-[430px] sm:px-6 lg:mx-0">
              {/* Soft Ambient Radial Halo behind the Arch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-t-full rounded-b-[3rem] bg-[#FFFFFF]/55 blur-2xl"
              />

              {/* Signature White-Framed Arch Portrait Container */}
              <div className="touch-hover-card relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-[2.25rem] border-[9px] border-[#FFFFFF] bg-[#FFFFFF] shadow-[0_28px_64px_-24px_rgba(11,31,42,0.22)] sm:border-[11px]">
                <ResilientImage
                  src={DOCTOR_INFO.images.heroPortrait}
                  alt="Dr. Ourangozeb, MBBS MD Medicine Specialist, seated at his desk in a bright clinical chamber"
                  loading="eager"
                  className="h-full w-full object-cover object-top"
                />

                {/* Subtle bottom gradient scrim with refined Doctor Name & Degrees */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B2A35]/90 via-[#0B2A35]/45 to-transparent px-5 pt-16 pb-5 text-center">
                  <p className="font-display text-xl font-bold tracking-tight text-[#FFFFFF] sm:text-2xl">
                    {DOCTOR_INFO.nameEn}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold tracking-wide text-[#E6C585]">
                    MBBS, MD · Medicine Specialist | Physician
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Second: Doctor Details, Bio & WhatsApp Appointment CTA */}
          <div className="flex flex-col justify-center lg:col-span-7">
            {/* Clean unboxed metadata kicker */}
            <div className="mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#3E5860]">
              <span className="font-semibold text-[#0B5A5E]">MBBS, MD Medicine</span>
              <span aria-hidden="true" className="text-[#B58D4C]">·</span>
              <span>Specialist Physician</span>
              <span aria-hidden="true" className="text-[#B58D4C]">·</span>
              <span className="tabular-nums text-[#0B1F2A]">13 Years Experience</span>
            </div>

            {/* Luxury Serif Display Headline */}
            <h1 className="font-display text-[clamp(2.4rem,4.4vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-[#0B1F2A]">
              {DOCTOR_INFO.nameEn}
              <span className="font-bengali mt-2.5 block text-[clamp(1.4rem,2.3vw,2.05rem)] font-semibold tracking-normal text-[#0B5A5E]">
                {DOCTOR_INFO.nameBn}
              </span>
            </h1>

            {/* Subtle Teal & Gold Hairline */}
            <div className="mt-5 flex h-[2px] w-24 overflow-hidden rounded-full" aria-hidden="true">
              <span className="w-2/3 bg-[#0E7C73]" />
              <span className="w-1/3 bg-[#B58D4C]" />
            </div>

            {/* Bilingual Doctor Bio */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#253C45] sm:text-lg">
              {DOCTOR_INFO.bioEn}
            </p>
            <p className="font-bengali mt-3 max-w-2xl text-base leading-[1.8] text-[#435A63]">
              {DOCTOR_INFO.bioBn}
            </p>

            {/* Primary WhatsApp Appointment CTA + Direct Call + Health Videos */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href={defaultWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="touch-hover-btn inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#0B4F54] px-6 py-3 text-sm font-semibold text-[#FFFFFF] shadow-[0_14px_28px_-14px_rgba(11,79,84,0.6)] hover:bg-[#093E42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F54] whitespace-nowrap shrink-0 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#B58D4C]" aria-hidden="true" />
                <span>WhatsApp Appointment</span>
              </a>

              <a
                href={DOCTOR_INFO.phoneHref}
                className="touch-hover-btn inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#0B1F2A]/15 bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#0B1F2A] shadow-xs hover:border-[#C41E1E] hover:text-[#C41E1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E1E] whitespace-nowrap shrink-0 tabular-nums sm:w-auto"
              >
                <Phone className="h-4 w-4 text-[#C41E1E]" aria-hidden="true" />
                <span>Call {DOCTOR_INFO.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={onOpenVideosPage}
                className="touch-hover-btn cursor-pointer inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-[#0B5A5E] hover:bg-[#FFFFFF]/70 hover:text-[#0B1F2A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5A5E] whitespace-nowrap shrink-0 sm:w-auto"
              >
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                <span>Health Videos</span>
              </button>
            </div>

            {/* Clean inline chamber address */}
            <div className="mt-7 flex items-start gap-2.5 text-sm text-[#3E5860]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5A5E]" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-[#0B1F2A]">{DOCTOR_INFO.chamberName}</strong>
                {' — '}
                {DOCTOR_INFO.addressFull}
              </span>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Deep Obsidian-Emerald Credentials Bar */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[#FFFFFF]/10 overflow-hidden rounded-2xl bg-[#0B1F2A] text-[#FBFBF9] shadow-[0_20px_50px_-24px_rgba(11,31,42,0.35)] sm:mt-14 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          <div className="px-6 py-5 transition-colors hover:bg-[#112B39]">
            <p className="text-xs font-medium text-[#B58D4C]">Clinical Experience</p>
            <p className="mt-1 font-display text-2xl font-bold tracking-tight text-[#FFFFFF] tabular-nums">
              13 Years
            </p>
            <p className="font-bengali mt-0.5 text-xs text-[#FFFFFF]/75">১৩ বছরের চিকিৎসা অভিজ্ঞতা</p>
          </div>

          <div className="border-t border-[#FFFFFF]/10 px-6 py-5 transition-colors hover:bg-[#112B39] sm:border-t-0 sm:border-l lg:border-l-0">
            <p className="text-xs font-medium text-[#B58D4C]">Qualifications</p>
            <p className="mt-1 font-display text-2xl font-bold tracking-tight text-[#FFFFFF]">
              MBBS, MD
            </p>
            <p className="mt-0.5 text-xs text-[#FFFFFF]/75">Medicine Specialist &amp; Physician</p>
          </div>

          <div className="border-t border-[#FFFFFF]/10 px-6 py-5 transition-colors hover:bg-[#112B39] lg:border-t-0">
            <p className="text-xs font-medium text-[#B58D4C]">Primary Chamber</p>
            <p className="mt-1 font-display text-2xl font-bold tracking-tight text-[#FFFFFF]">
              {DOCTOR_INFO.chamberName}
            </p>
            <p className="mt-0.5 text-xs text-[#FFFFFF]/75">Ranibagan, Berhampore 742101</p>
          </div>

          <div className="border-t border-[#FFFFFF]/10 px-6 py-5 transition-colors hover:bg-[#112B39] sm:border-l lg:border-t-0 lg:border-l-0">
            <p className="text-xs font-medium text-[#B58D4C]">Call &amp; WhatsApp</p>
            <a
              href={DOCTOR_INFO.phoneHref}
              className="mt-1 inline-block border-b border-[#B58D4C] pb-0.5 font-display text-2xl font-bold tracking-tight text-[#FFFFFF] transition-colors hover:text-[#B58D4C] tabular-nums"
            >
              {DOCTOR_INFO.phoneDisplay}
            </a>
            <p className="mt-0.5 text-xs text-[#FFFFFF]/75">Direct Appointment Desk</p>
          </div>
        </div>
      </div>
    </section>
  );
}
