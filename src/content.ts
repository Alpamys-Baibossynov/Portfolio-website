export type Lang = 'en' | 'ru' | 'kk';

export const languages: { code: Lang; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'kk', label: 'Қазақша', short: 'KZ' },
];

export interface Copy {
  nav: { about: string; education: string; hobbies: string; achievements: string; projects: string; plans: string; contact: string };
  aria: { openMenu: string; language: string; skipToContent: string };
  hero: {
    name: string;
    role: string;
    tagline: string;
    ctaProjects: string;
    ctaContact: string;
  };
  about: { title: string; body: string };
  education: {
    title: string;
    university: {
      heading: string;
      school: string;
      major: string;
      period: string;
      body: string;
      bullets: string[];
    };
    highSchool: {
      heading: string;
      name: string;
      period: string;
      body: string;
      bullets: string[];
    };
  };
  subjects: { title: string; subtitle: string; items: string[] };
  hobbies: { title: string; subtitle: string; items: { icon: 'book' | 'gamepad' | 'utensils' | 'film'; label: string; note: string }[] };
  achievements: {
    title: string;
    items: { year: string; title: string; detail: string }[];
  };
  projects: {
    title: string;
    subtitle: string;
    items: { title: string; description: string; tag: string; link: string; linkLabel: string }[];
  };
  plans: { title: string; subtitle: string; items: { title: string; detail: string }[] };
  contact: {
    title: string;
    subtitle: string;
    links: { label: string; handle: string; href: string }[];
  };
  privacy: {
    title: string;
    body: string;
    copyright: string;
  };
}

export const copy: Record<Lang, Copy> = {
  en: {
    nav: { about: 'About', education: 'Education', hobbies: 'Hobbies', achievements: 'Achievements', projects: 'Projects', plans: 'Plans', contact: 'Contact' },
    hero: {
      name: 'Baibossynov Alpamys',
      role: 'Information Systems student at KBTU',
      tagline:
        'Welcome to my portfolio. I am a student and I like to improve every day and learn something new',
      ctaProjects: 'See my projects',
      ctaContact: 'Get in touch',
    },
    aria: { openMenu: 'Menu', language: 'Language', skipToContent: 'Skip to content' },
    about: {
      title: 'A short introduction',
      body:
        'I grew up in Kazakhstan and went on to study information systems at one of the country’s leading technical universities. Outside of lectures I like literature, watching movies and anime, and cooking. On this page you can read about my education, my hobbies, and the projects I am working on',
    },
    education: {
      title: 'Education',
      university: {
        heading: 'University',
        school: 'KBTU - Kazakh-British Technical University',
        major: 'Major: Information Systems',
        period: '2024 - 2028',
        body: 'Currently in my third year, focusing on networking and machine learning',
        bullets: [
          'Coursework in object-oriented programming and web development',
          'Team projects presented at university',
        ],
      },
      highSchool: {
        heading: 'High school',
        name: 'Secondary school №127',
        period: '2013 – 2024',
        body: 'Graduated with a gold medal and focus on mathematics, with early interest in informatics',
        bullets: [
          'Member of the school self-government',
          'Participant in school olympiads in mathematics',
          'Participant in poetry contests in Kazakh language',
        ],
      },
    },
    subjects: {
      title: 'Completed subjects',
      subtitle: 'A selection of courses I have finished so far',
      items: [
        'Programming Principles',
        'Object-Oriented Programming',
        'Algorithms and Data Structures',
        'Databases',
        'Discrete Structures',
        'Web Development',
        'Linear Algebra for engineers',
        'Calculus',
        'Academic English',
        'Information and Communication Technologies',
        'Module of Socio-Political Knowledge',
        'Statistics',
        'Computer Architecture',
        'Academic Kazakh',
        'IT Infrastructure and Computer Networks',
        'Security of Operating Systems',
        'Introduction to Machine Learning',
        'Software Engineering',
        'Fundamentals of Business for Information Systems',
        'Basics of Information Systems',
        'Cyber Security Fundamentals',
      ],
    },
    hobbies: {
      title: 'Hobbies',
      subtitle: 'What I do when I am away from the screen',
      items: [
        { icon: 'book', label: 'Literature', note: 'Fiction and classic titles' },
        { icon: 'gamepad', label: 'Gaming', note: 'Console and mobile games' },
        { icon: 'utensils', label: 'Cooking', note: 'Different recipes and baking' },
        { icon: 'film', label: 'Popculture', note: 'Watching movies, TV shows, anime, animation' },
      ],
    },
    achievements: {
      title: 'Achievements',
      items: [
        { year: '2024', title: 'Gold medal', detail: 'Finished school with the highest GPA' },
        { year: '2023', title: 'President olympiad - 2nd rank', detail: 'City-level round, while finishing my 10th year at school.' },
      ],
    },
    projects: {
      title: 'Projects',
      subtitle: 'Small things I have built',
      items: [
        {
          title: 'Watchlist',
          description: 'Simple local web application to maintain list of movies, TV shows and anime',
          tag: 'Web',
          link: 'https://github.com/Alpamys-Baibossynov/Watchlist',
          linkLabel: 'View on GitHub',
        },
        {
          title: 'University Registration System',
          description: 'A simple OOP console application of a university registration system',
          tag: 'OOP',
          link: 'https://github.com/Alpamys-Baibossynov/university-system',
          linkLabel: 'View on GitHub',
        },
      ],
    },
    plans: {
      title: 'Future plans',
      subtitle: 'Where I am heading next',
      items: [
        { title: 'Finish my degree', detail: 'Complete my Information Systems programme and a solid final-year project.' },
        { title: 'Internship in IT', detail: 'Join a product or software team as an intern and learn from experienced engineers.' },
        { title: 'Keep learning', detail: 'Study machine learning, networking, and improve my English every year.' },
      ],
    },
    contact: {
      title: 'Contact',
      subtitle: 'The easiest ways to reach me',
      links: [
        { label: 'Email', handle: 'bayboss777@gmail.com', href: 'mailto:bayboss777@gmail.com' },
        { label: 'GitHub', handle: 'github.com/Alpamys-Baibossynov', href: 'https://github.com/Alpamys-Baibossynov' },
        { label: 'LinkedIn', handle: 'linkedin.com/in/alpamys-baibossynov-22a4223bb', href: 'https://www.linkedin.com/in/alpamys-baibossynov-22a4223bb' },
        { label: 'Telegram', handle: '@Alpamys_Baibossynov', href: 'https://t.me/Alpamys_Baibossynov' },
      ],
    },
    privacy: {
      title: 'Privacy statement',
      body:
        'This site is a simple public portfolio. It contains no private identifiers, home addresses, phone numbers, grades, or login forms. It collects no personal data; the only thing saved is your chosen language, kept in your own browser. Links point only to public pages. If you have concerns, write to me and I will gladly answer',
      copyright: '© 2026 Baibossynov Alpamys. Built with care',
    },
  },
  ru: {
    nav: { about: 'О себе', education: 'Образование', hobbies: 'Увлечения', achievements: 'Достижения', projects: 'Проекты', plans: 'Планы', contact: 'Контакты' },
    hero: {
      name: 'Байбосынов Алпамыс',
      role: 'Студент КБТУ по специальности «Информационные системы»',
      tagline:
        'Добро пожаловать в моё портфолио. Я студент и мне нравится постоянное саморазвитие и изучение чего-то нового',
      ctaProjects: 'Мои проекты',
      ctaContact: 'Связаться',
    },
    aria: { openMenu: 'Меню', language: 'Язык', skipToContent: 'Перейти к содержимому' },
    about: {
      title: 'Коротко о себе',
      body:
        'Я вырос в Казахстане и поступил в один из ведущих технических университетов страны, где изучаю информационные системы. Помимо учёбы мне нравится литература, кино и аниме, а также кулинария. На этой странице вы найдёте рассказ о моём образовании, увлечениях и проектах, над которыми я работаю',
    },
    education: {
      title: 'Образование',
      university: {
        heading: 'Университет',
        school: 'КБТУ - Казахстанско-Британский технический университет',
        major: 'Специальность: Информационные системы',
        period: '2024 - 2028',
        body: 'Сейчас учусь на третьем курсе, сосредоточен на компьютерных сетях и машинном обучении',
        bullets: [
          'Курсы по объектно-ориентированному программированию и веб-разработке',
          'Командные проекты, представленные в университете',
        ],
      },
      highSchool: {
        heading: 'Школа',
        name: 'Средняя школа №127',
        period: '2013 - 2024',
        body: 'Окончил школу с золотой медалью и уклоном в математику, с интересом к информатике',
        bullets: [
          'Член школьного самоуправления',
          'Участник школьных олимпиад по математике',
          'Участник конкурсов поэзии на казахском языке',
        ],
      },
    },
    subjects: {
      title: 'Пройденные предметы',
      subtitle: 'Некоторые из курсов, которые я уже завершил',
      items: [
        'Принципы программирования',
        'Объектно-ориентированное программирование',
        'Алгоритмы и структуры данных',
        'Базы данных',
        'Дискретные структуры',
        'Веб-разработка',
        'Линейная алгебра для инженеров',
        'Исчисление',
        'Академический английский',
        'Информационно-коммуникационные технологии',
        'Модуль социально-политических знаний',
        'Статистика',
        'Архитектура компьютерных систем',
        'Академический казахский',
        'ИТ-инфраструктура и компьютерные сети',
        'Безопасность операционных систем',
        'Введение в машинное обучение',
        'Программная инженерия',
        'Основы бизнеса для информационных систем',
        'Основы информационных систем',
        'Основы кибербезопасности',
      ],
    },
    hobbies: {
      title: 'Увлечения',
      subtitle: 'Чем я занимаюсь в свободное время',
      items: [
        { icon: 'book', label: 'Литература', note: 'Современные и классические книги' },
        { icon: 'gamepad', label: 'Игры', note: 'Консольные и мобильные игры' },
        { icon: 'utensils', label: 'Кулинария', note: 'Разные рецепты и выпечка' },
        { icon: 'film', label: 'Попкультура', note: 'Фильмы, сериалы, аниме и анимация' },
      ],
    },
    achievements: {
      title: 'Достижения',
      items: [
        { year: '2024', title: 'Золотая медаль', detail: 'Закончил школу с самым высоким средним баллом' },
        { year: '2023', title: 'Президентская олимпиада - 2 место', detail: 'Городской этап, в 10-м классе школы' },
      ],
    },
    projects: {
      title: 'Проекты',
      subtitle: 'Небольшие работы, которые я сделал',
      items: [
        {
          title: 'Watchlist',
          description: 'Простое локальное веб-приложение для ведения списка фильмов, сериалов и аниме',
          tag: 'Веб',
          link: 'https://github.com/Alpamys-Baibossynov/Watchlist',
          linkLabel: 'Открыть на GitHub',
        },
        {
          title: 'University Registration System',
          description: 'Простое консольное приложение на ООП - университетская система регистрации',
          tag: 'ООП',
          link: 'https://github.com/Alpamys-Baibossynov/university-system',
          linkLabel: 'Открыть на GitHub',
        },
      ],
    },
    plans: {
      title: 'Планы на будущее',
      subtitle: 'К чему я иду дальше',
      items: [
        { title: 'Завершить учёбу', detail: 'Окончить программу по информационным системам с сильным выпускным проектом' },
        { title: 'Стажировка в IT', detail: 'Попасть в продуктовую команду стажёром и учиться у опытных инженеров' },
        { title: 'Постоянно учиться', detail: 'Изучать машинное обучение, сети и каждый год совершенствовать английский' },
      ],
    },
    contact: {
      title: 'Контакты',
      subtitle: 'Самые удобные способы связи',
      links: [
        { label: 'Эл. почта', handle: 'bayboss777@gmail.com', href: 'mailto:bayboss777@gmail.com' },
        { label: 'GitHub', handle: 'github.com/Alpamys-Baibossynov', href: 'https://github.com/Alpamys-Baibossynov' },
        { label: 'LinkedIn', handle: 'linkedin.com/in/alpamys-baibossynov-22a4223bb', href: 'https://www.linkedin.com/in/alpamys-baibossynov-22a4223bb' },
        { label: 'Telegram', handle: '@Alpamys_Baibossynov', href: 'https://t.me/Alpamys_Baibossynov' },
      ],
    },
    privacy: {
      title: 'Заявление о приватности',
      body:
        'Этот сайт — простое публичное портфолио. Здесь нет личных идентификаторов, адресов, телефонов, оценок и форм входа. Персональные данные не собираются; единственное, что сохраняется, — выбранный язык в вашем браузере. Ссылки ведут только на открытые страницы. Если у вас есть вопросы, напишите мне — я с радостью отвечу.',
      copyright: '© 2026 Байбосынов Алпамыс. Сделано с заботой',
    },
  },
  kk: {
    nav: { about: 'Мен туралы', education: 'Білім', hobbies: 'Қызығушылықтар', achievements: 'Жетістіктер', projects: 'Жобалар', plans: 'Жоспарлар', contact: 'Байланыс' },
    hero: {
      name: 'Байбосынов Алпамыс',
      role: 'ҚБТУ студенті, «Ақпараттық жүйелер» мамандығы',
      tagline:
        'Портфолиоға қош келдіңіз. Мен студентпін және әрдайым жақсаруға тырысамын',
      ctaProjects: 'Жобаларым',
      ctaContact: 'Хабарласу',
    },
    aria: { openMenu: 'Мәзір', language: 'Тіл', skipToContent: 'Мазмұнға өту' },
    about: {
      title: 'Қысқаша өзім туралы',
      body:
        'Мен Қазақстанда өсіп, еліміздің жетекші техникалық университеттерінің бірінде ақпараттық жүйелер мамандығын оқимын. Сабақтан тыс уақытта көркем әдебиет, кино мен аниме және тағам дайындауды ұнатамын. Бұл беттен менің білімім, қызығушылықтарым және жасап жүрген жобаларым туралы оқи аласыздар',
    },
    education: {
      title: 'Білім',
      university: {
        heading: 'Университет',
        school: 'ҚБТУ - Қазақстан-Британ техникалық университеті',
        major: 'Мамандық: Ақпараттық жүйелер',
        period: '2024 - 2028',
        body: 'Қазір үшінші курстамын, желілер мен машиналық оқытуға назар аударамын',
        bullets: [
          'Объектіге бағытталған бағдарламалау және веб-әзірлеу курстары',
          'Университетте ұсынылған топтық жобалар',
        ],
      },
      highSchool: {
        heading: 'Мектеп',
        name: '№127 орта мектеп',
        period: '2013 – 2024',
        body: 'Мектепті алтын медальмен және математикаға басым назармен, информатикаға қызығушылықпен тәмамдадым',
        bullets: [
          'Мектеп өзін-өзі басқару мүшесі',
          'Математикалық мектеп олимпиадаларына қатысушы',
          'Қазақ тіліндегі поэзия байқауларына қатысушы',
        ],
      },
    },
    subjects: {
      title: 'Аяқтаған пәндерім',
      subtitle: 'Осы уақытқа дейін аяқтаған курстарыма шолу',
      items: [
        'Бағдарламалау принциптері',
        'Объектіге бағытталған бағдарламалау',
        'Алгоритмдер және деректер құрылымдары',
        'Деректер қоры',
        'Дискреттік құрылымдар',
        'Веб-әзірлеу',
        'Инженерлерге арналған сызықтық алгебра',
        'Математикалық анализ',
        'Академиялық ағылшын тілі',
        'Ақпараттық-коммуникациялық технологиялар',
        'Әлеуметтік-саяси білім модулі',
        'Статистика',
        'Компьютер архитектурасы',
        'Академиялық қазақ тілі',
        'IT инфрақұрылымы және компьютерлік желілер',
        'Операциялық жүйелер қауіпсіздігі',
        'Машиналық оқытуға кіріспе',
        'Бағдарламалық инженерия',
        'Ақпараттық жүйелер үшін бизнес негіздері',
        'Ақпараттық жүйелер негіздері',
        'Киберқауіпсіздік негіздері',
      ],
    },
    hobbies: {
      title: 'Қызығушылықтар',
      subtitle: 'Бос уақытымда айналысамын',
      items: [
        { icon: 'book', label: 'Әдебиет', note: 'Көркем және классикалық кітаптар' },
        { icon: 'gamepad', label: 'Ойындар', note: 'Консольдік және мобильдік ойындар' },
        { icon: 'utensils', label: 'Тағам дайындау', note: 'Түрлі рецепттер мен пісіру' },
        { icon: 'film', label: 'Попмәдениет', note: 'Фильмдер, телехикаялар, аниме, анимация' },
      ],
    },
    achievements: {
      title: 'Жетістіктер',
      items: [
        { year: '2024', title: 'Алтын медаль', detail: 'Мектепті ең жоғары орта балмен тәмамдадым' },
        { year: '2023', title: 'Президент олимпиадасы - 2 орын', detail: 'Қалалық кезең, мектептің 10-сыныбында' },
      ],
    },
    projects: {
      title: 'Жобалар',
      subtitle: 'Мен жасаған шағын жұмыстар',
      items: [
        {
          title: 'Watchlist',
          description: 'Фильмдер, телехикаялар мен аниме тізімін жүргізуге арналған қарапайым жергілікті веб-қосымша',
          tag: 'Веб',
          link: 'https://github.com/Alpamys-Baibossynov/Watchlist',
          linkLabel: 'GitHub-та көру',
        },
        {
          title: 'University Registration System',
          description: 'ООП негізінде жасалған қарапайым консольдік университеттік тіркеу жүйесі',
          tag: 'ООП',
          link: 'https://github.com/Alpamys-Baibossynov/university-system',
          linkLabel: 'GitHub-та көру',
        },
      ],
    },
    plans: {
      title: 'Болашақ жоспарлар',
      subtitle: 'Мен келе жатқан бағыт',
      items: [
        { title: 'Оқымды аяқтау', detail: 'Ақпараттық жүйелер бағдарламасын мықты дипломдық жобамен аяқтау' },
        { title: 'IT саласында тәжірибе', detail: 'Өнімдік командада тәжірибе жинау, тәжірибелі инженерлерден үйрену' },
        { title: 'Үйрене беру', detail: 'Машиналық оқыту мен желілерді оқу және жыл сайын ағылшын тілін жақсарту' },
      ],
    },
    contact: {
      title: 'Байланыс',
      subtitle: 'Менімен қатынасуыңыздың ең ыңғайлы жолдары',
      links: [
        { label: 'Эл. пошта', handle: 'bayboss777@gmail.com', href: 'mailto:bayboss777@gmail.com' },
        { label: 'GitHub', handle: 'github.com/Alpamys-Baibossynov', href: 'https://github.com/Alpamys-Baibossynov' },
        { label: 'LinkedIn', handle: 'linkedin.com/in/alpamys-baibossynov-22a4223bb', href: 'https://www.linkedin.com/in/alpamys-baibossynov-22a4223bb' },
        { label: 'Telegram', handle: '@Alpamys_Baibossynov', href: 'https://t.me/Alpamys_Baibossynov' },
      ],
    },
    privacy: {
      title: 'Құпиялық мәлімдемесі',
      body:
        'Бұл сайт — қарапайым ашық портфолио. Мұнда жеке идентификаторлар, мекенжайлар, телефон нөмірлері, бағалар және кіру формалары жоқ. Жеке деректер жиналмайды; сақталатын жалғыз нәрсе — қалауыңыз бойынша таңдалған тіл, ол тек сіздің браузеріңізде сақталады. Сілтемелер тек ашық беттерге апарады. Сұрағыңыз болса, жазуға болады — қуана жауап беремін.',
      copyright: '© 2026 Байбосынов Алпамыс. Қамқорлықпен жасалған',
    },
  },
};
