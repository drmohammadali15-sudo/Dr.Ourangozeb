import { useState } from 'react';
import { ChevronDown, MessageCircle, Phone } from 'lucide-react';
import {
  DOCTOR_INFO,
  FAQ_ITEMS,
  buildWhatsAppLink,
  type FaqCategory,
} from '../data/doctorData';

const FAQ_FILTERS: { id: FaqCategory; label: string }[] = [
  { id: 'all', label: 'All Questions' },
  { id: 'appointments', label: 'Appointments' },
  { id: 'fees', label: 'Fees & Tests' },
  { id: 'hours', label: 'Office Hours' },
];

export function FaqSection() {
  const [category, setCategory] = useState<FaqCategory>('all');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const visibleFaqs =
    category === 'all'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === category);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const whatsappHref = buildWhatsAppLink(
    'Hello Dr. Ourangozeb, I have a question regarding appointment booking, consultation fees, or chamber timings at SS Medicate.'
  );

  return (
    <section
      id="faq"
      className="border-t border-[#0B1F2A]/8 bg-[#FBFBF9] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Sticky Editorial Intro & Direct Assistance */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="text-sm font-semibold text-[#0E7C73]">
              Patient Information · সাধারণ প্রশ্নোত্তর
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F2A] sm:text-4xl">
              Frequently asked questions.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5D67]">
              Clear answers about booking an appointment, consultation fees, and chamber hours at {DOCTOR_INFO.chamberName}, Berhampore.
            </p>
            <p className="font-bengali mt-2.5 text-sm leading-[1.8] text-[#4B5D67]">
              অ্যাপয়েন্টমেন্ট বুকিং, কনসালটেশন ফি এবং চেম্বারের সময়সূচি সম্পর্কে রোগীদের সাধারণ প্রশ্ন ও উত্তর।
            </p>

            <div className="mt-7 rounded-2xl border border-[#0B1F2A]/10 bg-[#F3F6F6] p-5">
              <p className="text-sm font-bold text-[#0B1F2A]">
                Need immediate confirmation?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4B5D67]">
                Reach the SS Medicate desk directly for same-day slot availability or fee details.
              </p>
              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="touch-hover-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0B1F2A] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#0E7C73]"
                >
                  <MessageCircle className="h-4 w-4 text-[#B58D4C]" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
                <a
                  href={DOCTOR_INFO.phoneHref}
                  className="touch-hover-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#0B1F2A]/15 bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold text-[#0B1F2A] hover:border-[#C41E1E] hover:text-[#C41E1E] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#C41E1E]" aria-hidden="true" />
                  <span>Call {DOCTOR_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Interactive Category Filter & Accordion */}
          <div className="lg:col-span-8">
            <div
              role="tablist"
              aria-label="Filter frequently asked questions"
              className="-mx-4 mb-6 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
            >
              {FAQ_FILTERS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setCategory(tab.id);
                      const nextList =
                        tab.id === 'all'
                          ? FAQ_ITEMS
                          : FAQ_ITEMS.filter((item) => item.category === tab.id);
                      setOpenId(nextList[0]?.id ?? null);
                    }}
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

            <div className="divide-y divide-[#0B1F2A]/10 overflow-hidden rounded-2xl border border-[#0B1F2A]/10 bg-[#FFFFFF]">
              {visibleFaqs.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-trigger-${item.id}`;

                return (
                  <div key={item.id} className="transition-colors">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(item.id)}
                        className={`cursor-pointer flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0E7C73] sm:px-7 sm:py-6 ${
                          isOpen ? 'bg-[#F3F6F6]/65' : 'hover:bg-[#F3F6F6]/45'
                        }`}
                      >
                        <div className="min-w-0 pr-2">
                          <div className="mb-1 flex flex-wrap items-center gap-x-2 text-xs font-medium text-[#60727C]">
                            <span className="font-semibold tabular-nums text-[#B58D4C]">
                              {item.index}
                            </span>
                            <span aria-hidden="true" className="text-[#0B1F2A]/20">
                              ·
                            </span>
                            <span>{item.categoryLabel}</span>
                          </div>
                          <span className="block font-display text-lg font-bold leading-snug text-[#0B1F2A] sm:text-xl">
                            {item.questionEn}
                          </span>
                          <span className="font-bengali mt-1 block text-sm font-medium text-[#0E7C73]">
                            {item.questionBn}
                          </span>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ${
                            isOpen
                              ? 'border-[#0E7C73] bg-[#0E7C73] text-[#FFFFFF] rotate-180'
                              : 'border-[#0B1F2A]/12 bg-[#FBFBF9] text-[#0B1F2A]'
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="border-t border-[#0B1F2A]/6 bg-[#FFFFFF] px-5 pt-4 pb-6 sm:px-7 sm:pb-7"
                      >
                        <p className="text-sm leading-relaxed text-[#2D3E48] sm:text-base">
                          {item.answerEn}
                        </p>
                        <p className="font-bengali mt-3 border-t border-[#0B1F2A]/8 pt-3 text-sm leading-[1.8] text-[#4B5D67] sm:text-[15px]">
                          {item.answerBn}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
