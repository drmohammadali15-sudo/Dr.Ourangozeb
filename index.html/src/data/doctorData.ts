export type LanguageMode = 'both' | 'bn' | 'en';

export type TreatmentGroup = 'all' | 'acute' | 'chronic' | 'organ' | 'general';

export interface TreatmentItem {
  id: string;
  index: string;
  group: Exclude<TreatmentGroup, 'all'>;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  conditions: string[];
  accentColor: '#000dd9' | '#17a89b' | '#fc0100';
  image: string;
  imageAlt: string;
}

export interface VideoItem {
  id: string;
  youtubeId: string;
  shortUrl: string;
  embedUrl: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  titleEn: string;
  titleBn: string;
  category: 'guides' | 'practice';
  aspect: 'portrait' | 'landscape';
  captionEn: string;
}

export const DOCTOR_INFO = {
  nameEn: 'Dr. Ourangozeb',
  nameBn: 'ডা. ঔরঙ্গজেব',
  degrees: 'MBBS, MD Medicine Specialist | Physician',
  degreesBn: 'এমবিবিএস, এমডি মেডিসিন স্পেশালিস্ট | ফিজিশিয়ান',
  experienceYears: 13,
  experienceLabelEn: '13 Years Experience',
  experienceLabelBn: '১৩ বছরের ক্লিনিক্যাল অভিজ্ঞতা',
  phoneDisplay: '9093964188',
  phoneHref: 'tel:+919093964188',
  whatsappBase: 'https://wa.me/919093964188',
  chamberName: 'SS Medicate',
  chamberSubtitle: 'SS Medicate Diagnostic Centre & OPD',
  addressFull: 'Pikhana Road, Ranibagan, Berhampore, Murshidabad, PIN 742101',
  addressShort: 'Pikhana Road, Ranibagan, Berhampore',
  pinCode: '742101',
  googleMapsUrl:
    'https://www.google.com/maps?hl=en-GB&mat=CRZxpasE9d71ElcBzAmVZriC7nPpQ_9NWiCW_7VPyoYiHWvO-SZAxuu1KvAxi0J8B8thTm_snOejF-N-u1CCHHHGPKwmDunbmp9xAuTs3nsvZ6kci6XuD_UwjKUnA7smgrM&authuser=0&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KUPxF7kAffk5McWg9e5aW4Ud&daddr=Pilkhana+Rd,+Ranibagan,+Khagra,+Berhampore,+West+Bengal+742101',
  bioBn:
    'ডা. ঔরঙ্গজেব একজন অভিজ্ঞ চিকিৎসক, যিনি অত্যন্ত যত্নসহকারে রোগীর সমস্যা শুনে সঠিক চিকিৎসা প্রদান করেন। জ্বর, ইনফেকশন, ডায়াবেটিস, প্রেশার থেকে শুরু করে পেট ও শ্বাসযন্ত্রের বিভিন্ন রোগের নিরাময়ে তিনি চিকিৎসা করেন। রোগীর সুস্থতাই তাঁর মূল লক্ষ্য।',
  bioEn:
    "Dr. Ourangozeb is an experienced physician who carefully listens to his patients to provide the most accurate treatment. He treats a wide range of health conditions, from fevers, infections, diabetes, and blood pressure to various gastric and respiratory diseases. His patients' health and well-being are his primary goal.",
  images: {
    heroPortrait: '/assets/aistudio/Approachable_Doctor_in_a_Bright_Clinic_614f4145.png',
    consultation: '/assets/aistudio/Doctor_Explaining_Throat_Anatomy_to_Patient_88533fdf.png',
    chamberFacade: '/assets/aistudio/SS_Medicate_Diagnostic_Centre_Facade_6d97cd42.png',
  },
} as const;

export function buildWhatsAppLink(message: string): string {
  return `${DOCTOR_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'fever-infection',
    index: '01.',
    group: 'acute',
    titleBn: 'জ্বর ও ইনফেকশন',
    titleEn: 'Fever & Infections',
    descriptionBn:
      'ডেঙ্গু, ম্যালেরিয়া, টাইফয়েড বা নিউমোনিয়ার মতো তীব্র সংক্রমণ এবং দীর্ঘমেয়াদী অজানা জ্বরের সঠিক কারণ নির্ণয় করে চিকিৎসা করা হয়। এছাড়া টিবি (TB)-র মতো জটিল রোগের ক্ষেত্রেও সঠিক সময়ে ওষুধের কোর্স শুরু করে রোগীকে দ্রুত সুস্থ করে তোলা হয়।',
    descriptionEn:
      'Accurate diagnosis and treatment for acute infections including dengue, malaria, typhoid, and pneumonia, as well as prolonged unexplained fevers. Timely, structured medication courses for complex conditions like tuberculosis (TB) support swift recovery.',
    conditions: ['Dengue', 'Malaria', 'Typhoid', 'Pneumonia', 'Tuberculosis (TB)'],
    accentColor: '#fc0100',
    image: '/src/assets/images/disease_fever_infections_1796060735497.jpg',
    imageAlt: 'Digital clinical thermometer, stethoscope, and hydration glass representing Fever and Infections treatment',
  },
  {
    id: 'chronic-lifestyle',
    index: '02.',
    group: 'chronic',
    titleBn: 'ক্রনিক বা লাইফস্টাইল রোগ',
    titleEn: 'Chronic & Lifestyle Diseases',
    descriptionBn:
      'ডায়াবেটিস (সুগার), উচ্চ রক্তচাপ, কোলেস্টেরল এবং থাইরয়েডের মতো দীর্ঘমেয়াদী রোগগুলো সঠিক ওষুধের মাধ্যমে সম্পূর্ণ নিয়ন্ত্রণে রাখা হয়। নিয়মিত চেকআপ এবং সঠিক চিকিৎসার সাহায্যে এই ধরনের লাইফস্টাইল রোগ নিয়েও সুস্থ ও স্বাভাবিক জীবনযাপন করা সম্ভব।',
    descriptionEn:
      'Long-term conditions such as diabetes (blood sugar), hypertension (high blood pressure), cholesterol, and thyroid disorders are kept steadily controlled with tailored medication and regular checkups for a healthy everyday life.',
    conditions: ['Diabetes (Sugar)', 'High Blood Pressure', 'Cholesterol', 'Thyroid'],
    accentColor: '#000dd9',
    image: '/src/assets/images/disease_chronic_lifestyle_1796060737559.jpg',
    imageAlt: 'Digital blood pressure monitor, blood glucose meter, and green apple representing Chronic and Lifestyle Diseases care',
  },
  {
    id: 'gastric-liver',
    index: '03.',
    group: 'organ',
    titleBn: 'পেট ও লিভারের সমস্যা',
    titleEn: 'Gastric & Liver Disorders',
    descriptionBn:
      'গ্যাস, অ্যাসিডিটি, হজমের গন্ডগোল, আইবিএস এবং ডায়রিয়ার মতো দৈনন্দিন পেটের যাবতীয় সমস্যার কার্যকর চিকিৎসা প্রদান করা হয়। পাশাপাশি ফ্যাটি লিভার বা জন্ডিসের মতো লিভারের রোগেও সঠিক ওষুধ ও খাদ্যাভ্যাসের পরামর্শ দিয়ে রোগীকে সুস্থ করে তোলা হয়।',
    descriptionEn:
      'Effective relief for daily digestive issues including gas, acidity, indigestion, IBS, and diarrhea, alongside targeted medication and practical dietary guidance for liver conditions such as fatty liver and jaundice.',
    conditions: ['Gas & Acidity', 'IBS & Indigestion', 'Fatty Liver', 'Jaundice'],
    accentColor: '#17a89b',
    image: '/src/assets/images/disease_gastric_liver_1796060738403.jpg',
    imageAlt: 'Clean clinical digestive wellness setup with warm herbal infusion and glassware representing Gastric and Liver Disorders care',
  },
  {
    id: 'respiratory',
    index: '04.',
    group: 'organ',
    titleBn: 'শ্বাসযন্ত্রের রোগ',
    titleEn: 'Respiratory Diseases',
    descriptionBn:
      'হাঁপানি (অ্যাজমা), অ্যালার্জি এবং সিওপিডি (COPD)-র মতো ফুসফুসের বিভিন্ন ক্রনিক রোগের সঠিক চিকিৎসা করা হয়। দীর্ঘমেয়াদী কাশি বা শ্বাসকষ্টের সমস্যায় প্রয়োজনীয় ইনহেলার ও ওষুধের মাধ্যমে রোগীদের কষ্টদায়ক সমস্যাগুলো কার্যকরভাবে নিয়ন্ত্রণ করা হয়।',
    descriptionEn:
      'Comprehensive lung care for chronic respiratory conditions like asthma, allergies, and COPD. Persistent cough and shortness of breath are carefully managed through appropriate inhaler therapy and medication.',
    conditions: ['Asthma', 'Allergies', 'COPD', 'Chronic Cough'],
    accentColor: '#17a89b',
    image: '/src/assets/images/disease_respiratory_diseases_1796060737489.jpg',
    imageAlt: 'Medical asthma inhaler and digital spirometer representing Respiratory Diseases treatment',
  },
  {
    id: 'pain-weakness',
    index: '05.',
    group: 'general',
    titleBn: 'ব্যথা ও দুর্বলতা',
    titleEn: 'Pain & General Weakness',
    descriptionBn:
      'বাত বা জয়েন্টে ব্যথা, মাইগ্রেন এবং তীব্র মাথা ব্যথার মতো কষ্টদায়ক সমস্যার উপশমে সঠিক ওষুধ দিয়ে দ্রুত ব্যথা নিরাময় করা হয়। রক্তাল্পতা (অ্যানিমিয়া) এবং স্নায়ুর সাধারণ দুর্বলতা কাটিয়ে রোগীকে স্বাভাবিক জীবনে ফেরাতে প্রয়োজনীয় ভিটামিন ও সাপ্লিমেন্ট দেওয়া হয়।',
    descriptionEn:
      'Targeted relief for arthritis, joint pain, migraines, and severe headaches, paired with clinically indicated vitamins and supplements to help patients recover from anemia and general nerve weakness.',
    conditions: ['Arthritis & Joint Pain', 'Migraine', 'Anemia', 'Nerve Weakness'],
    accentColor: '#fc0100',
    image: '/src/assets/images/disease_pain_weakness_1796060739437.jpg',
    imageAlt: 'Joint relief therapy pack, vitamin supplement bottle, and stethoscope representing Pain and General Weakness care',
  },
  {
    id: 'general-other',
    index: '06.',
    group: 'general',
    titleBn: 'অন্যান্য',
    titleEn: 'General & Preventive Care',
    descriptionBn:
      'প্রস্রাবে সংক্রমণ (UTI), শরীরে ভিটামিনের ঘাটতি বা যেকোনো সাধারণ শারীরিক ক্লান্তির ক্ষেত্রে সঠিক ওষুধ প্রয়োগ করে চিকিৎসা করা হয়। হার্ট বা কিডনির প্রাথমিক সমস্যা দেখা দিলে দ্রুত রোগ নির্ণয় করে চিকিৎসা শুরু করা হয় এবং প্রয়োজনে সুপার-স্পেশালিস্টের কাছে রেফার করা হয়।',
    descriptionEn:
      'Evidence-based treatment for urinary tract infections (UTI), vitamin deficiencies, and persistent fatigue. Early signs of heart or kidney conditions are diagnosed promptly with initial management and timely super-specialist referrals when needed.',
    conditions: ['UTI', 'Vitamin Deficiency', 'Early Heart & Kidney Care', 'Fatigue'],
    accentColor: '#000dd9',
    image: '/src/assets/images/disease_general_preventive_1796060738815.jpg',
    imageAlt: 'Physician stethoscope, pulse oximeter, and clinical clipboard representing General and Preventive Care',
  },
];

export const HEALTH_VIDEOS: VideoItem[] = [
  {
    id: 'video-1',
    youtubeId: 'k9pOpD-GF3I',
    shortUrl: 'https://youtube.com/shorts/k9pOpD-GF3I',
    embedUrl: 'https://www.youtube.com/embed/k9pOpD-GF3I?rel=0&modestbranding=1',
    titleEn: 'Medical Guidance & Patient Awareness',
    titleBn: 'স্বাস্থ্য সচেতনতা ও চিকিৎসা পরামর্শ — পর্ব ১',
    summaryEn:
      'Direct clinical advice from Dr. Ourangozeb to help patients recognize symptoms early and follow safe medical practices.',
    summaryBn:
      'সঠিক সময়ে রোগের লক্ষণ চেনা এবং নিরাপদ চিকিৎসা পদ্ধতি নিয়ে ডা. ঔরঙ্গজেবের সরাসরি পরামর্শ।',
  },
  {
    id: 'video-2',
    youtubeId: '-4tr1IKYXn0',
    shortUrl: 'https://youtube.com/shorts/-4tr1IKYXn0',
    embedUrl: 'https://www.youtube.com/embed/-4tr1IKYXn0?rel=0&modestbranding=1',
    titleEn: 'Preventive Care & Healthy Living',
    titleBn: 'রোগ প্রতিরোধ ও সুস্থ জীবনযাপন — পর্ব ২',
    summaryEn:
      'Practical tips on managing everyday medical concerns, lifestyle habits, and timely consultation at SS Medicate.',
    summaryBn:
      'দৈনন্দিন স্বাস্থ্য সমস্যা নিয়ন্ত্রণ, সঠিক জীবনযাপন এবং সময়মতো চিকিৎসকের পরামর্শ নেওয়ার প্রয়োজনীয়তা।',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'bengali-services-poster',
    src: '/assets/aistudio/Bengali_Doctor_Services_Poster_c4cb13a8.png',
    alt: 'Bengali treatment overview poster for Dr. Ourangozeb MD Medicine',
    titleEn: 'Bengali Patient Care Guide',
    titleBn: 'যে রোগগুলো দেখেন — চিকিৎসা তালিকা',
    category: 'guides',
    aspect: 'portrait',
    captionEn: 'Quick visual reference in Bengali covering BP, diabetes, asthma, gastric, thyroid, liver, and cardiac risk.',
  },
  {
    id: 'medical-treatment-poster',
    src: '/assets/aistudio/Dr._Ourangozeb_Medical_Treatment_Poster_62ab506b.png',
    alt: 'Dr. Ourangozeb MD Medicine Doctor Treatment Areas Poster',
    titleEn: 'Clinical Treatment Areas',
    titleBn: 'প্রধান চিকিৎসা ক্ষেত্রসমূহ',
    category: 'guides',
    aspect: 'portrait',
    captionEn: 'Overview of respiratory, digestive, fever, diabetes, hypertension, and general wellness care.',
  },
  {
    id: 'comprehensive-care-guide',
    src: '/assets/aistudio/Dr._Ourangozeb_s_Comprehensive_Care_Guide_4633ab47.png',
    alt: 'Dr. Ourangozeb Comprehensive Care Guide Poster',
    titleEn: 'Comprehensive Medicine Guide',
    titleBn: 'সম্পূর্ণ মেডিসিন চিকিৎসা নির্দেশিকা',
    category: 'guides',
    aspect: 'portrait',
    captionEn: 'Detailed clinic summary of Dr. Ourangozeb’s internal medicine and chronic care services.',
  },
  {
    id: 'premium-portrait-branding',
    src: '/assets/aistudio/Premium_Medical_Portrait_Branding_dfc5fec1.png',
    alt: 'Dr. Ourangozeb MD Medicine — Your Health, Our Priority',
    titleEn: 'Your Health, Our Priority',
    titleBn: 'ডা. ঔরঙ্গজেব — এমডি মেডিসিন',
    category: 'practice',
    aspect: 'portrait',
    captionEn: 'Patient-first medical practice dedicated to attentive listening and evidence-based care.',
  },
  {
    id: 'editorial-portrait',
    src: '/assets/aistudio/Geometric_Double-Exposure_Doctor_Portrait_c12e1258.png',
    alt: 'Editorial portrait of Dr. Ourangozeb, MD Medicine Doctor',
    titleEn: 'MD Medicine Specialist Profile',
    titleBn: 'এমডি মেডিসিন বিশেষজ্ঞ পরিচিতি',
    category: 'practice',
    aspect: 'portrait',
    captionEn: '13 years of dedicated internal medicine practice serving Berhampore and Murshidabad.',
  },
  {
    id: 'community-recognition',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-15_at_9.04.59_PM_e4a745cc.jpeg',
    alt: 'Dr. Ourangozeb honored with community members and local recognition awards',
    titleEn: 'Community Recognition & Trust',
    titleBn: 'সামাজিক সম্মাননা ও জনসংযোগ',
    category: 'practice',
    aspect: 'landscape',
    captionEn: 'Dr. Ourangozeb honored alongside community members in Murshidabad for dedicated public healthcare service.',
  },
];

export type FaqCategory = 'all' | 'appointments' | 'fees' | 'hours';

export interface FaqItem {
  id: string;
  index: string;
  category: Exclude<FaqCategory, 'all'>;
  categoryLabel: string;
  questionEn: string;
  questionBn: string;
  answerEn: string;
  answerBn: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'how-to-book',
    index: '01.',
    category: 'appointments',
    categoryLabel: 'Appointments',
    questionEn: 'How can I book an appointment with Dr. Ourangozeb?',
    questionBn: 'ডা. ঔরঙ্গজেবের সাথে অ্যাপয়েন্টমেন্ট কীভাবে বুক করবেন?',
    answerEn:
      'You can book directly by calling or messaging 9093964188 on WhatsApp, or by filling out the Appointment Request form in the Chamber section above. Same-day and advance slots are coordinated through the SS Medicate appointment desk.',
    answerBn:
      'আপনি সরাসরি 9093964188 নম্বরে কল বা হোয়াটসঅ্যাপ করে অথবা উপরের চেম্বার সেকশনের অ্যাপয়েন্টমেন্ট ফর্ম পূরণ করে বুকিং করতে পারেন। এসএস মেডিকেট (SS Medicate) রিসেপশন থেকে আপনার সময় নিশ্চিত করা হয়।',
  },
  {
    id: 'office-hours',
    index: '02.',
    category: 'hours',
    categoryLabel: 'Office Hours',
    questionEn: 'What are the chamber timings and OPD session hours at SS Medicate?',
    questionBn: 'এসএস মেডিকেটে চেম্বারের সময়সূচি কখন?',
    answerEn:
      'Consultations are scheduled across Morning, Afternoon, and Evening OPD sessions at SS Medicate Diagnostic Centre & OPD (Pikhana Road, Ranibagan, Berhampore, PIN 742101). Because daily OPD schedules may vary on holidays or hospital rounds, please confirm your exact slot by calling or texting 9093964188 before visiting.',
    answerBn:
      'এসএস মেডিকেট ডায়াগনস্টিক সেন্টার অ্যান্ড ওপিডি (পিলখানা রোড, রানীবাগান, বহরমপুর, পিন ৭৪২১০১)-এ সকাল, দুপুর ও সন্ধ্যার সেশনে রোগী দেখা হয়। আসার আগে সঠিক সময় নিশ্চিত করতে 9093964188 নম্বরে কল বা হোয়াটসঅ্যাপ করার অনুরোধ করা হচ্ছে।',
  },
  {
    id: 'consultation-fees',
    index: '03.',
    category: 'fees',
    categoryLabel: 'Consultation Fees',
    questionEn: 'How much is the consultation fee, and are follow-up visits charged separately?',
    questionBn: 'কনসালটেশন ফি কত এবং ফলো-আপ চেকআপের নিয়ম কী?',
    answerEn:
      'Standard OPD consultation and follow-up fee details are provided transparently at the SS Medicate reception desk. You can confirm the current consultation fee and follow-up validity window beforehand by calling or sending a WhatsApp message to 9093964188.',
    answerBn:
      'ওপিডি কনসালটেশন ফি এবং ফলো-আপ ভিজিটের বিস্তারিত তথ্য এসএস মেডিকেট রিসেপশন থেকে জানানো হয়। আসার আগে বর্তমান ফি জানতে সরাসরি 9093964188 নম্বরে কল বা হোয়াটসঅ্যাপ করতে পারেন।',
  },
  {
    id: 'walk-in-emergency',
    index: '04.',
    category: 'appointments',
    categoryLabel: 'Appointments',
    questionEn: 'Are walk-in patients seen, or is prior booking mandatory?',
    questionBn: 'আগে থেকে বুকিং না করে কি সরাসরি চেম্বারে আসা যাবে?',
    answerEn:
      'Prior booking via phone or WhatsApp is recommended to minimize waiting time, especially for elderly patients or chronic follow-ups. Walk-in patients are also accommodated based on slot availability at SS Medicate, with urgent fever or breathing concerns prioritized whenever possible.',
    answerBn:
      'অপেক্ষার সময় কমাতে আগে থেকে ফোন বা হোয়াটসঅ্যাপে নাম লেখানো ভালো। তবে সরাসরি চেম্বারে এলেও সিরিয়াল অনুযায়ী দেখার ব্যবস্থা থাকে এবং তীব্র জ্বর বা শ্বাসকষ্টের রোগীদের অগ্রাধিকার দেওয়া হয়।',
  },
  {
    id: 'what-to-bring',
    index: '05.',
    category: 'hours',
    categoryLabel: 'Visit Preparation',
    questionEn: 'What documents or medical records should I bring to my consultation?',
    questionBn: 'ডাক্তার দেখাতে আসার সময় কী কী কাগজপত্র সাথে আনবেন?',
    answerEn:
      'Please bring your previous prescriptions, recent blood or imaging reports (sugar, thyroid, lipid profile, liver function, X-ray, ECG), and a list or strips of all medicines you are currently taking. This helps Dr. Ourangozeb evaluate your full history accurately.',
    answerBn:
      'অনুগ্রহ করে পুরোনো প্রেসক্রিপশন, সাম্প্রতিক রক্ত বা অন্যান্য পরীক্ষার রিপোর্ট এবং বর্তমানে যে ওষুধগুলো খাচ্ছেন তার তালিকা বা পাতা সাথে আনুন। এতে সঠিক রোগ নির্ণয় ও চিকিৎসা দেওয়া সহজ হয়।',
  },
  {
    id: 'diagnostics-and-referrals',
    index: '06.',
    category: 'fees',
    categoryLabel: 'Diagnostics & Care',
    questionEn: 'Are blood tests and diagnostics available at the same location?',
    questionBn: 'রক্ত পরীক্ষা ও অন্যান্য টেস্ট কি চেম্বারেই করা যাবে?',
    answerEn:
      'Yes. Dr. Ourangozeb practices at SS Medicate Diagnostic Centre & OPD, so routine blood tests, diabetes and thyroid panels, liver profiles, and diagnostic investigations can be arranged conveniently at the same facility. For advanced cardiac or kidney conditions, timely super-specialist referrals are also provided.',
    answerBn:
      'হ্যাঁ, এসএস মেডিকেট ডায়াগনস্টিক সেন্টার অ্যান্ড ওপিডি-তেই প্রয়োজনীয় রক্ত পরীক্ষা, সুগার, থাইরয়েড ও লিভারের টেস্টের সুবিধা রয়েছে। এছাড়া হার্ট বা কিডনির জটিল সমস্যায় প্রয়োজনে সুপার-স্পেশালিস্টের কাছে রেফার করা হয়।',
  },
];

