import type { Translations } from "./types";
import { companyLinks, tmkImages } from "../site";

const requisitesAddress = {
  legal: "г. Алматы, Медеуский район, ул. Елебекова, 10",
  office: "г. Алматы, ул. Елебекова, 10/1",
};

export const ru: Translations = {
  meta: {
    home: {
      title: "TMK Limited - холдинг из Алматы: недвижимость, IT, маркетинг",
      description:
        "Казахстанский холдинг TMK Limited: аренда офисов Workflow, хранение вещей Extra Space, IT-решения TMK TechnoHorizon и видеопродакшн Qaitadan.",
    },
    about: {
      title: "О холдинге TMK Limited: направления, миссия, реквизиты",
      description:
        "TMK Limited LLP - казахстанский холдинг из Алматы: чем занимаемся, миссия и ценности, компании холдинга и реквизиты ТОО.",
    },
    projects: {
      title: "Компании холдинга TMK Limited",
      description:
        "Workflow, Valar Group / Extra Space, TMK TechnoHorizon и Qaitadan Creative Partners: чем занимается каждая компания холдинга TMK Limited.",
    },
    workflow: {
      title: "Аренда офисов в Алматы - Workflow от TMK Limited",
      description:
        "Офис, сервисный офис или офис под ключ в бизнес-центрах Time Square, Venus, Koktem Towers и Koktem Grand. Подбор офиса на tmk-workflow.kz.",
    },
    valar: {
      title: "Хранение вещей в Алматы - Extra Space от Valar Group",
      description:
        "Extra Space - бренд Valar Group: личные боксы от 2 до 100 м², облачное хранение и камера хранения в Алматы. Доступ к боксам 24/7, бронь онлайн.",
    },
    technohorizon: {
      title: "TMK TechnoHorizon - IT-решения для бизнеса",
      description:
        "Сайты, платформы, мобильные приложения, автоматизация и AI для бизнеса. Кейсы: Workflow, Extra Space, FIZTEX. Компания холдинга TMK Limited.",
    },
    qaitadan: {
      title: "Qaitadan Creative Partners - видеопродакшн в Алматы",
      description:
        "Видеопроизводство полного цикла: реклама, имиджевые и документальные фильмы. Компания холдинга TMK Limited.",
    },
    contacts: {
      title: "Контакты TMK Limited - Алматы, ул. Елебекова, 10/1",
      description:
        "Телефон, e-mail, адрес офиса и реквизиты TMK Limited в Алматы. Оставьте заявку, и мы свяжемся с вами в рабочее время.",
    },
    policy: {
      title: "Политика конфиденциальности - TMK Limited",
      description:
        "Как TMK Limited собирает, использует и защищает персональные данные посетителей сайта: форма заявки, cookie и веб-аналитика.",
    },
  },
  nav: {
    home: "Главная",
    about: "О нас",
    projects: "Проекты",
    services: "Услуги",
    partners: "Партнеры",
    contacts: "Контакты",
    contactUs: "Связаться",
    menu: "Меню",
    close: "Закрыть",
    policy: "Политика конфиденциальности",
  },
  hero: {
    title: "Создаём ценность в ключевых отраслях: от недвижимости до IT",
    titleLines: ["Создаём ценность", "в ключевых отраслях:", "от недвижимости до IT"],
    subtitle:
      "TMK Limited - казахстанский холдинг: коммерческая недвижимость, IT-решения и маркетинг. Работаем в Алматы и Астане.",
    cta: "Оставить заявку",
    slideAlts: ["Офисные здания, вид снизу", "Съёмочная группа на площадке", "", "", ""],
  },
  about: {
    label: "Немного о нас",
    headingMuted: "TMK Limited — это",
    headingRest: "диверсифицированный холдинг",
    description:
      "Ведущий деятельность в различных отраслях экономики. Одним из ключевых направлений является коммерческая недвижимость, в рамках которого мы занимаемся арендой и управлением офисными и складскими площадями, обеспечивая клиентов высококачественными инфраструктурными решениями. Работаем в Алматы и Астане.",
    developLabel: "Помимо недвижимости, TMK Limited активно развивает:",
    tags: ["IT-разработка", "Цифровой маркетинг и продакшн"],
    missionLabel: "Наша миссия",
    missionText:
      "Мы создаем интегрированные решения, направленные на экономический рост, технологическое развитие и внедрение инноваций, реализуя стратегические проекты в соответствии с международными бизнес-стандартами.",
    readMore: "Читать больше о компании",
    imageAlt: "Офис TMK Limited",
  },
  directions: {
    label: "Наши услуги",
    heading: "Наши ключевые направления деятельности:",
    items: [
      {
        id: "real-estate",
        title: "Коммерческая недвижимость",
        bullets: [
          "Аренда офисов в бизнес-центрах Алматы и Астаны: офис, сервисный офис, офис под ключ - Workflow;",
          "Хранение вещей в Алматы: личные боксы, облачное хранение, камера хранения - Extra Space, бренд Valar Group.",
        ],
        brands: [
          {
            name: "Workflow",
            page: "workflow",
            external: { label: companyLinks.workflow.siteLabel, href: companyLinks.workflow.site, company: "workflow" },
          },
          {
            name: "Valar Group / Extra Space",
            page: "valar",
            external: { label: companyLinks.extraspace.siteLabel, href: companyLinks.extraspace.site, company: "extraspace" },
          },
        ],
        image: tmkImages.directions.realEstate,
        imageAlt: "Коммерческая недвижимость",
        panelSide: "left",
        panelVariant: "white",
      },
      {
        id: "it",
        title: "IT",
        bullets: [
          "Сайты, платформы, мобильные приложения, автоматизация и AI для бизнеса;",
          "Платформа и приложение Workflow для арендаторов офисов.",
        ],
        brands: [
          {
            name: "TMK TechnoHorizon",
            page: "technohorizon",
            external: {
              label: companyLinks.technohorizon.siteLabel,
              href: companyLinks.technohorizon.site,
              company: "technohorizon",
            },
          },
        ],
        image: tmkImages.directions.telecom,
        imageAlt: "IT-решения",
        panelSide: "right",
        panelVariant: "navy",
      },
      {
        id: "marketing",
        title: "Видеопродакшн",
        bullets: [
          "Полный цикл производства аудиовизуального контента;",
          "Реклама, имиджевые видео и документальные фильмы;",
          "От идеи и сценария до съёмок и постпродакшна.",
        ],
        brands: [
          {
            name: "Qaitadan Creative Partners",
            page: "qaitadan",
            external: {
              label: companyLinks.qaitadan.siteLabel,
              href: companyLinks.qaitadan.site,
              company: "qaitadan",
            },
          },
        ],
        image: tmkImages.directions.marketing,
        imageAlt: "Цифровой маркетинг и продакшн",
        panelSide: "left",
        panelVariant: "gold",
      },
    ],
  },
  partners: {
    label: "Партнеры",
    heading: "Наши партнеры",
  },
  completed: {
    label: "Завершённые проекты",
    heading: "Завершённые проекты",
    items: [
      "Streamline Logistics - грузоперевозки и складская логистика",
      "KazAgris Ventures - ферма мясного скота",
      "TM-3KI Drilling - буровые работы на твёрдых полезных ископаемых",
      "Qazconnect Telecom - интернет и цифровая связь",
      "Table 61 - кофейни в бизнес-центрах и кейтеринг",
      "Kazakhstan Grand Constructions - строительство",
      "Kaz innotech",
    ],
  },
  projectsPage: {
    label: "Проекты",
    heading: "Проекты",
    cards: [
      {
        page: "workflow",
        title: "Workflow",
        text: "Аренда офисов в бизнес-центрах Алматы и Астаны: классический офис, сервисный офис и офис под ключ.",
        image: "/images/tmk/projects/workflow.jpg",
        imageAlt: "Офис Workflow",
      },
      {
        page: "valar",
        title: "Valar Group / Extra Space",
        text: "Extra Space - бренд Valar Group: личные боксы, облачное хранение и камера хранения вещей в Алматы.",
        image: "/images/tmk/extraspace/02.jpg",
        imageAlt: "Хранение вещей Extra Space",
      },
      {
        page: "technohorizon",
        title: "TMK TechnoHorizon",
        text: "Сайты, платформы, мобильные приложения, автоматизация и AI для бизнеса. Резидент МФЦА.",
        image: "/images/tmk/directions/telecom.jpg",
        imageAlt: "IT-решения TMK TechnoHorizon",
      },
      {
        page: "qaitadan",
        title: "Qaitadan Creative Partners",
        text: "Видеопродакшн полного цикла: реклама, имиджевые видео и документальные фильмы.",
        image: "/images/tmk/directions/marketing.jpg",
        imageAlt: "Продакшн Qaitadan Creative Partners",
      },
    ],
  },
  aboutPage: {
    titleLines: ["О компании", "TMK Limited LLP"],
    mission: "Строим будущее, инвестируя в идеи, людей и компании, растущие вместе с нами",
    whatWeDo: {
      label: "Направления",
      heading: "Чем занимается холдинг",
      items: [
        [
          "Коммерческая недвижимость - аренда офисов ",
          { text: "Workflow", page: "workflow" },
          " и хранение вещей ",
          { text: "Extra Space (Valar Group)", page: "valar" },
          ".",
        ],
        ["IT - сайты, платформы, приложения и автоматизация ", { text: "TMK TechnoHorizon", page: "technohorizon" }, "."],
        [
          "Видеопродакшн - ",
          { text: "Qaitadan Creative Partners", page: "qaitadan" },
          ": реклама, имиджевые и документальные фильмы.",
        ],
        ["Работаем в Алматы и Астане."],
      ],
    },
    numbers: {
      label: "Цифры",
      heading: "В цифрах",
      items: [
        { value: "350 000+ м²", label: "под управлением" },
        { value: "100+", label: "клиентов и арендаторов" },
        { value: "100+", label: "проектов" },
        { value: "6 стран", label: "Казахстан, Узбекистан, Литва, Германия, Польша, ОАЭ" },
      ],
    },
    values: {
      label: "Ценности",
      heading: "Ценности нашей компании",
      valueWord: "Ценность",
      items: [
        { title: "Эффективность", text: "Упрощаем процессы, повышаем результат." },
        { title: "Инновации", text: "Внедряем технологии в каждый проект." },
        { title: "Клиенто-ориентированность", text: "Создаём комфорт и надёжность для партнёров." },
        { title: "Ответственность", text: "Действуем прозрачно и устойчиво." },
        { title: "Гибкость", text: "Быстро адаптируемся под задачи и рынок." },
        { title: "Команда", text: "Объединяем опыт и амбиции для общего роста." },
      ],
    },
    philosophy: {
      label: "Наша философия",
      headingBefore: "Мы строим партнёрство, основанное на ",
      headingGold: "доверии, честности",
      headingAfter: " и стремлении к общему росту.",
      text: "Каждый проект для нас — это не просто задача, а возможность совместно создать ценность, которая выдержит испытание временем. Мы глубоко погружаемся в цели клиента, становясь не подрядчиком, а союзником. Открытость, стратегическое мышление и ориентация на результат — вот как мы строим путь вперёд.",
    },
    billboardAlt: "Билборд с логотипом TMK Limited LLP",
  },
  requisites: {
    label: "Реквизиты",
    heading: "Реквизиты",
    legalName: "ТОО «TMK LIMITED LLP»",
    binLabel: "БИН",
    legalAddressLabel: "Юридический адрес",
    legalAddress: requisitesAddress.legal,
    officeLabel: "Офис",
    office: requisitesAddress.office,
  },
  contactsPage: {
    addressLine: "ул. Елебекова, 10/1, 050051",
    workflowLabel: "Workflow",
    workflowHeading: "Аренда офисов Workflow",
    instagramLabel: "Instagram",
  },
  company: {
    aboutLabel: "Немного о нас",
    aboutHeading: "О компании",
  },
  companies: {
    workflow: {
      name: "Workflow",
      intro: "Аренда офисов в бизнес-центрах Алматы и Астаны: классический офис, сервисный офис и офис под ключ.",
      heroImage: "/images/tmk/projects/workflow.jpg",
      aboutImage: "/images/tmk/projects/workflow-body.jpg",
      aboutAlt: "Офис Workflow",
      cta: { label: "Подобрать офис", href: companyLinks.workflow.site, company: "workflow" },
      aboutParagraphs: [
        "Workflow — компания, предоставляющая сервисные офисы нового поколения.",
        "В стоимость аренды включены все основные услуги: круглосуточная охрана, профессиональная уборка, техническое обслуживание (сантехника и электрика), а также доступ к полностью оборудованной кухне с кофе и чаем.",
        "Workflow — это про комфорт, гибкость и эффективную рабочую среду без лишних затрат.",
      ],
      blocks: [
        {
          label: "Наши услуги",
          heading: "Наши услуги",
          items: [
            {
              title: "Smart Office в аренду",
              text: "Арендуйте полностью готовое рабочее пространство с возможностью заезда в тот же день.",
            },
            {
              title: "Технологичное оснащение",
              text: "Смарт-замки с удалённым доступом, регулируемое освещение, современная мебель и комфортный микроклимат.",
            },
          ],
        },
        {
          label: "Форматы",
          heading: "Форматы офисов",
          items: [
            { title: "Офис", text: "Классический офис в бизнес-центре: площадь и этаж под структуру команды." },
            {
              title: "Сервисный офис",
              text: "Готовое пространство с мебелью, инфраструктурой и обслуживанием - можно заехать быстрее.",
            },
            { title: "Офис под ключ", text: "Подбор, планировка и подготовка пространства к заезду под задачи бизнеса." },
          ],
        },
      ],
      form: true,
    },
    valar: {
      name: "Valar Group / Extra Space",
      intro: "Extra Space - бренд Valar Group: сервис индивидуального и облачного хранения вещей в Алматы.",
      heroImage: "/images/tmk/projects/valar-hero.jpg",
      aboutImage: "/images/tmk/projects/valar-body.jpg",
      aboutAlt: "Хранение вещей Extra Space",
      cta: { label: "Перейти на extraspace.kz", href: companyLinks.extraspace.site, company: "extraspace" },
      aboutParagraphs: [
        "Мы предоставляем в аренду классические сторедж-румы для физических и юридических лиц, а также облачное хранение с удалённым управлением и доставкой «по запросу».",
      ],
      blocks: [
        {
          label: "Наши услуги",
          heading: "Форматы хранения",
          items: [
            { title: "Индивидуальное хранение", text: "Личный бокс с самостоятельным доступом 24/7." },
            { title: "Облачное хранение", text: "Хранение без аренды отдельного бокса: вещи выдаются по запросу." },
            { title: "Камера хранения", text: "Чемоданы, сумки и небольшие вещи на срок от 1 дня до 2 недель." },
          ],
          note: "Боксы от 2 до 100 м², контроль температуры и влажности, видеонаблюдение, бронирование онлайн.",
        },
      ],
      form: false,
    },
    technohorizon: {
      name: "TMK TechnoHorizon",
      intro:
        "Сайты, платформы, мобильные приложения, автоматизация и AI под задачи бизнеса. Резидент Международного финансового центра «Астана» (МФЦА).",
      heroImage: "/images/tmk/projects/technohorizon-hero.jpg",
      aboutImage: "/images/tmk/projects/technohorizon-body.jpg",
      aboutAlt: "Команда TMK TechnoHorizon",
      cta: { label: "Сайт TMK TechnoHorizon", href: companyLinks.technohorizon.site, company: "technohorizon" },
      aboutParagraphs: [
        "Мы создаём технологичные продукты, направленные на автоматизацию процессов, повышение операционной эффективности и прозрачность управления. Наши решения адаптированы под потребности современного бизнеса и интегрируются в существующие экосистемы предприятий.",
        "Фокус TMK TechnoHorizon — на практичных, масштабируемых и гибких IT-проектах, которые упрощают управление пространством, ресурсами и логистическими потоками.",
      ],
      blocks: [
        {
          label: "Наши преимущества",
          heading: "Наши преимущества",
          items: [
            { title: "Инновации", text: "Умные IT решения для вашего офиса и склада." },
            { title: "Уникальность", text: "Программное обеспечение для управления вашим офисом и складом." },
            { title: "Участники МФЦА", text: "Компания является участником Международного финансового центра Астана." },
          ],
        },
        {
          label: "Услуги",
          heading: "Услуги",
          items: [
            {
              title: "Digital-аудит",
              text: "Находим, где digital теряет клиентов и эффективность, и что менять в первую очередь.",
            },
            {
              title: "Разработка digital-продуктов",
              text: "Сайты, платформы и приложения для привлечения и обслуживания клиентов.",
            },
            {
              title: "Интеграции и автоматизация",
              text: "Связываем сервисы, данные и процессы в одну систему, чтобы убрать ручную работу.",
            },
            { title: "AI-решения", text: "Встраиваем AI в процессы, где он снимает рутину и ускоряет работу команды." },
          ],
        },
        {
          label: "Кейсы",
          heading: "Кейсы",
          items: [
            {
              title: "Workflow",
              text: "Платформа и приложение для сервисных заявок: обработка одной заявки сократилась с 30 до 5 минут.",
            },
            {
              title: "Extra Space",
              text: "Сайт и карта складов связаны с CRM, оплатой и электронным документооборотом: 5-6 онлайн-заявок в день вместо 2-3, доля необработанных заявок снизилась с 5% до 1%.",
            },
            { title: "FIZTEX", text: "Платформа для школы: до 50% меньше рутины у преподавателей." },
          ],
          note: "Также среди проектов: Narxoz Business School, Oi-Qaragai.",
        },
      ],
      form: true,
    },
    qaitadan: {
      name: "Qaitadan Creative Partners",
      intro: "Полный цикл производства аудиовизуального контента: реклама, имиджевые видео и документальные фильмы.",
      heroImage: "/images/tmk/projects/qaitadan-hero.png",
      aboutImage: "/images/tmk/projects/qaitadan-body.jpg",
      aboutAlt: "Съёмка Qaitadan Creative Partners",
      cta: { label: "Сайт Qaitadan", href: companyLinks.qaitadan.site, company: "qaitadan" },
      aboutParagraphs: [
        "Qaitadan - продакшн-студия полного цикла в Алматы. Снимаем рекламу, имиджевые видео и документальные фильмы на стыке стратегических задач бизнеса и авторского видения.",
      ],
      stats: [
        { value: "более 100", label: "Клиентов" },
        { value: "Алматы", label: "Казахстан" },
        { value: "Полный цикл", label: "от идеи до постпродакшна" },
      ],
      blocks: [
        {
          label: "Наши услуги",
          heading: "Наши услуги",
          items: [
            {
              title: "Идея и стратегия",
              text: "Анализ бизнеса и аудитории, идея, драматургия и визуальный язык проекта.",
            },
            {
              title: "Производство",
              text: "Бюджет и сроки, команда, локации, кастинг и съёмки с продюсерским сопровождением.",
            },
            {
              title: "Постпродакшн",
              text: "Монтаж, графика, цветокоррекция, звук и передача готовых материалов.",
            },
          ],
        },
      ],
      form: true,
    },
  },
  workflow: {
    offices: {
      label: "Адреса",
      heading: "Адреса",
      classLabel: "Класс",
      visualization: "визуализация",
      siteLink: "Подробнее на tmk-workflow.kz",
      callLink: "Позвонить в Workflow",
      openGallery: "Смотреть фото",
      photoBy: "Фото",
      photos: "фото",
      prev: "Предыдущее фото",
      next: "Следующее фото",
    },
    app: {
      label: "Приложение",
      heading: "Приложение для арендаторов",
      text: "В приложении Workflow сотрудники компаний-арендаторов бронируют переговорные, оставляют заявки на клининг и обслуживание, управляют светом и другими устройствами в офисе (где это подключено) и задают вопросы ИИ-чату. Доступ выдаёт администратор компании.",
      appStore: "App Store",
      developedBy: ["Приложение разработала ", { text: "TMK TechnoHorizon", page: "technohorizon" }],
    },
    contact: {
      label: "Контакты",
      heading: "Связаться с Workflow",
      phoneLabel: "Телефон",
      instagramLabel: "Instagram",
    },
  },
  extraspacePhotos: {
    label: "Фото",
    heading: "Фото склада Extra Space",
  },
  qaitadanWorks: {
    heading: "Работы",
    subtitle: "Рекламные и имиджевые проекты для брендов, которые конкурируют качеством",
    moreLabel: "Больше работ на Vimeo",
    items: {
      kolesa: {
        title: "Kolesa.kz",
        caption: "30 лет",
        alt: "Kolesa.kz, 30 лет - видео Qaitadan",
      },
      krisha: {
        title: "Krisha.kz",
        caption: "30 лет",
        alt: "Krisha.kz, 30 лет - видео Qaitadan",
      },
      "tabys-pro": {
        title: "Tabys Pro",
        caption: "",
        alt: "Tabys Pro - видео Qaitadan",
      },
      "esentai-mall": {
        title: "Esentai Mall",
        caption: "",
        alt: "Esentai Mall - видео Qaitadan",
      },
    },
  },
  contact: {
    title: "Оставьте заявку",
    description: "Заполните свои данные и мы свяжемся с Вами для уточнения всех деталей.",
    addressLabel: "Адрес",
    addressLine1: "Казахстан, г. Алматы,",
    addressLine2: "ул. Елебекова, 10/1",
    hoursLabel: "График работы",
    hoursTime: "9:00 - 18:00",
    hoursDays: "Будние (Пн-Пт)",
    mapTitle: "Карта Алматы",
    altContact: "Либо свяжитесь с нами любым удобным для Вас способом:",
    footerContact: "Свяжитесь с нами",
    form: {
      name: "Ваше имя",
      company: "Название компании",
      email: "Введите E-mail",
      message: "Опишите свой запрос",
      submit: "Отправить заявку",
      privacyPrefix: "Я согласен с условиями",
      privacyLink: "Политики Конфиденциальности",
      success: "Заявка отправлена. Мы свяжемся с вами в ближайшее время.",
      error: "Не удалось отправить заявку. Попробуйте позже.",
      rateLimit: "Слишком много попыток. Подождите минуту и попробуйте снова.",
      invalidPhone: "Введите полный номер телефона (10 цифр).",
    },
  },
  footer: {
    privacy: "Политика конфиденциальности",
    backHome: "На главную",
    hoursLabel: "Рабочие часы",
    cookieSettings: "Настройки cookie",
  },
  cookie: {
    label: "Согласие на cookie",
    textBefore:
      "Мы используем cookie и сервисы аналитики (Яндекс Метрика и Google Analytics), чтобы понимать, как посетители пользуются сайтом. Подробнее - в ",
    linkText: "Политике конфиденциальности",
    textAfter: ".",
    accept: "Принять",
    decline: "Отклонить",
  },
  notFound: {
    title: "Страница не найдена",
    text: "Запрашиваемая страница не существует или была перемещена.",
    back: "На главную",
  },
};
