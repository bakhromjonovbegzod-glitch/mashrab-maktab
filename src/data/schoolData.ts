export interface ProgramStage {
  id: 'primary' | 'middle' | 'high';
  badge: string;
  title: string;
  grades: string;
  schedule: string;
  description: string;
  subjects: string[];
  outcomes: string[];
  image: string;
}

export const PROGRAM_STAGES: ProgramStage[] = [
  {
    id: 'primary',
    badge: 'Boshlang\'ich ta\'lim',
    title: 'Mustahkam poydevor va qiziqarli o\'qish',
    grades: '1–4-sinflar',
    schedule: '08:30 – 16:30 (Kun uzaytirilgan)',
    description:
      'Bolalarda o\'qishga mehr uyg\'otish, mantiqiy fikrlash, ingliz tili va mental arifmetikani o\'yin hamda amaliy mashg\'ulotlar orqali o\'rgatish.',
    subjects: [
      'Ona tili va o\'qish savodxonligi',
      'Kundalik Ingliz tili (Cambridge dasturi)',
      'Matematika va mantiq',
      'IT savodxonlik va robototexnika asoslari',
      'Shaxmat, rasm va nutq madaniyati',
    ],
    outcomes: [
      'Uy vazifalari maktabning o\'zida ustoz nazoratida bajariladi',
      'Har bir sinfda ko\'pi bilan 18 nafar o\'quvchi',
      '3 mahal sog\'lom va halol issiq ovqat',
    ],
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'middle',
    badge: 'O\'rta bo\'g\'in',
    title: 'Chuqurlashtirilgan fanlar va qobiliyatni ochish',
    grades: '5–9-sinflar',
    schedule: '08:30 – 17:00',
    description:
      'O\'quvchilarning aniq fanlar, IT dasturlash va chet tillariga bo\'lgan qobiliyatini aniqlab, respublika va xalqaro olimpiadalarga tayyorlash bosqichi.',
    subjects: [
      'Chuqurlashtirilgan Matematika va Fizika',
      'Ingliz tili (CEFR B1–B2 daraja)',
      'Python, Web dasturlash va AI asoslari',
      'Kimyo, Biologiya va laboratoriya ishlari',
      'Notiqlik san\'ati va liderlik klublari',
    ],
    outcomes: [
      'Har chorakda ota-onalarga to\'liq akademik tahlil hisoboti',
      'Olimpiada zaxira guruhlari bilan individual mashg\'ulotlar',
      'Zamonaviy kompyuter va laboratoriya xonalari',
    ],
    image:
      'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'high',
    badge: 'Yuqori sinflar',
    title: 'Oliygohga kafolatlangan tayyorgarlik',
    grades: '10–11-sinflar',
    schedule: '08:30 – 17:30',
    description:
      'Repetitorsiz, maktabning o\'zida mahalliy (DTM/UZBMB) hamda xalqaro (IELTS, SAT) imtihonlariga tizimli va kuchli tayyorgarlik.',
    subjects: [
      'IELTS 7.0+ intensiv tayyorgarlik',
      'SAT Matematika va Tanqidiy o\'qish',
      'Tanlangan yo\'nalish fanlari (Tibbiyot, IT, Iqtisod, Huquq)',
      'Kasbga yo\'naltirish va universitetlarga hujjat topshirish',
      'Grant yutish strategiyasi va esse yozish',
    ],
    outcomes: [
      'Qo\'shimcha repetitorga ehtiyoj qolmaydi',
      'Har oy DTM va IELTS/SAT formatida sinov imtihonlari',
      'Xorijiy va mahalliy nufuzli OTMlarga yo\'llanma',
    ],
    image:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
  },
];

export interface Teacher {
  name: string;
  role: string;
  experience: string;
  achievement: string;
  image: string;
}

export const TEACHERS: Teacher[] = [
  {
    name: 'Dilshodbek Karimov',
    role: 'Matematika va SAT ustozi',
    experience: '12 yillik tajriba',
    achievement: '40+ xalqaro olimpiada g\'oliblari ustozi',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Madinaxon Tursunova',
    role: 'Ingliz tili va IELTS eksperti',
    experience: '9 yillik tajriba',
    achievement: 'IELTS 8.5 • TESOL xalqaro sertifikati',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Javohirbek Rahimov',
    role: 'IT, Dasturlash va Robototexnika',
    experience: '7 yillik tajriba',
    achievement: 'Senior Software Engineer & IT Mentor',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Gulnoraxon Yusupova',
    role: 'Boshlang\'ich ta\'lim metodisti',
    experience: '15 yillik tajriba',
    achievement: 'Oliy toifali pedagog • "Yil o\'qituvchisi"',
    image:
      'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=800&q=80',
  },
];

export const FACILITIES = [
  {
    title: 'Zamonaviy sinf xonalari',
    category: 'Sinflar',
    desc: 'Interaktiv doskalar, ergonomik partalar va yorug\' o\'quv muhiti.',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'IT va Robototexnika laboratoriyasi',
    category: 'Texnologiya',
    desc: 'Har bir o\'quvchi uchun alohida zamonaviy kompyuter va robot to\'plamlari.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Boy kutubxona va kovorking',
    category: 'Kutubxona',
    desc: 'O\'zbek, rus va ingliz tillaridagi 5000+ dan ortiq kitoblar fondi.',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Sport zali va futbol maydoni',
    category: 'Sport',
    desc: 'Futbol, basketbol, shaxmat va gimnastika uchun xavfsiz maydonlar.',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80',
  },
];

export const TUITION_PLANS = [
  {
    id: '1–4-sinflar (Boshlang\'ich)',
    title: 'Boshlang\'ich ta\'lim',
    grades: '1–4-sinflar',
    price: '3 500 000',
    period: 'so\'m / oy',
    popular: false,
    features: [
      '08:30 – 16:30 to\'liq kunlik darslar',
      '3 mahal issiq va halol ovqat',
      'Uy vazifalarini maktabda bajarish',
      'Ingliz tili va mental arifmetika',
      'Shaxmat va ijodiy to\'garaklar',
    ],
  },
  {
    id: '5–9-sinflar (O\'rta bo\'g\'in)',
    title: 'Akademik rivojlanish',
    grades: '5–9-sinflar',
    price: '4 000 000',
    period: 'so\'m / oy',
    popular: true,
    features: [
      'Chuqurlashtirilgan Matematika va Ingliz tili',
      'IT dasturlash va Robototexnika',
      '3 mahal sog\'lom ovqatlanish',
      'Olimpiada guruhlariga bepul tayyorgarlik',
      'Ota-onalar uchun elektron kundalik nazorati',
    ],
  },
  {
    id: '10–11-sinflar (Bitiruvchi)',
    title: 'Oliygohga tayyorgarlik',
    grades: '10–11-sinflar',
    price: '4 500 000',
    period: 'so\'m / oy',
    popular: false,
    features: [
      'IELTS 7.0+ va SAT intensiv kurslari',
      'DTM / UZBMB fanlari bo\'yicha chuqur tayyorgarlik',
      'Repetitorsiz 100% natija tizimi',
      'Xorijiy universitetlarga grant maslahatlari',
      'Oylik sinov imtihonlari va tahlil',
    ],
  },
];

export const TESTIMONIALS = [
  {
    parent: 'Aziza Rustamova',
    child: '4-sinf o\'quvchisining onasi',
    text: 'O\'g\'lim avval dars qilishga qiynalar edi. Boborahim Mashrab maktabiga o\'tganidan keyin uy vazifalarini maktabning o\'zida bajarib keladi, ingliz tilida bemalol gaplasha boshladi.',
  },
  {
    parent: 'Sherzod Alimov',
    child: '9-sinf o\'quvchisining otasi',
    text: 'Maktabdagi tartib-intizom, ustozlarning e\'tibori va IT darslari bizga juda yoqdi. Qo\'shimcha repetitorga ortiqcha pul sarflamayapmiz.',
  },
  {
    parent: 'Nodira Qosimova',
    child: '11-sinf o\'quvchisining onasi',
    text: 'Qizim shu maktab tayyorlovi bilan IELTS dan 7.5 ball oldi. Qabul bo\'limidan tortib direktoratgacha hammasi juda samimiy va mas\'uliyatli.',
  },
];
