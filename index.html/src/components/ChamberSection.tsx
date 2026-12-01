import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { DOCTOR_INFO, TREATMENTS, buildWhatsAppLink } from '../data/doctorData';
import { ResilientImage } from './ResilientImage';

interface AppointmentFormState {
  patientName: string;
  phone: string;
  concern: string;
  preferredSlot: string;
  notes: string;
}

const INITIAL_FORM: AppointmentFormState = {
  patientName: '',
  phone: '',
  concern: `${TREATMENTS[0].titleEn} (${TREATMENTS[0].titleBn})`,
  preferredSlot: 'Morning Session',
  notes: '',
};

export function ChamberSection() {
  const [form, setForm] = useState<AppointmentFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<{ patientName?: string; phone?: string }>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { patientName?: string; phone?: string } = {};

    const trimmedName = form.patientName.trim();
    const digitsOnly = form.phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.patientName = 'Please enter the patient’s full name.';
    }
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const summary = [
      `Appointment Request — ${DOCTOR_INFO.nameEn} (${DOCTOR_INFO.chamberName})`,
      `Patient Name: ${trimmedName}`,
      `Mobile: ${form.phone.trim()}`,
      `Health Concern: ${form.concern}`,
      `Preferred Slot: ${form.preferredSlot}`,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedMessage(summary);
  };

  return (
    <section
      id="chamber"
      className="border-t border-[#0B1F2A]/8 bg-[#F3F6F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0E7C73]">
            Chamber &amp; Appointments · চেম্বার ও যোগাযোগ
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F2A] sm:text-4xl">
            Visit {DOCTOR_INFO.chamberName}, Berhampore.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4B5D67]">
            Consult Dr. Ourangozeb in person at SS Medicate Diagnostic Centre &amp; OPD, or schedule your slot directly via phone or WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: SS Medicate Facade + Chamber Info */}
          <div className="touch-hover-card flex flex-col overflow-hidden rounded-2xl border border-[#0B1F2A]/10 bg-[#FFFFFF] lg:col-span-6">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#F3F6F6]">
              <ResilientImage
                src={DOCTOR_INFO.images.chamberFacade}
                alt="SS Medicate Diagnostic Centre and OPD storefront on Pikhana Road, Ranibagan, Berhampore"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#0B1F2A]">
                  {DOCTOR_INFO.chamberSubtitle}
                </h3>
                <p className="mt-2.5 flex items-start gap-2.5 text-base leading-relaxed text-[#2D3E48]">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#0E7C73]" aria-hidden="true" />
                  <span>{DOCTOR_INFO.addressFull}</span>
                </p>

                {/* Direct Contact Row */}
                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#0B1F2A]/10 pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium text-[#60727C]">Call &amp; WhatsApp Desk</p>
                    <a
                      href={DOCTOR_INFO.phoneHref}
                      className="mt-1 inline-flex items-center gap-2 font-display text-xl font-bold text-[#0B1F2A] transition-colors hover:text-[#C41E1E] tabular-nums"
                    >
                      <Phone className="h-4 w-4 text-[#C41E1E]" aria-hidden="true" />
                      <span>{DOCTOR_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#60727C]">Pin Code &amp; District</p>
                    <p className="mt-1 font-display text-xl font-bold text-[#0B1F2A] tabular-nums">
                      742101
                    </p>
                    <p className="text-xs text-[#4B5D67]">Berhampore, Murshidabad</p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={DOCTOR_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="touch-hover-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B1F2A] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#0E7C73] whitespace-nowrap shrink-0 sm:w-auto"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="h-4 w-4 text-[#B58D4C]" aria-hidden="true" />
                </a>

                <a
                  href={DOCTOR_INFO.phoneHref}
                  className="touch-hover-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#0B1F2A]/18 bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#0B1F2A] hover:border-[#C41E1E] hover:text-[#C41E1E] whitespace-nowrap shrink-0 sm:w-auto"
                >
                  <Phone className="h-4 w-4 text-[#C41E1E]" aria-hidden="true" />
                  <span>Call {DOCTOR_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Validated Appointment Request Form */}
          <div className="rounded-2xl border border-[#0B1F2A]/10 bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-6">
            <h3 className="font-display text-2xl font-bold text-[#0B1F2A]">
              Book an Appointment
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4B5D67]">
              Fill in patient details below to prepare your appointment request and send it directly to Dr. Ourangozeb’s WhatsApp desk ({DOCTOR_INFO.phoneDisplay}).
            </p>

            {submittedMessage ? (
              <div className="mt-6 rounded-xl border border-[#0E7C73]/30 bg-[#F3F6F6] p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7C73]"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display text-base font-bold text-[#0B1F2A]">
                      Appointment Details Ready
                    </h4>
                    <p className="mt-1 text-sm text-[#4B5D67]">
                      Confirm your slot immediately by sending this pre-filled message on WhatsApp or calling the chamber desk.
                    </p>
                  </div>
                </div>

                <pre className="mt-4 whitespace-pre-wrap rounded-lg border border-[#0B1F2A]/10 bg-[#FFFFFF] p-4 font-sans text-sm leading-relaxed text-[#0B1F2A]">
                  {submittedMessage}
                </pre>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={buildWhatsAppLink(submittedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="touch-hover-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0E7C73] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#0B665F] whitespace-nowrap shrink-0 sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedMessage(null);
                      setForm(INITIAL_FORM);
                    }}
                    className="touch-hover-btn cursor-pointer inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-[#0B1F2A]/18 bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#0B1F2A] hover:bg-[#F3F6F6] whitespace-nowrap shrink-0 sm:w-auto"
                  >
                    Book Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-sm font-semibold text-[#0B1F2A]"
                    >
                      Patient Name
                    </label>
                    <input
                      id="patient-name"
                      name="patientName"
                      type="text"
                      required
                      value={form.patientName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, patientName: e.target.value }));
                        if (errors.patientName) {
                          setErrors((prev) => ({ ...prev, patientName: undefined }));
                        }
                      }}
                      placeholder="e.g., Rahim Mondal"
                      className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-[#0B1F2A]/18 bg-[#FBFBF9] px-3.5 py-2.5 text-base text-[#0B1F2A] placeholder:text-[#8A9AA3] focus:border-[#0E7C73] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#0E7C73]/15 sm:text-sm"
                    />
                    {errors.patientName && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#C41E1E]">
                        {errors.patientName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-sm font-semibold text-[#0B1F2A]"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="patient-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      placeholder="10-digit mobile number"
                      className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-[#0B1F2A]/18 bg-[#FBFBF9] px-3.5 py-2.5 text-base text-[#0B1F2A] placeholder:text-[#8A9AA3] focus:border-[#0E7C73] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#0E7C73]/15 tabular-nums sm:text-sm"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#C41E1E]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="health-concern"
                      className="block text-sm font-semibold text-[#0B1F2A]"
                    >
                      Primary Health Concern
                    </label>
                    <select
                      id="health-concern"
                      name="concern"
                      value={form.concern}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, concern: e.target.value }))
                      }
                      className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-[#0B1F2A]/18 bg-[#FBFBF9] px-3.5 py-2.5 text-base text-[#0B1F2A] focus:border-[#0E7C73] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#0E7C73]/15 sm:text-sm"
                    >
                      {TREATMENTS.map((t) => (
                        <option key={t.id} value={`${t.titleEn} (${t.titleBn})`}>
                          {t.titleEn} — {t.titleBn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="preferred-slot"
                      className="block text-sm font-semibold text-[#0B1F2A]"
                    >
                      Preferred Visit Time
                    </label>
                    <select
                      id="preferred-slot"
                      name="preferredSlot"
                      value={form.preferredSlot}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, preferredSlot: e.target.value }))
                      }
                      className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-[#0B1F2A]/18 bg-[#FBFBF9] px-3.5 py-2.5 text-base text-[#0B1F2A] focus:border-[#0E7C73] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#0E7C73]/15 sm:text-sm"
                    >
                      <option value="Morning Session">Morning Session</option>
                      <option value="Afternoon Session">Afternoon Session</option>
                      <option value="Evening Session">Evening Session</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="patient-notes"
                    className="block text-sm font-semibold text-[#0B1F2A]"
                  >
                    Brief Symptoms or Notes (Optional)
                  </label>
                  <textarea
                    id="patient-notes"
                    name="notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    placeholder="e.g., Persistent fever for 3 days, or routine diabetes & BP checkup"
                    className="mt-1.5 block w-full rounded-xl border border-[#0B1F2A]/18 bg-[#FBFBF9] px-3.5 py-2.5 text-base text-[#0B1F2A] placeholder:text-[#8A9AA3] focus:border-[#0E7C73] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#0E7C73]/15 sm:text-sm"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="touch-hover-btn cursor-pointer inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B1F2A] px-6 py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#0E7C73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C73] sm:w-auto"
                  >
                    <span>Prepare WhatsApp Appointment</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
