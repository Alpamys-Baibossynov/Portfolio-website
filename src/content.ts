export type Lang = 'en' | 'ru' | 'kk';

export const languages: { code: Lang; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'kk', label: 'Қазақша', short: 'KZ' },
];

export interface Copy {
  nav: { about: string; education: string; life: string; projects: string; plans: string; contact: string };
  hero: {
    name: string;
    role: string;
    tagline: string;
    ctaProjects: string;
    ctaContact: string;
    photoAlt: string;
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
  hobbies: { title: string; subtitle: string; items: { icon: 'camera' | 'chess' | 'bike' | 'guitar' | 'book' | 'globe'; label: string; note: string }[] };
  achievements: {
    title: string;
    items: { year: string; title: string; detail: string }[];
  };
  activities: { title: string; items: { role: string; name: string; detail: string }[] };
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
    nav: { about: 'About', education: 'Education', life: 'Student Life', projects: 'Projects', plans: 'Plans', contact: 'Contact' },
    hero: {
      name: 'Aidar Serik',
      role: 'Software Engineering student at KBTU',
      tagline:
        'Welcome to my portfolio. I am a student who enjoys building small, useful projects, taking part in university life, and learning something new every day.',
      ctaProjects: 'See my projects',
      ctaContact: 'Get in touch',
      photoAlt: 'Portrait of Aidar',
    },
    about: {
      title: 'A short introduction',
      body:
        'I grew up in Kazakhstan and went on to study engineering at one of the country’s leading technical universities. Outside of lectures I like chess, photography, and volunteering. On this page you can read about my education, my hobbies, and the projects I am working on.',
    },
    education: {
      title: 'Education',
      university: {
        heading: 'University',
        school: 'KBTU — Kazakh-British Technical University',
        major: 'Major: Software Engineering',
        period: '2023 – 2027',
        body: 'Currently in my third year, focusing on software development, data, and teamwork on real projects.',
        bullets: [
          'Coursework in programming, algorithms, and databases',
          'Team projects presented at university showcases',
          'Active member of the student coding club',
        ],
      },
      highSchool: {
        heading: 'High school',
        name: 'Nazarbayev Intellectual School (NIS)',
        period: '2012 – 2023',
        body: 'Graduated with a strong focus on mathematics and physics, and an early interest in informatics.',
        bullets: [
          'Member of the school robotics circle',
          'Helped organize the annual science fair',
          'Participant in school olympiads in mathematics',
        ],
      },
    },
    subjects: {
      title: 'Completed subjects',
      subtitle: 'A selection of courses I have finished so far.',
      items: [
        'Programming Fundamentals',
        'Object-Oriented Programming',
        'Data Structures & Algorithms',
        'Databases',
        'Discrete Mathematics',
        'Web Technologies',
        'Linear Algebra',
        'Physics',
        'Academic English',
        'Engineering Economics',
      ],
    },
    hobbies: {
      title: 'Hobbies',
      subtitle: 'What I do when I am away from the screen.',
      items: [
        { icon: 'chess', label: 'Chess', note: 'Club tournaments at university' },
        { icon: 'camera', label: 'Photography', note: 'Street and mountain photography' },
        { icon: 'bike', label: 'Cycling', note: 'Weekend rides around the city' },
        { icon: 'book', label: 'Reading', note: 'Non-fiction and classic novels' },
      ],
    },
    achievements: {
      title: 'Achievements',
      items: [
        { year: '2025', title: 'KBTU Dean’s List', detail: 'Recognized for consistent academic progress during the year.' },
        { year: '2024', title: 'University hackathon — finalist', detail: 'Built a campus navigation prototype with a team of four.' },
        { year: '2023', title: 'School olympiad in mathematics — 2nd place', detail: 'City-level round, while finishing my final year at school.' },
        { year: '2022', title: 'Volunteer of the year', detail: 'For organizing tutoring sessions for younger students.' },
      ],
    },
    activities: {
      title: 'Extracurricular activities',
      items: [
        { role: 'Member', name: 'Student Coding Club', detail: 'Weekly meetups, code reviews, and mentoring first-year students.' },
        { role: 'Volunteer', name: 'Charity Foundation “Dara”', detail: 'Helped run educational events for children in boarding schools.' },
        { role: 'Organizer', name: 'KBTU Sports Section', detail: 'Assisted with inter-university tournaments and logistics.' },
      ],
    },
    projects: {
      title: 'Projects',
      subtitle: 'Small things I have built. Every link opens a public, safe page.',
      items: [
        {
          title: 'Campus Navigator',
          description: 'A simple map prototype that helps first-year students find classrooms faster.',
          tag: 'Web',
          link: 'https://github.com/',
          linkLabel: 'View on GitHub',
        },
        {
          title: 'Study Planner',
          description: 'A small planning tool I made to keep track of assignments and exam dates.',
          tag: 'Tools',
          link: 'https://github.com/',
          linkLabel: 'View on GitHub',
        },
        {
          title: 'Photo Journal',
          description: 'An online gallery of my photography trips around Almaty and the mountains.',
          tag: 'Personal',
          link: 'https://unsplash.com/',
          linkLabel: 'View gallery',
        },
      ],
    },
    plans: {
      title: 'Future plans',
      subtitle: 'Where I am heading next.',
      items: [
        { title: 'Finish my degree', detail: 'Complete my software engineering programme and a solid final-year project.' },
        { title: 'Internship in IT', detail: 'Join a product or software team as an intern and learn from experienced engineers.' },
        { title: 'Open-source work', detail: 'Contribute to open-source projects and keep a public portfolio of my code.' },
        { title: 'Keep learning', detail: 'Study cloud technologies and improve my English and Kazakh every year.' },
      ],
    },
    contact: {
      title: 'Contact',
      subtitle: 'The easiest ways to reach me. I usually reply within a couple of days.',
      links: [
        { label: 'Email', handle: 'name.surname@example.com', href: 'mailto:name.surname@example.com' },
        { label: 'GitHub', handle: 'github.com/your-username', href: 'https://github.com/' },
        { label: 'LinkedIn', handle: 'linkedin.com/in/your-username', href: 'https://www.linkedin.com/' },
        { label: 'Telegram', handle: '@your-username', href: 'https://telegram.org/' },
      ],
    },
    privacy: {
      title: 'Privacy statement',
      body:
        'This site is a simple public portfolio. It contains no private identifiers, home addresses, phone numbers, grades, or login forms, and it does not collect or store any personal data from visitors. Links point only to public pages. If you have concerns, write to me and I will gladly answer.',
      copyright: '© 2026 Aidar Serik. Built with care.',
    },
  },
  ru: {
    nav: { about: 'О себе', education: 'Образование', life: 'Студенческая жизнь', projects: 'Проекты', plans: 'Планы', contact: 'Контакты' },
    hero: {
      name: 'Айдар Серик',
      role: 'Студент КБТУ по направлению «Программная инженерия»',
      tagline:
        'Добро пожаловать в моё портфолио. Я студент, который любит создавать небольшие полезные проекты, участвовать в жизни университета и каждый день узнавать что-то новое.',
      ctaProjects: 'Мои проекты',
      ctaContact: 'Связаться',
      photoAlt: 'Портрет Айдара',
    },
    about: {
      title: 'Коротко о себе',
      body:
        'Я вырос в Казахстане и поступил в один из ведущих технических университетов страны. Помимо учёбы мне нравятся шахматы, фотография и волонтёрство. На этой странице вы найдёте рассказ о моём образовании, увлечениях и проектах, над которыми я работаю.',
    },
    education: {
      title: 'Образование',
      university: {
        heading: 'Университет',
        school: 'КБТУ — Казахстанско-Британский технический университет',
        major: 'Специальность: Программная инженерия',
        period: '2023 – 2027',
        body: 'Сейчас я на третьем курсе, сосредоточен на разработке ПО, работе с данными и командных проектах.',
        bullets: [
          'Курсы по программированию, алгоритмам и базам данных',
          'Командные проекты, представленные на университетских выставках',
          'Активный участник студенческого клуба программирования',
        ],
      },
      highSchool: {
        heading: 'Школа',
        name: 'Назарбаев Интеллектуальная школа (НИШ)',
        period: '2012 – 2023',
        body: 'Окончил школу с сильным уклоном в математику и физику и ранним интересом к информатике.',
        bullets: [
          'Участник школьного кружка робототехники',
          'Помогал организовывать ежегодную научную ярмарку',
          'Участник школьных олимпиад по математике',
        ],
      },
    },
    subjects: {
      title: 'Пройденные предметы',
      subtitle: 'Некоторые из курсов, которые я уже завершил.',
      items: [
        'Основы программирования',
        'Объектно-ориентированное программирование',
        'Структуры данных и алгоритмы',
        'Базы данных',
        'Дискретная математика',
        'Веб-технологии',
        'Линейная алгебра',
        'Физика',
        'Академический английский',
        'Экономика для инженеров',
      ],
    },
    hobbies: {
      title: 'Увлечения',
      subtitle: 'Чем я занимаюсь вне экрана.',
      items: [
        { icon: 'chess', label: 'Шахматы', note: 'Клубные турниры в университете' },
        { icon: 'camera', label: 'Фотография', note: 'Городские и горные сюжеты' },
        { icon: 'bike', label: 'Велосипед', note: 'Прогулки по городу на выходных' },
        { icon: 'book', label: 'Чтение', note: 'Нон-фикшн и классическая проза' },
      ],
    },
    achievements: {
      title: 'Достижения',
      items: [
        { year: '2025', title: 'Список деканата КБТУ', detail: 'Отмечен за стабильную успеваемость в течение года.' },
        { year: '2024', title: 'Университетский хакатон — финалист', detail: 'Прототип навигации по кампусу в команде из четырёх человек.' },
        { year: '2023', title: 'Школьная олимпиада по математике — 2 место', detail: 'Городской этап в выпускном классе.' },
        { year: '2022', title: 'Волонтёр года', detail: 'За организацию занятий с младшими школьниками.' },
      ],
    },
    activities: {
      title: 'Внеучебная деятельность',
      items: [
        { role: 'Участник', name: 'Студенческий клуб программирования', detail: 'Еженедельные встречи, разбор кода и наставничество для первокурсников.' },
        { role: 'Волонтёр', name: 'Благотворительный фонд «Дара»', detail: 'Помогал проводить образовательные мероприятия для детей из интернатов.' },
        { role: 'Организатор', name: 'Спортивная секция КБТУ', detail: 'Помогал с межвузовскими турнирами и логистикой.' },
      ],
    },
    projects: {
      title: 'Проекты',
      subtitle: 'Небольшие работы, которые я сделал. Каждая ссылка ведёт на открытую безопасную страницу.',
      items: [
        {
          title: 'Навигатор по кампусу',
          description: 'Простой прототип карты, помогающий первокурсникам быстрее находить аудитории.',
          tag: 'Веб',
          link: 'https://github.com/',
          linkLabel: 'Открыть на GitHub',
        },
        {
          title: 'Учебный планировщик',
          description: 'Небольшой инструмент для учёта заданий и дат экзаменов.',
          tag: 'Инструменты',
          link: 'https://github.com/',
          linkLabel: 'Открыть на GitHub',
        },
        {
          title: 'Фотодневник',
          description: 'Онлайн-галерея моих фотографий из поездок по Алматы и горам.',
          tag: 'Личное',
          link: 'https://unsplash.com/',
          linkLabel: 'Открыть галерею',
        },
      ],
    },
    plans: {
      title: 'Планы на будущее',
      subtitle: 'К чему я иду дальше.',
      items: [
        { title: 'Завершить учёбу', detail: 'Окончить программу по программной инженерии с сильным выпускным проектом.' },
        { title: 'Стажировка в IT', detail: 'Попасть в продуктовую команду и учиться у опытных инженеров.' },
        { title: 'Опенсорс', detail: 'Участвовать в open-source проектах и вести публичное портфолио кода.' },
        { title: 'Постоянно учиться', detail: 'Изучать облачные технологии и каждый год совершенствовать английский и казахский.' },
      ],
    },
    contact: {
      title: 'Контакты',
      subtitle: 'Самые удобные способы связи. Обычно отвечаю в течение пары дней.',
      links: [
        { label: 'Эл. почта', handle: 'name.surname@example.com', href: 'mailto:name.surname@example.com' },
        { label: 'GitHub', handle: 'github.com/your-username', href: 'https://github.com/' },
        { label: 'LinkedIn', handle: 'linkedin.com/in/your-username', href: 'https://www.linkedin.com/' },
        { label: 'Telegram', handle: '@your-username', href: 'https://telegram.org/' },
      ],
    },
    privacy: {
      title: 'Заявление о приватности',
      body:
        'Этот сайт — простое публичное портфолио. Здесь нет личных идентификаторов, адресов, телефонов, оценок и форм входа, а также не собираются и не хранятся персональные данные посетителей. Ссылки ведут только на открытые страницы. Если у вас есть вопросы, напишите мне — я с радостью отвечу.',
      copyright: '© 2026 Айдар Серик. Сделано с заботой.',
    },
  },
  kk: {
    nav: { about: 'Мен туралы', education: 'Білім', life: 'Студент өмірі', projects: 'Жобалар', plans: 'Жоспарлар', contact: 'Байланыс' },
    hero: {
      name: 'Айдар Серік',
      role: 'ҚБТУ студенті, «Бағдарламалық инженерия» мамандығы',
      tagline:
        'Портфолиоға қош келдіңіз. Мен пайдалы шағын жобалар жасауды, университет өміріне белсенді қатысуды және күн сайын жаңа нәрсе үйренуді жақсы көретін студентпін.',
      ctaProjects: 'Жобаларым',
      ctaContact: 'Хабарласу',
      photoAlt: 'Айдардың портреті',
    },
    about: {
      title: 'Қысқаша өзім туралы',
      body:
        'Мен Қазақстанда өсіп, еліміздің жетекші техникалық университеттерінің бірінде білім алдым. Сабақтан тыс уақытта шахмат, фотография және қоғамдық жұмыстарды ұнатамын. Бұл беттен менің білімім, қызығушылықтарым және жасап жүрген жобаларым туралы оқи аласыз.',
    },
    education: {
      title: 'Білім',
      university: {
        heading: 'Университет',
        school: 'ҚБТУ — Қазақстан-Британ техникалық университеті',
        major: 'Мамандық: Бағдарламалық инженерия',
        period: '2023 – 2027',
        body: 'Қазір үшінші курстамын, бағдарламалық қамтамасыз ету, деректермен жұмыс және топтық жобаларға назар аударамын.',
        bullets: [
          'Бағдарламалау, алгоритмдер және деректер қоры курстары',
          'Университет көрмелерінде ұсынылған топтық жобалар',
          'Студенттердің бағдарламалау клубының белсенді мүшесі',
        ],
      },
      highSchool: {
        heading: 'Мектеп',
        name: 'Назарбаев Зияткерлік мектебі (НЗМ)',
        period: '2012 – 2023',
        body: 'Математика мен физикаға басым назар аудара отырып, информатикаға қызығушылықпен тәмамдадым.',
        bullets: [
          'Мектептің робототехника үйірмесінің мүшесі',
          'Жыл сайынғы ғылым жәрмеңкесін өткізуге көмектестім',
          'Математикалық мектеп олимпиадаларына қатысушы',
        ],
      },
    },
    subjects: {
      title: 'Аяқтаған пәндерім',
      subtitle: 'Осы уақытқа дейін аяқтаған курстарыма шолу.',
      items: [
        'Бағдарламалау негіздері',
        'Объектіге бағытталған бағдарламалау',
        'Деректер құрылымдары және алгоритмдер',
        'Деректер қоры',
        'Дискретті математика',
        'Веб-технологиялар',
        'Сызықтық алгебра',
        'Физика',
        'Академиялық ағылшын тілі',
        'Инженерлік экономика',
      ],
    },
    hobbies: {
      title: 'Қызығушылықтар',
      subtitle: 'Экраннан тыс уақытым.',
      items: [
        { icon: 'chess', label: 'Шахмат', note: 'Университеттегі клуб турнирлері' },
        { icon: 'camera', label: 'Фотография', note: 'Қала және тау көріністері' },
        { icon: 'bike', label: 'Велосипед', note: 'Демалыс күндері қаланы аралау' },
        { icon: 'book', label: 'Оқу', note: 'Әдеби және классикалық романдар' },
      ],
    },
    achievements: {
      title: 'Жетістіктер',
      items: [
        { year: '2025', title: 'ҚБТУ деканатының тізімі', detail: 'Жыл бойындағы тұрақты оқу жетістігі үшін марапатталдым.' },
        { year: '2024', title: 'Университет хакатоны — финалист', detail: 'Төрт адамнан тұратын командада кампус навигациясының прототипін жасадық.' },
        { year: '2023', title: 'Мектеп олимпиадасы, математика — 2 орын', detail: 'Қалалық кезең, мектептің соңғы курсында.' },
        { year: '2022', title: 'Жыл волонтёрі', detail: 'Кіші оқушыларға қосымша сабақтар ұйымдастырғаны үшін.' },
      ],
    },
    activities: {
      title: 'Сабақтан тыс қызмет',
      items: [
        { role: 'Мүше', name: 'Студенттердің бағдарламалау клубы', detail: 'Апталық жиналыстар, код талдау және бірінші курс студенттеріне тәлімгерлік.' },
        { role: 'Волонтёр', name: '«Дара» қайырымдылық қоры', detail: 'Интернат балаларына білім беру іс-шараларын өткізуге көмектестім.' },
        { role: 'Ұйымдастырушы', name: 'ҚБТУ спорт секциясы', detail: 'Университетаралық турнирлер мен логистикаға көмек.' },
      ],
    },
    projects: {
      title: 'Жобалар',
      subtitle: 'Мен жасаған шағын жұмыстар. Әр сілтеме ашық, қауіпсіз бетке апарады.',
      items: [
        {
          title: 'Кампус навигаторы',
          description: 'Бірінші курс студенттеріне аудиторияларды тез табуға көмектесетін қарапайым карта прототипі.',
          tag: 'Веб',
          link: 'https://github.com/',
          linkLabel: 'GitHub-та көру',
        },
        {
          title: 'Оқу жоспарлағышы',
          description: 'Тапсырмалар мен емтихан күндерін бақылауға арналған шағын құрал.',
          tag: 'Құралдар',
          link: 'https://github.com/',
          linkLabel: 'GitHub-та көру',
        },
        {
          title: 'Фотокүнделік',
          description: 'Алматы мен тауларға жасаған сапарларымның онлайн галереясы.',
          tag: 'Жеке',
          link: 'https://unsplash.com/',
          linkLabel: 'Галереяны көру',
        },
      ],
    },
    plans: {
      title: 'Болашақ жоспарлар',
      subtitle: 'Мен келе жатқан бағыт.',
      items: [
        { title: 'Оқымды аяқтау', detail: 'Бағдарламалық инженерия бағдарламасын мықты дипломдық жобамен аяқтау.' },
        { title: 'IT саласында тәжірибе', detail: 'Өнімдік командада тәжірибе жинау, тәжірибелі инженерлерден үйрену.' },
        { title: 'Ашық кодқа үлес', detail: 'Ашық бастапқы кодты жобаларға қатысу және код портфолиосын жүргізу.' },
        { title: 'Үйрене беру', detail: 'Бұлтты технологияларды оқу және ағылшын, қазақ тілдерін жақсарту.' },
      ],
    },
    contact: {
      title: 'Байланыс',
      subtitle: 'Мен қатынасуыңыздың ең ыңғайлы жолдары. Әдетте екі күннің ішінде жауап беремін.',
      links: [
        { label: 'Эл. пошта', handle: 'name.surname@example.com', href: 'mailto:name.surname@example.com' },
        { label: 'GitHub', handle: 'github.com/your-username', href: 'https://github.com/' },
        { label: 'LinkedIn', handle: 'linkedin.com/in/your-username', href: 'https://www.linkedin.com/' },
        { label: 'Telegram', handle: '@your-username', href: 'https://telegram.org/' },
      ],
    },
    privacy: {
      title: 'Құпиялық мәлімдемесі',
      body:
        'Бұл сайт — қарапайым ашық портфолио. Мұнда жеке идентификаторлар, мекенжайлар, телефон нөмірлері, бағалар және кіру формалары жоқ, келушілердің жеке деректері жиналмайды да сақталмайды. Сілтемелер тек ашық беттерге апарады. Сұрағыңыз болса, жазуға болады — қуана жауап беремін.',
      copyright: '© 2026 Айдар Серік. Қамқорлықпен жасалған.',
    },
  },
};
