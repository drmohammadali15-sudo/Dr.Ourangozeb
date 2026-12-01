import { DOCTOR_INFO } from '../data/doctorData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-y border-[#0B1F2A]/8 bg-[#F3F6F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* First: Patient-First Philosophy & Doctor Details */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold text-[#0E7C73]">
              About the Physician · চিকিৎসক পরিচিতি
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F2A] sm:text-4xl">
              Careful listening leads to accurate diagnosis.
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#2D3E48]">
              <p>
                With <strong className="font-semibold text-[#0B1F2A]">13 years of clinical experience</strong> as an{' '}
                <strong className="font-semibold text-[#0B1F2A]">MBBS, MD Medicine Specialist</strong>, Dr. Ourangozeb
                focuses on understanding every patient’s symptoms, lifestyle, and medical history before prescribing
                treatment.
              </p>

              <div className="border-t border-[#0B1F2A]/10 pt-5">
                <p className="font-bengali text-base leading-[1.8] text-[#4B5D67]">
                  {DOCTOR_INFO.bioBn}
                </p>
              </div>
            </div>

            {/* Three-point clinical standard */}
            <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-[#0B1F2A]/10 pt-6 sm:grid-cols-3">
              <div>
                <dt className="text-sm font-bold text-[#0B1F2A]">
                  <span className="mr-1.5 text-[#B58D4C]">01.</span>
                  Root-Cause Focus
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#4B5D67]">
                  Thorough evaluation for prolonged fevers, infections, and overlapping symptoms.
                </dd>
              </div>
              <div>
                <dt className="text-sm font-bold text-[#0B1F2A]">
                  <span className="mr-1.5 text-[#B58D4C]">02.</span>
                  Long-Term Control
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#4B5D67]">
                  Structured follow-up plans for diabetes, hypertension, thyroid, and asthma.
                </dd>
              </div>
              <div>
                <dt className="text-sm font-bold text-[#0B1F2A]">
                  <span className="mr-1.5 text-[#B58D4C]">03.</span>
                  Timely Referrals
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#4B5D67]">
                  Early cardiac &amp; renal screening with prompt super-specialist guidance when needed.
                </dd>
              </div>
            </dl>
          </div>

          {/* After: Wide Clinical Consultation Photo */}
          <div className="lg:col-span-6">
            <div className="touch-hover-card h-full overflow-hidden rounded-2xl border border-[#0B1F2A]/10 bg-[#FFFFFF] shadow-[0_18px_40px_-24px_rgba(11,31,42,0.18)]">
              <ResilientImage
                src={DOCTOR_INFO.images.consultation}
                alt="Dr. Ourangozeb patiently explaining medical anatomy and treatment options to a patient"
                className="h-full min-h-[260px] w-full object-cover object-center lg:min-h-[420px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
