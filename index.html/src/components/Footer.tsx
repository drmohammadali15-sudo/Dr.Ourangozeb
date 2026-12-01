import { DOCTOR_INFO, buildWhatsAppLink } from '../data/doctorData';
import type { ActivePage } from './Navbar';

interface FooterProps {
  onNavigatePage: (page: ActivePage, sectionId?: string) => void;
}

export function Footer({ onNavigatePage }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#FFFFFF]/10 bg-[#0B1F2A] py-14 text-[#FBFBF9]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold tracking-tight text-[#FFFFFF]">
              {DOCTOR_INFO.nameEn}
              <span className="font-bengali ml-2 text-base font-medium text-[#B58D4C]">
                ({DOCTOR_INFO.nameBn})
              </span>
            </p>
            <p className="mt-2 text-sm text-[#FFFFFF]/80">
              {DOCTOR_INFO.degrees} · {DOCTOR_INFO.experienceLabelEn}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#FFFFFF]/65">
              {DOCTOR_INFO.chamberSubtitle}, {DOCTOR_INFO.addressFull}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-[#B58D4C]">Pages &amp; Sections</p>
            <ul className="mt-3 space-y-2.5 text-sm text-[#FFFFFF]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('home', 'about')}
                  className="cursor-pointer transition-colors hover:text-[#FFFFFF]"
                >
                  About Physician
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('home', 'treatments')}
                  className="cursor-pointer transition-colors hover:text-[#FFFFFF]"
                >
                  Treatments
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('videos')}
                  className="cursor-pointer font-semibold text-[#FFFFFF] underline decoration-[#B58D4C] underline-offset-4 transition-colors hover:text-[#B58D4C]"
                >
                  Health Videos (Page 2)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('home', 'gallery')}
                  className="cursor-pointer transition-colors hover:text-[#FFFFFF]"
                >
                  Patient Guides &amp; Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('home', 'chamber')}
                  className="cursor-pointer transition-colors hover:text-[#FFFFFF]"
                >
                  Chamber &amp; Booking
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('home', 'faq')}
                  className="cursor-pointer transition-colors hover:text-[#FFFFFF]"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-[#B58D4C]">Direct Contact</p>
            <ul className="mt-3 space-y-2.5 text-sm text-[#FFFFFF]/80">
              <li>
                <a
                  href={DOCTOR_INFO.phoneHref}
                  className="inline-block border-b border-[#B58D4C] pb-0.5 font-semibold text-[#FFFFFF] transition-colors hover:text-[#B58D4C] tabular-nums"
                >
                  Call: {DOCTOR_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppLink(
                    'Hello Dr. Ourangozeb, I would like to book an appointment at SS Medicate.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#FFFFFF] tabular-nums"
                >
                  WhatsApp: {DOCTOR_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={DOCTOR_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Get Directions to SS Medicate
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#FFFFFF]/10 pt-6 text-xs text-[#FFFFFF]/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {DOCTOR_INFO.nameEn}. All rights reserved.
          </p>
          <p>
            Medical information on this site is for general awareness and does not replace an in-person clinical consultation.
          </p>
        </div>
      </div>
    </footer>
  );
}
