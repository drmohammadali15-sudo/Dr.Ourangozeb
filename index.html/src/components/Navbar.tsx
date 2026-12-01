import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { DOCTOR_INFO, buildWhatsAppLink } from '../data/doctorData';

export type ActivePage = 'home' | 'videos';

interface NavbarProps {
  activePage: ActivePage;
  onNavigatePage: (page: ActivePage, sectionId?: string) => void;
}

const NAV_ITEMS: {
  id: string;
  label: string;
  labelBn: string;
  page: ActivePage;
  sectionId?: string;
}[] = [
  { id: 'about', label: 'About', labelBn: 'চিকিৎসক পরিচিতি', page: 'home', sectionId: 'about' },
  {
    id: 'treatments',
    label: 'Treatments',
    labelBn: 'চিকিৎসাসমূহ',
    page: 'home',
    sectionId: 'treatments',
  },
  { id: 'videos', label: 'Videos', labelBn: 'স্বাস্থ্য ভিডিও', page: 'videos' },
  {
    id: 'gallery',
    label: 'Gallery',
    labelBn: 'গ্যালারি ও গাইড',
    page: 'home',
    sectionId: 'gallery',
  },
  {
    id: 'chamber',
    label: 'Chamber',
    labelBn: 'চেম্বার ও বুকিং',
    page: 'home',
    sectionId: 'chamber',
  },
];

export function Navbar({ activePage, onNavigatePage }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const whatsappHref = buildWhatsAppLink(
    'Hello Dr. Ourangozeb, I would like to book an appointment at SS Medicate, Berhampore.'
  );

  const handleNavClick = (page: ActivePage, sectionId?: string) => {
    setMenuOpen(false);
    onNavigatePage(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#0B1F2A]/10 bg-[#FBFBF9]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Refined serif Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home', 'top')}
          className="cursor-pointer font-display text-xl font-bold tracking-tight text-[#0B1F2A] transition-colors duration-150 hover:text-[#0E7C73] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E7C73] whitespace-nowrap shrink-0"
        >
          {DOCTOR_INFO.nameEn}
        </button>

        {/* Zone 2: Clean single-line desktop navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isVideosActive = item.page === 'videos' && activePage === 'videos';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.page, item.sectionId)}
                className={`cursor-pointer text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E7C73] whitespace-nowrap shrink-0 ${
                  isVideosActive
                    ? 'text-[#0B1F2A] underline decoration-[#0E7C73] decoration-2 underline-offset-8'
                    : 'text-[#4B5D67] hover:text-[#0B1F2A] hover:underline hover:decoration-[#B58D4C] hover:underline-offset-8'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Right-Side Luxury Dropdown Menu Button */}
        <div ref={dropdownRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            aria-controls="right-dropdown-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`touch-hover-btn cursor-pointer inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C73] whitespace-nowrap shrink-0 ${
              menuOpen
                ? 'border-[#0B1F2A] bg-[#0B1F2A] text-[#FBFBF9]'
                : 'border-[#0B1F2A]/15 bg-[#0B1F2A] text-[#FBFBF9] hover:bg-[#0E7C73] hover:border-[#0E7C73]'
            }`}
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Menu</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                menuOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {/* Right-Anchored Dropdown Menu Panel */}
          {menuOpen && (
            <div
              id="right-dropdown-menu"
              role="menu"
              aria-label="Quick navigation and appointment menu"
              className="absolute right-0 mt-2.5 w-[min(calc(100vw-2rem),20rem)] origin-top-right overflow-hidden rounded-2xl border border-[#0B1F2A]/12 bg-[#FFFFFF] text-[#0B1F2A] shadow-2xl"
            >
              {/* Subtle luxury gold & teal accent hairline */}
              <div className="flex h-[3px] w-full" aria-hidden="true">
                <span className="w-2/3 bg-[#0E7C73]" />
                <span className="w-1/3 bg-[#B58D4C]" />
              </div>

              <div className="p-2">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavClick('home', 'top')}
                  className={`touch-hover-btn cursor-pointer flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold ${
                    activePage === 'home'
                      ? 'bg-[#F3F6F6] text-[#0B1F2A]'
                      : 'text-[#0B1F2A] hover:bg-[#F3F6F6]'
                  }`}
                >
                  <span>Home Page</span>
                  <span className="font-bengali text-xs font-medium text-[#0E7C73]">
                    হোম পেজ
                  </span>
                </button>

                {NAV_ITEMS.map((item) => {
                  const isActive = item.page === 'videos' && activePage === 'videos';
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick(item.page, item.sectionId)}
                      className={`touch-hover-btn cursor-pointer flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold ${
                        isActive
                          ? 'bg-[#0E7C73]/10 text-[#0E7C73]'
                          : 'text-[#0B1F2A] hover:bg-[#F3F6F6]'
                      }`}
                    >
                      <span>{item.page === 'videos' ? 'Videos (Page 2)' : item.label}</span>
                      <span className="font-bengali text-xs font-medium text-[#0E7C73]">
                        {item.labelBn}
                      </span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavClick('home', 'faq')}
                  className="touch-hover-btn cursor-pointer flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-[#0B1F2A] hover:bg-[#F3F6F6]"
                >
                  <span>FAQ</span>
                  <span className="font-bengali text-xs font-medium text-[#0E7C73]">
                    সাধারণ প্রশ্নোত্তর
                  </span>
                </button>
              </div>

              <div className="space-y-2 border-t border-[#0B1F2A]/8 bg-[#F3F6F6] p-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="touch-hover-btn flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0E7C73] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#0B665F]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Appointment</span>
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={DOCTOR_INFO.phoneHref}
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                    className="touch-hover-btn flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#0B1F2A] px-3 py-2 text-xs font-semibold text-[#FFFFFF] hover:bg-[#163445] tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#B58D4C]" aria-hidden="true" />
                    <span>{DOCTOR_INFO.phoneDisplay}</span>
                  </a>

                  <a
                    href={DOCTOR_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                    className="touch-hover-btn flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#0B1F2A]/15 bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#0B1F2A] hover:border-[#0E7C73] hover:text-[#0E7C73]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#0E7C73]" aria-hidden="true" />
                    <span>Directions</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
