import { ArrowLeft, ArrowRight, MessageCircle, Phone, PlaySquare } from 'lucide-react';
import { DOCTOR_INFO, HEALTH_VIDEOS, buildWhatsAppLink } from '../data/doctorData';

interface HomeVideosSectionProps {
  onOpenVideosPage: () => void;
}

export function HomeVideosSection({ onOpenVideosPage }: HomeVideosSectionProps) {
  return (
    <section
      id="videos-showcase"
      className="border-y border-[#FFFFFF]/10 bg-[#0B1F2A] py-16 text-[#FBFBF9] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Editorial Introduction */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="text-sm font-semibold text-[#B58D4C]">
              Health Guidance Videos · স্বাস্থ্য সচেতনতা ভিডিও
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FFFFFF] sm:text-4xl">
              Direct medical advice from Dr. Ourangozeb.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#FFFFFF]/80">
              Short clinical talks created to help patients and families recognize symptoms early, manage chronic conditions, and choose safe treatment.
            </p>
            <p className="font-bengali mt-3 text-base leading-[1.8] text-[#FFFFFF]/85">
              রোগ প্রতিরোধ ও সঠিক চিকিৎসা সম্পর্কে সচেতন হতে ডা. ঔরঙ্গজেবের সংক্ষিপ্ত স্বাস্থ্য পরামর্শমূলক ভিডিওগুলো সরাসরি এখানে দেখুন।
            </p>

            <div className="mt-8 border-t border-[#FFFFFF]/12 pt-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#FFFFFF]">
                <PlaySquare className="h-4 w-4 text-[#B58D4C]" aria-hidden="true" />
                <span>2 Featured Medical Shorts</span>
              </div>
              <button
                type="button"
                onClick={onOpenVideosPage}
                className="touch-hover-btn cursor-pointer mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#FFFFFF]/20 bg-[#FFFFFF]/8 px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:border-[#0E7C73] hover:bg-[#0E7C73]"
              >
                <span>Open Dedicated Video Page</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right: Both YouTube Shorts Visibly Embedded Side-by-Side */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8">
            {HEALTH_VIDEOS.map((video, idx) => (
              <article
                key={video.id}
                className="touch-hover-card mx-auto flex w-full max-w-[380px] flex-col overflow-hidden rounded-2xl border border-[#FFFFFF]/12 bg-[#FFFFFF] text-[#0B1F2A] shadow-xl sm:max-w-none"
              >
                <div className="relative aspect-[9/16] w-full bg-[#06131A]">
                  <iframe
                    src={video.embedUrl}
                    title={video.titleEn}
                    className="h-full w-full border-0"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-xs font-semibold text-[#B58D4C] tabular-nums">
                    Video 0{idx + 1} · Patient Education
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#0B1F2A]">
                    {video.titleEn}
                  </h3>
                  <p className="font-bengali mt-1 text-sm font-semibold text-[#0E7C73]">
                    {video.titleBn}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5D67]">
                    {video.summaryEn}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface VideosPageProps {
  onBackHome: (sectionId?: string) => void;
}

export function VideosPage({ onBackHome }: VideosPageProps) {
  const whatsappHref = buildWhatsAppLink(
    'Hello Dr. Ourangozeb, I watched your health awareness videos and would like to book a consultation at SS Medicate.'
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FBFBF9] pb-16 sm:pb-24">
      {/* Page 2 Header Band in Deep Obsidian-Slate */}
      <section className="border-b border-[#FFFFFF]/10 bg-[#0B1F2A] py-10 text-[#FBFBF9] sm:py-14">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onBackHome('top')}
            className="touch-hover-btn cursor-pointer inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#FFFFFF]/20 bg-[#FFFFFF]/8 px-4 py-2 text-sm font-semibold text-[#FFFFFF] hover:border-[#0E7C73] hover:bg-[#0E7C73] focus-visible:outline-2 focus-visible:outline-[#B58D4C]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div className="mt-6 max-w-3xl">
            <p className="text-sm font-semibold text-[#B58D4C]">
              Page 2 · Patient Education · স্বাস্থ্য সচেতনতা ভিডিও
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FFFFFF] sm:text-4xl lg:text-5xl">
              Dr. Ourangozeb’s Health Guidance Videos
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#FFFFFF]/80 sm:text-lg">
              Short medical talks recorded directly for patients and families in Berhampore and Murshidabad.
            </p>
            <p className="font-bengali mt-2 text-base leading-[1.75] text-[#FFFFFF]/85">
              রোগ প্রতিরোধ ও সঠিক চিকিৎসা সম্পর্কে সচেতন হতে ডা. ঔরঙ্গজেবের স্বাস্থ্য পরামর্শমূলক ভিডিওগুলো সরাসরি এখানে দেখুন।
            </p>
          </div>
        </div>
      </section>

      {/* Embedded YouTube Shorts Section on Clean Alabaster Canvas */}
      <section className="pt-10 sm:pt-14">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#0B1F2A]/10 pb-4 text-[#0B1F2A]">
            <div className="flex items-center gap-2.5 text-sm font-semibold">
              <PlaySquare className="h-5 w-5 text-[#0E7C73]" aria-hidden="true" />
              <span>2 Featured Health Guidance Shorts</span>
            </div>
            <span className="text-xs font-medium text-[#4B5D67]">
              {DOCTOR_INFO.nameEn} · {DOCTOR_INFO.degrees}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {HEALTH_VIDEOS.map((video, idx) => (
              <article
                key={video.id}
                className="touch-hover-card mx-auto flex w-full max-w-[400px] flex-col overflow-hidden rounded-2xl border border-[#0B1F2A]/10 bg-[#FFFFFF] shadow-[0_18px_40px_-24px_rgba(11,31,42,0.16)] md:max-w-none"
              >
                <div className="relative aspect-[9/16] w-full bg-[#0B1F2A]">
                  <iframe
                    src={video.embedUrl}
                    title={video.titleEn}
                    className="h-full w-full border-0"
                    loading="eager"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold text-[#B58D4C] tabular-nums">
                      Video 0{idx + 1} · Patient Education
                    </p>
                    <h2 className="mt-1.5 font-display text-xl font-bold text-[#0B1F2A]">
                      {video.titleEn}
                    </h2>
                    <p className="font-bengali mt-1 text-base font-semibold text-[#0E7C73]">
                      {video.titleBn}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5D67]">
                      {video.summaryEn}
                    </p>
                    <p className="font-bengali mt-2 text-sm leading-[1.75] text-[#2D3E48]">
                      {video.summaryBn}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Direct Consultation CTA Card at Bottom of Page 2 */}
          <div className="mt-12 rounded-2xl bg-[#0B1F2A] p-6 text-[#FBFBF9] shadow-lg sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#FFFFFF]">
                  Have a health question after watching?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#FFFFFF]/80 sm:text-base">
                  Consult {DOCTOR_INFO.nameEn} in person at {DOCTOR_INFO.chamberName}, {DOCTOR_INFO.addressShort}, or schedule your appointment directly.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="touch-hover-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0E7C73] px-5 py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#14968B] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Appointment</span>
                </a>
                <a
                  href={DOCTOR_INFO.phoneHref}
                  className="touch-hover-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#FFFFFF]/25 bg-[#FFFFFF]/10 px-5 py-3 text-sm font-semibold text-[#FFFFFF] hover:border-[#C41E1E] hover:bg-[#C41E1E] whitespace-nowrap tabular-nums"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {DOCTOR_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onBackHome('chamber')}
                  className="touch-hover-btn cursor-pointer inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#0B1F2A] hover:bg-[#F3F6F6] whitespace-nowrap"
                >
                  Book Form
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
