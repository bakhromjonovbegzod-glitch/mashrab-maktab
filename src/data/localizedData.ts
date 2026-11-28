import { type Lang } from './translations';
import {
  PROGRAM_STAGES,
  WHY_US,
  ACHIEVEMENTS_DATA,
  TEACHERS,
  FACILITIES,
  INITIAL_NEWS,
  FAQ_ITEMS,
  TUITION_PLANS,
  TESTIMONIALS,
} from './schoolData';

export function getLocalizedData(lang: Lang) {
  if (lang === 'uz') {
    return {
      programs: PROGRAM_STAGES,
      whyUs: WHY_US,
      achievements: ACHIEVEMENTS_DATA,
      teachers: TEACHERS,
      facilities: FACILITIES,
      news: INITIAL_NEWS,
      faq: FAQ_ITEMS,
      tuition: TUITION_PLANS,
      testimonials: TESTIMONIALS,
    };
  }

  if (lang === 'ru') {
    return {
      programs: [
        {
          ...PROGRAM_STAGES[0],
          badge: 'Начальная школа',
          title: 'Прочный фундамент и любовь к учёбе',
          grades: '1–4 классы',
          schedule: '08:30 – 16:30 (Продлённый день)',
          description:
            'Развитие интереса к знаниям, логического мышления, английского языка и ментальной арифметики через интерактивные занятия.',
          subjects: [
            'Родной язык и чтение',
            'Ежедневный английский (программа Cambridge)',
            'Математика и логика',
            'Основы IT и робототехники',
            'Шахматы, рисование и культура речи',
          ],
          outcomes: [
            'Домашние задания выполняются в школе с учителем',
            'Не более 18 учеников в каждом классе',
            '3-разовое здоровое горячее питание',
          ],
        },
        {
          ...PROGRAM_STAGES[1],
          badge: 'Средняя школа',
          title: 'Углублённые предметы и раскрытие талантов',
          grades: '5–9 классы',
          schedule: '08:30 – 17:00',
          description:
            'Выявление способностей к точным наукам, программированию и иностранным языкам, подготовка к республиканским и международным олимпиадам.',
          subjects: [
            'Углублённая математика и физика',
            'Английский язык (уровень CEFR B1–B2)',
            'Python, веб-разработка и основы ИИ',
            'Химия, биология и лабораторные работы',
            'Ораторское искусство и лидерство',
          ],
          outcomes: [
            'Ежеквартальный подробный отчёт для родителей',
            'Олимпиадный резерв с индивидуальным наставничеством',
            'Современные компьютерные классы и лаборатории',
          ],
        },
        {
          ...PROGRAM_STAGES[2],
          badge: 'Старшая школа',
          title: 'Гарантированная подготовка в вузы',
          grades: '10–11 классы',
          schedule: '08:30 – 17:30',
          description:
            'Системная подготовка к местным (ДТМ/УЗБМБ) и международным (IELTS, SAT) экзаменам прямо в школе, без репетиторов.',
          subjects: [
            'Интенсивная подготовка к IELTS 7.0+',
            'SAT Математика и Академическое чтение',
            'Профильные предметы (Медицина, IT, Экономика, Право)',
            'Профориентация и подача документов в вузы',
            'Стратегия получения грантов и написание эссе',
          ],
          outcomes: [
            'Нет необходимости в дополнительных репетиторах',
            'Ежемесячные пробные тесты в формате ДТМ и IELTS/SAT',
            'Поступление в ведущие местные и зарубежные вузы',
          ],
        },
      ],
      whyUs: [
        {
          title: 'Олимпиады и подготовка к IELTS / SAT',
          desc: 'В 10–11 классах системно готовим к IELTS 7.0+ и SAT 1400+ без сторонних репетиторов.',
          tag: 'Результат',
        },
        {
          title: 'Современное IT и Робототехника',
          desc: 'С 1-го класса логика, программирование на Python, искусственный интеллект и практика робототехники.',
          tag: 'IT-образование',
        },
        {
          title: 'До 18 учеников в классе',
          desc: 'Индивидуальный подход учителя к каждому ребёнку и ежедневный контроль успеваемости.',
          tag: 'Индивидуально',
        },
        {
          title: '3-разовое халяльное горячее питание',
          desc: 'Сбалансированное меню, разработанное диетологом для здоровья и энергии детей.',
          tag: 'Здоровье',
        },
        {
          title: 'Безопасность 24/7 и Face-ID',
          desc: 'Уведомления родителям о входе/выходе в Telegram и видеонаблюдение по всей территории.',
          tag: 'Безопасность',
        },
        {
          title: 'Лаборатории и практика',
          desc: 'Уроки физики, химии и биологии проходят в полностью оборудованных современных лабораториях.',
          tag: 'Практика',
        },
      ],
      achievements: [
        {
          value: '45+',
          label: 'Медалей олимпиад',
          detail: 'Золотые и серебряные медали на республиканских и международных олимпиадах',
        },
        {
          value: '92%',
          label: 'Поступление в вузы',
          detail: 'Выпускники поступают на грант в ведущие национальные и зарубежные университеты',
        },
        {
          value: '7.5',
          label: 'Средний балл IELTS',
          detail: 'Большинство выпускников получают международные сертификаты от 7.0 до 8.5',
        },
        {
          value: '18',
          label: 'Максимум в классе',
          detail: 'Строгое ограничение для качественной индивидуальной работы с каждым учеником',
        },
      ],
      teachers: [
        {
          ...TEACHERS[0],
          name: 'Дилшодбек Каримов',
          role: 'Преподаватель математики и SAT',
          experience: '12 лет опыта',
          achievement: 'Наставник 40+ призёров международных олимпиад',
        },
        {
          ...TEACHERS[1],
          name: 'Мадинахон Турсунова',
          role: 'Эксперт по английскому и IELTS',
          experience: '9 лет опыта',
          achievement: 'IELTS 8.5 • Международный сертификат TESOL',
        },
        {
          ...TEACHERS[2],
          name: 'Жавохирбек Рахимов',
          role: 'IT, программирование и робототехника',
          experience: '7 лет опыта',
          achievement: 'Senior Software Engineer & IT-ментор',
        },
        {
          ...TEACHERS[3],
          name: 'Гулнорахон Юсупова',
          role: 'Методист начальных классов',
          experience: '15 лет опыта',
          achievement: 'Педагог высшей категории • «Учитель года»',
        },
      ],
      facilities: [
        {
          ...FACILITIES[0],
          title: 'Современные учебные классы',
          category: 'Классы',
          desc: 'Интерактивные доски, эргономичная мебель и светлая учебная атмосфера.',
        },
        {
          ...FACILITIES[1],
          title: 'Лаборатория IT и робототехники',
          category: 'Технологии',
          desc: 'Персональный современный компьютер и наборы робототехники для каждого ученика.',
        },
        {
          ...FACILITIES[2],
          title: 'Богатая библиотека и коворкинг',
          category: 'Библиотека',
          desc: 'Более 5000 книг на узбекском, русском и английском языках.',
        },
        {
          ...FACILITIES[3],
          title: 'Спортзал и футбольное поле',
          category: 'Спорт',
          desc: 'Безопасные площадки для футбола, баскетбола, шахмат и гимнастики.',
        },
      ],
      news: [
        {
          ...INITIAL_NEWS[0],
          date: 'Ноябрь, 2026',
          category: 'Олимпиада',
          title: 'Наши ученики завоевали 3 золотые медали на олимпиаде по математике',
          summary: 'Ученики 8–10 классов показали лучшие результаты на региональном этапе и вышли в финал.',
        },
        {
          ...INITIAL_NEWS[1],
          date: 'Октябрь, 2026',
          category: 'IT и Инновации',
          title: 'В школе открылась новая лаборатория IT и робототехники',
          summary: 'Теперь ученики могут разрабатывать собственные стартапы и роботов после уроков.',
        },
        {
          ...INITIAL_NEWS[2],
          date: 'Сентябрь, 2026',
          category: 'Приём',
          title: 'Открыта регистрация на грантовый экзамен со скидкой до 100%',
          summary: 'Талантливые ученики с высокими баллами по математике и английскому смогут учиться бесплатно.',
        },
      ],
      faq: [
        {
          q: 'В какие классы ведётся приём и как он проходит?',
          a: 'Приём открыт с 1 по 11 класс. Для начальной школы проводится собеседование с психологом, для старших классов — короткий тест по математике и английскому.',
        },
        {
          q: 'Что входит в стоимость обучения?',
          a: 'В ежемесячную оплату включены все основные и углублённые уроки, 3-разовое горячее питание, кружки и подготовка к IELTS/SAT.',
        },
        {
          q: 'Есть ли скидки для семей с двумя и более детьми?',
          a: 'Да! На второго ребёнка предоставляется постоянная скидка 15%, на третьего — 25%. Также можно выиграть грант до 100%.',
        },
        {
          q: 'Есть ли школьный автобус (трансфер)?',
          a: 'Да, организован безопасный школьный трансфер с сопровождающим по основным маршрутам города.',
        },
        {
          q: 'Какой график занятий в школе?',
          a: 'Уроки начинаются в 08:30 и длятся до 16:30–17:30 в зависимости от класса. Домашние задания выполняются в школе.',
        },
      ],
      tuition: [
        {
          ...TUITION_PLANS[0],
          title: 'Начальное образование',
          grades: '1–4 классы',
          period: 'сум / мес',
          features: [
            'Полный день обучения 08:30 – 16:30',
            '3-разовое горячее халяльное питание',
            'Выполнение домашних заданий в школе',
            'Английский язык и ментальная арифметика',
            'Шахматы и творческие кружки',
          ],
        },
        {
          ...TUITION_PLANS[1],
          title: 'Академическое развитие',
          grades: '5–9 классы',
          period: 'сум / мес',
          features: [
            'Углублённая математика и английский',
            'IT-программирование и робототехника',
            '3-разовое здоровое питание',
            'Бесплатная подготовка к олимпиадам',
            'Электронный дневник для родителей',
          ],
        },
        {
          ...TUITION_PLANS[2],
          title: 'Подготовка в вузы',
          grades: '10–11 классы',
          period: 'сум / мес',
          features: [
            'Интенсивные курсы IELTS 7.0+ и SAT',
            'Углублённая подготовка к ДТМ / УЗБМБ',
            '100% результат без репетиторов',
            'Консультации по грантам в зарубежные вузы',
            'Ежемесячные пробные экзамены',
          ],
        },
      ],
      testimonials: [
        {
          parent: 'Азиза Рустамова',
          child: 'Мама ученика 4-го класса',
          text: 'Раньше сыну было трудно делать уроки. После перехода в школу Боборахим Машраб он выполняет всё в школе и начал свободно говорить по-английски.',
        },
        {
          parent: 'Шерзод Алимов',
          child: 'Отец ученика 9-го класса',
          text: 'Нам очень нравятся дисциплина, внимание учителей и уроки IT. Больше не тратим лишние деньги на репетиторов.',
        },
        {
          parent: 'Нодира Косимова',
          child: 'Мама ученицы 11-го класса',
          text: 'Благодаря школьной подготовке моя дочь сдала IELTS на 7.5 баллов. От приёмной до директората — все очень внимательны.',
        },
      ],
    };
  }

  // English ('en')
  return {
    programs: [
      {
        ...PROGRAM_STAGES[0],
        badge: 'Primary School',
        title: 'Strong Foundation & Joyful Learning',
        grades: 'Grades 1–4',
        schedule: '08:30 – 16:30 (Full Day)',
        description:
          'Inspiring curiosity, logical thinking, daily English, and mental arithmetic through interactive and hands-on lessons.',
        subjects: [
          'Native Language & Literacy',
          'Daily English (Cambridge Curriculum)',
          'Mathematics & Logic',
          'IT Literacy & Robotics Basics',
          'Chess, Art & Public Speaking',
        ],
        outcomes: [
          'Homework completed at school under teacher supervision',
          'Maximum 18 students per classroom',
          '3 nutritious hot meals daily',
        ],
      },
      {
        ...PROGRAM_STAGES[1],
        badge: 'Middle School',
        title: 'Advanced Subjects & Talent Discovery',
        grades: 'Grades 5–9',
        schedule: '08:30 – 17:00',
        description:
          'Identifying strengths in STEM, coding, and languages while preparing students for national and international olympiads.',
        subjects: [
          'Advanced Mathematics & Physics',
          'English Language (CEFR B1–B2)',
          'Python, Web Development & AI Basics',
          'Chemistry, Biology & Lab Practice',
          'Debate & Leadership Clubs',
        ],
        outcomes: [
          'Detailed quarterly academic progress reports',
          'Dedicated olympiad coaching & mentoring',
          'Modern computer labs and science facilities',
        ],
      },
      {
        ...PROGRAM_STAGES[2],
        badge: 'High School',
        title: 'Guaranteed University Preparation',
        grades: 'Grades 10–11',
        schedule: '08:30 – 17:30',
        description:
          'Structured preparation for national (DTM) and international (IELTS, SAT) exams directly at school—no outside tutors needed.',
        subjects: [
          'IELTS 7.0+ Intensive Preparation',
          'SAT Math & Evidence-Based Reading',
          'Major Tracks (Medicine, IT, Economics, Law)',
          'Career Guidance & University Applications',
          'Scholarship Strategy & Essay Writing',
        ],
        outcomes: [
          'Zero need for extra private tutoring',
          'Monthly mock exams in DTM & IELTS/SAT formats',
          'Direct pathways to top local & global universities',
        ],
      },
    ],
    whyUs: [
      {
        title: 'Olympiad, IELTS & SAT Excellence',
        desc: 'In Grades 10–11, we systematically prepare students for IELTS 7.0+ and SAT 1400+ right on campus.',
        tag: 'Outcomes',
      },
      {
        title: 'Modern IT & Robotics',
        desc: 'From Grade 1 onward: logic, Python programming, AI fundamentals, and hands-on robotics.',
        tag: 'Tech Focus',
      },
      {
        title: 'Max 18 Students Per Class',
        desc: 'Personalized attention from teachers and daily academic progress tracking for every child.',
        tag: 'Personal Care',
      },
      {
        title: '3 Nutritious Halal Meals Daily',
        desc: 'Freshly prepared, nutritionist-approved meals to keep students healthy and energized.',
        tag: 'Wellbeing',
      },
      {
        title: '24/7 Security & Face-ID Access',
        desc: 'Instant Telegram/SMS arrival alerts for parents and full-campus CCTV monitoring.',
        tag: 'Safety',
      },
      {
        title: 'Science Labs & Practical Learning',
        desc: 'Physics, chemistry, and biology taught with real experiments in modern equipped labs.',
        tag: 'Practice',
      },
    ],
    achievements: [
      {
        value: '45+',
        label: 'Olympiad Medals',
        detail: 'Gold and silver medals earned at national and international academic olympiads',
      },
      {
        value: '92%',
        label: 'University Acceptance',
        detail: 'Graduates admitted to leading domestic and international universities on scholarships',
      },
      {
        value: '7.5',
        label: 'Average IELTS Score',
        detail: 'Most high school graduates achieve certified 7.0 – 8.5 IELTS scores',
      },
      {
        value: '18',
        label: 'Max Class Size',
        detail: 'Strict classroom cap ensuring personalized attention for every student',
      },
    ],
    teachers: [
      {
        ...TEACHERS[0],
        name: 'Dilshodbek Karimov',
        role: 'Mathematics & SAT Instructor',
        experience: '12 Years Experience',
        achievement: 'Coach of 40+ International Olympiad Winners',
      },
      {
        ...TEACHERS[1],
        name: 'Madinakhon Tursunova',
        role: 'English & IELTS Specialist',
        experience: '9 Years Experience',
        achievement: 'IELTS 8.5 • Certified TESOL Educator',
      },
      {
        ...TEACHERS[2],
        name: 'Javohirbek Rahimov',
        role: 'IT, Coding & Robotics Lead',
        experience: '7 Years Experience',
        achievement: 'Senior Software Engineer & IT Mentor',
      },
      {
        ...TEACHERS[3],
        name: 'Gulnorakhon Yusupova',
        role: 'Primary Education Methodologist',
        experience: '15 Years Experience',
        achievement: 'Master Pedagogue • "Teacher of the Year"',
      },
    ],
    facilities: [
      {
        ...FACILITIES[0],
        title: 'Modern Smart Classrooms',
        category: 'Classrooms',
        desc: 'Interactive boards, ergonomic furniture, and bright learning spaces.',
      },
      {
        ...FACILITIES[1],
        title: 'IT & Robotics Lab',
        category: 'Technology',
        desc: 'Dedicated modern workstations and robotics kits for every student.',
      },
      {
        ...FACILITIES[2],
        title: 'Rich Library & Coworking',
        category: 'Library',
        desc: 'Over 5,000 books in Uzbek, Russian, and English.',
      },
      {
        ...FACILITIES[3],
        title: 'Sports Hall & Football Pitch',
        category: 'Sports',
        desc: 'Safe facilities for football, basketball, chess, and gymnastics.',
      },
    ],
    news: [
      {
        ...INITIAL_NEWS[0],
        date: 'November 2026',
        category: 'Olympiad',
        title: 'Our Students Win 3 Gold Medals at the Regional Math Olympiad',
        summary: 'Students from Grades 8–10 achieved top scores and qualified for the national finals.',
      },
      {
        ...INITIAL_NEWS[1],
        date: 'October 2026',
        category: 'IT & Innovation',
        title: 'New IT & Robotics Laboratory Launches on Campus',
        summary: 'Students can now build startups and robotics prototypes during after-school clubs.',
      },
      {
        ...INITIAL_NEWS[2],
        date: 'September 2026',
        category: 'Admissions',
        title: 'Registration Open for Up to 100% Merit Scholarship Exam',
        summary: 'Talented students scoring high in Math and English can study tuition-free.',
      },
    ],
    faq: [
      {
        q: 'Which grades are open for admission and how does it work?',
        a: 'Admissions are open for Grades 1–11. Primary applicants complete a friendly readiness interview, while middle and high school applicants take a short Math & English placement test.',
      },
      {
        q: 'What is included in the monthly tuition?',
        a: 'Tuition covers all core and advanced classes, 3 hot meals daily, IT and sports clubs, and IELTS/SAT preparation.',
      },
      {
        q: 'Are sibling discounts available?',
        a: 'Yes! Families receive a 15% discount for the second child and 25% for the third child, plus merit scholarships up to 100%.',
      },
      {
        q: 'Does the school provide bus transportation?',
        a: 'Yes, safe supervised school bus routes operate across all major neighborhoods.',
      },
      {
        q: 'What are the daily school hours?',
        a: 'Classes run from 08:30 to 16:30–17:30 depending on grade level, with homework completed at school.',
      },
    ],
    tuition: [
      {
        ...TUITION_PLANS[0],
        title: 'Primary Education',
        grades: 'Grades 1–4',
        period: 'UZS / month',
        features: [
          'Full-day program 08:30 – 16:30',
          '3 hot halal meals daily',
          'Homework completed at school',
          'Daily English & mental arithmetic',
          'Chess and creative clubs',
        ],
      },
      {
        ...TUITION_PLANS[1],
        title: 'Academic Excellence',
        grades: 'Grades 5–9',
        period: 'UZS / month',
        features: [
          'Advanced Mathematics & English',
          'IT Coding & Robotics',
          '3 nutritious meals daily',
          'Free olympiad preparation',
          'Digital parent progress portal',
        ],
      },
      {
        ...TUITION_PLANS[2],
        title: 'University Prep',
        grades: 'Grades 10–11',
        period: 'UZS / month',
        features: [
          'IELTS 7.0+ & SAT intensive prep',
          'National DTM university track',
          '100% results without outside tutors',
          'Global scholarship advising',
          'Monthly mock examinations',
        ],
      },
    ],
    testimonials: [
      {
        parent: 'Aziza Rustamova',
        child: 'Mother of 4th Grade Student',
        text: 'My son used to struggle with homework. Since joining Boborahim Mashrab School, he completes everything at school and speaks English confidently.',
      },
      {
        parent: 'Sherzod Alimov',
        child: 'Father of 9th Grade Student',
        text: 'We love the discipline, attentive teachers, and IT classes. We no longer spend extra money on private tutors.',
      },
      {
        parent: 'Nodira Qosimova',
        child: 'Mother of 11th Grade Student',
        text: 'Thanks to the school’s preparation, my daughter scored 7.5 on IELTS. Everyone from admissions to leadership is truly caring.',
      },
    ],
  };
}
