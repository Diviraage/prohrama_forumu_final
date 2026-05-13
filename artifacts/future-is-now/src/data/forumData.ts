export const PROFILES = [
  {
    id: "arch",
    number: 1,
    emoji: "🏛️",
    title: "Архітектура і дизайн",
    color: "#F07070",
    bgColor: "#FFF0F0",
    description:
      "Просторове мислення, візуальна творчість, форма та функція. Для тих, хто бачить світ через призму краси та конструкції.",
    activities: [
      "Зустріч з KAI (НАУ)",
      "Майстер-класи з архітектурного дизайну",
      "Огляд портфоліо",
      "Майстер-клас від викладачів ЛІКО-ШКОЛИ (Світлана Бондар, Ірина Петрик, Олеся Терешина)",
    ],
    universities: ["KAI (НАУ)"],
    universityNote: null,
    dot: "#EF233C",
  },
  {
    id: "econ",
    number: 2,
    emoji: "📊",
    title: "Економіка, бізнес та менеджмент",
    color: "#F4A623",
    bgColor: "#FFF8ED",
    description:
      "Ринки, стратегії, підприємництво та управління. Для тих, хто хоче розуміти, як влаштований бізнес, керувати командами та створювати цінність.",
    activities: [
      "Зустріч з KSE",
      "Зустріч з NAM",
      "Бізнес-кейси",
      "Зустрічі з підприємцями",
      "Соціально відповідальний бізнес",
      "Проєктний менеджмент (УСС)",
    ],
    universities: ["KSE", "NAM"],
    universityNote: null,
    dot: "#FF8C42",
  },
  {
    id: "it",
    number: 3,
    emoji: "💻",
    title: "IT",
    color: "#2A9D8F",
    bgColor: "#F0FDFB",
    description:
      "Код, алгоритми, продукти. Для тих, хто хоче будувати цифрове майбутнє та розуміти мову машин.",
    activities: [
      "Зустріч з AUK",
      "Хакатон",
      "Воркшоп з програмування",
      "Презентація ведення власного бізнесу від ІТ-спеціалістів ЛІКО ШКОЛИ (Павло Волкотруб, Сергій Літвінов)",
    ],
    universities: ["AUK"],
    universityNote: null,
    dot: "#06D6A0",
  },
  {
    id: "bio",
    number: 4,
    emoji: "🌿",
    title: "Біологія і технології",
    color: "#2D5E3C",
    bgColor: "#F0FDF4",
    description:
      "Природні системи, наукові дослідження, біотехнології. Для тих, хто цікавиться живим світом та сучасною наукою.",
    activities: [
      "Зустріч з КНУ",
      "Природничі майстер-класи",
      "Науковий квест",
      "Лабораторія досвіду",
    ],
    universities: ["КНУ"],
    universityNote: null,
    dot: "#22C55E",
  },
];

export type Stage = "all" | "1" | "2" | "3";

export const STAGES = [
  { id: "all" as Stage, label: "Всі" },
  { id: "1" as Stage, label: "Усвідомлюй і проєктуй" },
  { id: "2" as Stage, label: "Усвідомлюй та дій" },
  { id: "3" as Stage, label: "Дій" },
];

export interface Speaker {
  name: string;
  role: string;
  topic?: string;
  cabinet?: string;
}

export interface Org {
  name: string;
  role: string;
  topic?: string;
  cabinet?: string;
}

export interface Activity {
  id: string;
  emoji: string;
  time: string;
  timeEnd: string;
  title: string;
  description: string;
  location: string;
  bullets: string[];
  speakers?: Speaker[];
  orgs?: Org[];
  mapColor: string;
  mapTextColor: string;
  profileDots: string[];
  stage: Stage;
  isParentTrack?: boolean;
}

export const DETAIL_ACTIVITY_IDS = [
  "testing",
  "universities",
  "liko-profiles",
  "lab",
  "social-business",
  "parent-track",
  "alla-session",
  "ual-game",
];

export const ACTIVITIES: Activity[] = [
  /* ───── ВІДКРИТТЯ ───── */
  {
    id: "opening",
    emoji: "🌳",
    time: "10:00",
    timeEnd: "10:45",
    title: "Урочисте відкриття, знайомство зі спікерами та програмою",
    description: "Урочисте відкриття форуму, презентація програми та знайомство з усіма спікерами й організаторами.",
    location: "Атріум",
    bullets: ["Привітання від організаторів", "Презентація програми форуму", "Знайомство з експертами та спікерами"],
    mapColor: "#7B5EA7",
    mapTextColor: "white",
    profileDots: ["#EF233C", "#FF8C42", "#06D6A0", "#22C55E", "#818CF8"],
    stage: "1",
  },

  /* ───── БЛОК 1 ───── */
  {
    id: "testing",
    emoji: "📝",
    time: "10:45",
    timeEnd: "11:15",
    title: "Профорієнтаційне тестування та визначення психологічного профілю",
    description:
      "Профорієнтаційне тестування у Атріумі допомагає визначити сильні сторони та схильності. Додатково — визначення психологічного профілю особистості у каб. 123.",
    location: "Атріум · каб. 123",
    bullets: [
      "Профорієнтаційний тест (Атріум)",
      "Визначення психологічного профілю особистості (каб. 123)",
      "Після — перехід до університету свого профілю",
    ],
    mapColor: "#9B5DE5",
    mapTextColor: "white",
    profileDots: ["#EF233C", "#FF8C42", "#06D6A0", "#22C55E", "#818CF8"],
    stage: "1",
  },
  {
    id: "universities",
    emoji: "🏫",
    time: "10:45",
    timeEnd: "12:20",
    title: "Знайомство з університетами",
    description: "Знайомство з університетами та освітніми напрямками ЛІКО-школи по профілях на 1 та 2 поверсі.",
    location: "каб. 017, 112, 113, 216, 217",
    bullets: [
      "KAI (НАУ) — Архітектура і дизайн (каб. 017)",
      "КНУ — Біологія і технології (каб. 112)",
      "НУБіП — Біологія і технології (каб. 113)",
      "KSE · NAM — Економіка і Менеджмент (каб. 216)",
      "AUK+EPAM — IT (каб. 217)",
    ],
    mapColor: "#2D5E3C",
    mapTextColor: "white",
    profileDots: ["#EF233C", "#FF8C42", "#06D6A0", "#22C55E", "#818CF8"],
    stage: "1",
  },

  /* ───── БЛОК 2 ───── */
  {
    id: "liko-profiles",
    emoji: "🎓",
    time: "11:15",
    timeEnd: "12:20",
    title: "Знайомство з профілями ЛІКО-ШКОЛИ",
    description:
      "Дізнайся про навчальні профілі ЛІКО-ШКОЛИ від власних викладачів та ІТ-спеціалістів школи. Архітектурний майстер-клас та презентація ведення власного бізнесу від ІТ-фахівців.",
    location: "каб. 017, 022",
    bullets: [],
    speakers: [
      { name: "Світлана Бондар", role: "Архітектура ЛІКО · Майстер-клас від викладачів", cabinet: "017" },
      { name: "Ірина Петрик", role: "Архітектура ЛІКО · Майстер-клас від викладачів", cabinet: "017" },
      { name: "Олеся Терешина", role: "Архітектура ЛІКО · Майстер-клас від викладачів", cabinet: "017" },
      { name: "Павло Волкотруб", role: "ІТ ЛІКО · Презентація ведення власного бізнесу", cabinet: "022" },
      { name: "Сергій Літвінов", role: "ІТ ЛІКО · Презентація ведення власного бізнесу", cabinet: "022" },
    ],
    mapColor: "#7C3AED",
    mapTextColor: "white",
    profileDots: ["#EF233C", "#06D6A0"],
    stage: "2",
  },
  {
    id: "lab",
    emoji: "🔬",
    time: "11:15",
    timeEnd: "12:20",
    title: "Лабораторія досвіду",
    description: "Активні паралельні сесії де теорія стає практикою. Зустрічі з особистими експертами та молодіжними організаціями й бізнесами.",
    location: "Кабінети 1–2 поверх",
    bullets: [],
    speakers: [
      { name: "Домініка Іванова-Бекар", role: "кар'єрний консультант", topic: "Перша робота: особливості працевлаштування молоді", cabinet: "213" },
      { name: "Андрій Ємець", role: "спортивний тренер", topic: "Work-life balance зі спортом", cabinet: "114" },
      { name: "Мороз Віра", role: "CEO бізнесу", cabinet: "223" },
      { name: "Корнієченко Тарас", role: "CEO бізнесу", cabinet: "223" },
      { name: "Леся Романенко", role: "CEO бізнесу", cabinet: "219" },
    ],
    orgs: [
      { name: "uBoost", role: "менторство стартап-проєктів", cabinet: "206" },
      { name: "ЕЛІНА-ТУР", role: "Знайомство з туристичною галуззю", cabinet: "108" },
      { name: "УСС", role: "проєктний менеджмент", cabinet: "123" },
      { name: "DEC", role: "", cabinet: "212" },
      { name: "Klychko Foundation", role: "можливості для молоді", cabinet: "212" },
    ],
    mapColor: "#F07070",
    mapTextColor: "white",
    profileDots: ["#EF233C", "#FF8C42", "#06D6A0", "#22C55E", "#818CF8"],
    stage: "2",
  },
  {
    id: "social-business",
    emoji: "🤝",
    time: "11:15",
    timeEnd: "12:20",
    title: "Соціально відповідальний бізнес",
    description: "Зустрічі з підприємцями, що будують бізнес з місією. Реабілітація ветеранів та підтримка тих, хто захищає Україну.",
    location: "каб. 016, 101",
    bullets: [],
    speakers: [
      {
        name: "Лукʼянець Олеся",
        role: "Global Team Management, навчання для ветеранів",
        topic: "Воркшоп по створенню стартапу",
        cabinet: "016",
      },
      {
        name: "Іван Костюк",
        role: "Волонтерський проєкт з реабілітації ветеранів",
        topic: "Збір донатів для реабілітації ветеранів, Тактична медицина",
        cabinet: "101",
      },
    ],
    mapColor: "#E91E8C",
    mapTextColor: "white",
    profileDots: ["#FF8C42", "#818CF8"],
    stage: "2",
  },
  {
    id: "parent-track",
    emoji: "👨‍👩‍👧",
    time: "11:15",
    timeEnd: "12:20",
    title: "Батьківська лінійка",
    description:
      "Дві сесії по 30 хвилин — спершу обираєш одну, потім іншу. Зустрічі з психологами ЛІКО-школи. Підготовка до усвідомленого вибору разом із дитиною.",
    location: "каб. 207, 210",
    bullets: [
      "Психологічні ресурси для батьків",
      "Як підтримати підлітка без тиску",
      "Відкриті запитання від батьків",
      "Конкретні рекомендації для сім'ї",
    ],
    speakers: [
      {
        name: "Георгій Хубян",
        role: "психолог LIKO SCHOOL",
        topic: "«Особистість у CV: ваша невидима перевага»",
        cabinet: "210",
      },
      {
        name: "Юлія Панчук",
        role: "психолог LIKO SCHOOL",
        topic: "«Як зберегти себе і підтримати старшокласника/цю у період вибору»",
        cabinet: "207",
      },
    ],
    mapColor: "#4C9BE8",
    mapTextColor: "white",
    profileDots: [],
    stage: "2",
    isParentTrack: true,
  },
  {
    id: "lunch",
    emoji: "🍽️",
    time: "12:30",
    timeEnd: "13:10",
    title: "Обідня перерва",
    description: "Час для переведення духу, неформального спілкування та обговорення вражень від першої половини дня.",
    location: "Їдальня",
    bullets: ["Вільне спілкування", "Неформальні розмови з наставниками", "Перезавантаження енергії"],
    mapColor: "#48BFD3",
    mapTextColor: "white",
    profileDots: [],
    stage: "2",
  },

  /* ───── ДІЙ ───── */
  {
    id: "alla-session",
    emoji: "🌟",
    time: "13:20",
    timeEnd: "15:30",
    title: "Командні ігри · Алла Годлевська",
    description: "Інтерактивна стратегічна сесія та міні-лекція про усвідомлений вибір без страху.",
    location: "HUB",
    bullets: [
      "Стратегічна сесія «Майбутнє: чесно про вибір»",
      "Міні-лекція «Вибір без гарантій: як не боятися майбутнього»",
    ],
    speakers: [{ name: "Алла Годлевська", role: "фасилітатор командних ігор" }],
    mapColor: "#F4A623",
    mapTextColor: "white",
    profileDots: ["#EF233C", "#FF8C42", "#06D6A0", "#22C55E", "#818CF8"],
    stage: "3",
  },
  {
    id: "ual-game",
    emoji: "🏛️",
    time: "13:20",
    timeEnd: "15:30",
    title: "«Держатворець» — симуляційна гра про громадянську свідомість",
    description: "Симуляційна гра від Української академії лідерства: прийняття державних рішень та командна взаємодія.",
    location: "Атріум",
    bullets: [
      "Симуляція прийняття державних рішень",
      "Командна взаємодія та лідерство",
      "Громадянська свідомість та відповідальність",
    ],
    orgs: [{ name: "УАЛ", role: "Українська академія лідерства · організатор" }],
    mapColor: "#C0392B",
    mapTextColor: "white",
    profileDots: ["#EF233C", "#818CF8"],
    stage: "3",
  },
];

export const PARENT_TRACK: { time: string; timeEnd: string; emoji: string; title: string; bullets: string[] }[] = [
  {
    time: "11:15",
    timeEnd: "11:45",
    emoji: "🧑‍👩‍👧",
    title: "Ресурси для батьків",
    bullets: ["Психологічні ресурси", "Як підтримати підлітка без тиску", "Інструменти для розмови про майбутнє"],
  },
  {
    time: "11:50",
    timeEnd: "12:20",
    emoji: "💬",
    title: "Q&A з психологами",
    bullets: ["Відкриті запитання від батьків", "Відповіді практикуючих психологів", "Конкретні рекомендації"],
  },
];

export const UNIVERSITIES = [
  { id: "kai", emoji: "🏛️", short: "KAI", full: "Київський авіаційний інститут (НАУ)", color: "#C0392B", profileDot: "#EF233C", profileLabel: "Архітектура і дизайн", badge: "Архітектура" },
  { id: "knu", emoji: "🌿", short: "КНУ", full: "Київський національний університет ім. Шевченка", color: "#2D5E3C", profileDot: "#22C55E", profileLabel: "Біологія і технології", badge: "Біологія і технології" },
  { id: "kse", emoji: "📈", short: "KSE", full: "Київська школа економіки", color: "#2E4A7C", profileDot: "#FF8C42", profileLabel: "Економіка і бізнес", badge: "Економіка" },
  { id: "auk", emoji: "💻", short: "AUK", full: "Американський Університет в Києві", color: "#1E7A6E", profileDot: "#06D6A0", profileLabel: "IT", badge: "IT" },
  { id: "nam", emoji: "📋", short: "NAM", full: "Національна академія менеджменту", color: "#4338CA", profileDot: "#818CF8", profileLabel: "Менеджмент", badge: "Менеджмент" },
  { id: "nubip", emoji: "🌾", short: "НУБіП", full: "Національний університет біоресурсів і природокористування України", color: "#1A5E20", profileDot: "#22C55E", profileLabel: "Біологія і технології", badge: "Біологія і технології" },
];

export interface ScheduleBlockItem {
  time: string;
  title: string;
  location: string;
  emoji: string;
  isTrack?: boolean;
  activityId?: string;
  subItems?: string[];
}

export const OPENING_EVENT = {
  time: "10:00–10:45",
  title: "Урочисте відкриття, знайомство зі спікерами та програмою",
  location: "Атріум",
  emoji: "🌳",
};

export const LUNCH_EVENT = {
  time: "12:30–13:10",
  title: "Обідня перерва",
  location: "Їдальня",
  emoji: "🍽️",
};

export const REFLECTION_EVENT = {
  time: "15:30–16:00",
  title: "Підсумки і вдячність",
  location: "Атріум",
  emoji: "✨",
};

export const SCHEDULE_BLOCKS: {
  stage: Stage;
  stageLabel: string;
  stageColor: string;
  description?: string;
  preNote?: string;
  organizer?: { name: string; full: string; location: string };
  items: ScheduleBlockItem[];
}[] = [
  {
    stage: "1",
    stageLabel: "Усвідомлюй і проєктуй",
    stageColor: "#7C3AED",
    description:
      "Наші експерти представлять програми у 3 часових слотах. Зустрічі з кар'єрними консультантами та психологами. Знайомство з університетами та освітніми напрямками ЛІКО-школи. Заплануй і обери.",
    items: [
      {
        time: "10:45–11:15",
        title: "Профорієнтаційне тестування та визначення психологічного профілю",
        location: "Атріум · каб. 123",
        emoji: "📝",
        activityId: "testing",
      },
      {
        time: "10:45–12:20",
        title: "Знайомство з університетами",
        location: "каб. 017, 112, 113, 216, 217",
        emoji: "🏫",
        isTrack: true,
        activityId: "universities",
      },
      {
        time: "10:45–11:50",
        title: "«Перша робота — особливості працевлаштування молоді»",
        location: "каб. 213",
        emoji: "💼",
        subItems: [
          "soft skills VS hard skills",
          "Посади для підлітків без досвіду роботи",
          "Канали пошуку роботи та перший досвід",
        ],
      },
    ],
  },
  {
    stage: "2",
    stageLabel: "Усвідомлюй та дій",
    stageColor: "#06B6D4",
    preNote: "Кадрові інтерв'ю, знайомство з бізнесами та освітніми консультантами",
    items: [
      {
        time: "11:15–12:20",
        title: "Батьківська лінійка",
        location: "каб. 207, 210",
        emoji: "👨‍👩‍👧",
        isTrack: true,
        activityId: "parent-track",
      },
      {
        time: "11:15–12:20",
        title: "Лабораторія досвіду",
        location: "Кабінети 1–2 пов.",
        emoji: "🔬",
        isTrack: true,
        activityId: "lab",
      },
      {
        time: "11:15–12:20",
        title: "Соціально відповідальний бізнес",
        location: "каб. 016, 101",
        emoji: "🤝",
        isTrack: true,
        activityId: "social-business",
      },
      {
        time: "11:15–12:20",
        title: "Знайомство з профілями ЛІКО-ШКОЛИ",
        location: "каб. 017, 022",
        emoji: "🎓",
        isTrack: true,
        activityId: "liko-profiles",
      },
    ],
  },
  {
    stage: "3",
    stageLabel: "Дій",
    stageColor: "#E91E8C",
    organizer: { name: "УАЛ", full: "Українська академія лідерства", location: "HUB + Атріум" },
    items: [
      {
        time: "13:20–15:30",
        title: "Командні ігри · Алла Годлевська",
        location: "HUB",
        emoji: "🌟",
        activityId: "alla-session",
        subItems: [
          "Стратегічна сесія «Майбутнє: чесно про вибір»",
          "Міні-лекція «Вибір без гарантій: як не боятися майбутнього»",
        ],
      },
      {
        time: "13:20–15:30",
        title: "«Держатворець» — симуляційна гра про громадянську свідомість (УАЛ)",
        location: "Атріум",
        emoji: "🏛️",
        activityId: "ual-game",
      },
    ],
  },
];

export interface FloorRoom {
  floor: 1 | 2;
  cabinet: string;
  label: string;
  participants: string[];
  color: string;
  time: string;
}

export const FLOOR_ROOMS: FloorRoom[] = [
  /* ── Поверх 1 (Атріум, HUB, каб. 0xx та 1xx) ── */
  { floor: 1, cabinet: "Атріум", label: "Відкриття · Держатворець (УАЛ)", participants: [], color: "#7B5EA7", time: "10:00–10:45 · 13:20–15:30" },
  { floor: 1, cabinet: "HUB", label: "Командні ігри · Алла Годлевська", participants: ["Алла Годлевська"], color: "#F4A623", time: "13:20–15:30" },
  { floor: 1, cabinet: "016", label: "Соц. відп. бізнес", participants: ["Лукʼянець Олеся"], color: "#E91E8C", time: "11:15–12:20" },
  { floor: 1, cabinet: "017", label: "KAI · Архітектура ЛІКО", participants: ["С. Бондар", "І. Петрик", "О. Терешина"], color: "#C0392B", time: "10:45–12:20" },
  { floor: 1, cabinet: "022", label: "ІТ профіль ЛІКО ШКОЛИ", participants: ["П. Волкотруб", "С. Літвінов"], color: "#2A9D8F", time: "11:15–12:20" },
  { floor: 1, cabinet: "101", label: "Реабілітація ветеранів", participants: ["Іван Костюк"], color: "#E91E8C", time: "11:15–12:20" },
  { floor: 1, cabinet: "108", label: "ЕЛІНА-ТУР · Туристична галузь", participants: [], color: "#F07070", time: "11:15–12:20" },
  { floor: 1, cabinet: "112", label: "КНУ · Біологія і технології", participants: [], color: "#2D5E3C", time: "10:45–12:20" },
  { floor: 1, cabinet: "113", label: "НУБіП · Біологія і технології", participants: [], color: "#1A5E20", time: "10:45–12:20" },
  { floor: 1, cabinet: "114", label: "Андрій Ємець · Work-life balance", participants: ["Андрій Ємець"], color: "#F07070", time: "11:15–12:20" },
  { floor: 1, cabinet: "123", label: "Профорієнтаційне тестування · УСС", participants: [], color: "#9B5DE5", time: "10:45–12:20" },
  /* ── Поверх 2 (каб. 2xx) ── */
  { floor: 2, cabinet: "206", label: "uBoost · Менторство стартапів", participants: [], color: "#F07070", time: "11:15–12:20" },
  { floor: 2, cabinet: "207", label: "Батьківська лінійка · Психолог", participants: ["Юлія Панчук"], color: "#4C9BE8", time: "11:15–12:20" },
  { floor: 2, cabinet: "210", label: "Батьківська лінійка · Психолог", participants: ["Георгій Хубян"], color: "#8B5CF6", time: "11:15–12:20" },
  { floor: 2, cabinet: "212", label: "DEC · Klychko Foundation", participants: [], color: "#F07070", time: "11:15–12:20" },
  { floor: 2, cabinet: "213", label: "Домініка Іванова-Бекар · Перша робота", participants: ["Домініка Іванова-Бекар"], color: "#F07070", time: "10:45–12:20" },
  { floor: 2, cabinet: "216", label: "KSE · NAM · Економіка і Менеджмент", participants: [], color: "#2E4A7C", time: "10:45–12:20" },
  { floor: 2, cabinet: "217", label: "AUK+EPAM · IT", participants: [], color: "#1E7A6E", time: "10:45–12:20" },
  { floor: 2, cabinet: "219", label: "Леся Романенко · CEO бізнесу", participants: ["Леся Романенко"], color: "#F07070", time: "11:15–12:20" },
  { floor: 2, cabinet: "223", label: "Мороз Віра · Корнієченко Тарас · CEO", participants: ["Мороз Віра", "Корнієченко Тарас"], color: "#F07070", time: "11:15–12:20" },
];

export const TREE_NODES = [
  { emoji: "🌳", label: "Відкриття", subtitle: "10:00–10:45", desc: "Знайомство зі спікерами та програмою" },
  { emoji: "💡", label: "Усвідомлюй і проєктуй", subtitle: "10:45–12:20", desc: "Тести, психологи, університети, Перша робота" },
  { emoji: "⚡", label: "Усвідомлюй та дій", subtitle: "11:15–12:20", desc: "Лабораторія, Соц. бізнес, Батьківська лінійка" },
  { emoji: "🚀", label: "Дій", subtitle: "13:20–15:30", desc: "Командні ігри та симуляційна гра (УАЛ)" },
  { emoji: "🎯", label: "Підсумки і вдячність", subtitle: "15:30–16:00", desc: "Вдячність учасникам та спікерам, план на майбутнє" },
  { emoji: "🏫", label: "Університети", subtitle: "6 партнерів", desc: "KAI · КНУ · KSE · AUK · NAM · НУБіП" },
];

export const JOURNEY_STEPS = [
  { emoji: "🚶", label: "Прихід" },
  { emoji: "🌳", label: "Відкриття" },
  { emoji: "📝", label: "Тестування" },
  { emoji: "🏫", label: "Університети" },
  { emoji: "🔬", label: "Лабораторія" },
  { emoji: "🤝", label: "Соц. бізнес" },
  { emoji: "🍽️", label: "Обід" },
  { emoji: "🎮", label: "Ігри" },
  { emoji: "✨", label: "Підсумки" },
];

export const METRICS = [
  { value: "6", unit: "ГОДИН", desc: "Від 10:00 до 16:00" },
  { value: "20+", unit: "АКТИВНОСТЕЙ", desc: "Від відкриття до підсумків" },
  { value: "4", unit: "ПРОФІЛІ", desc: "Архітектура · Економіка · IT · Біологія" },
  { value: "6", unit: "УНІВЕРСИТЕТИ", desc: "KAI · КНУ · KSE · AUK · NAM · НУБіП" },
  { value: "2", unit: "ПОВЕРХИ", desc: "Активності (1 пов.) та університети (2 пов.)" },
  { value: "100+", unit: "УЧАСНИКІВ", desc: "Старшокласники, батьки, партнери" },
];
