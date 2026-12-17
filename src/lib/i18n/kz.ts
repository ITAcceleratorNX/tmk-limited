import type { Translations } from "./types";
import { companyLinks, tmkImages } from "../site";

/** DRAFT translation — final KZ texts come from the SEO specialist after the RU version is approved. */
export const kz: Translations = {
  meta: {
    home: {
      title: "TMK Limited - Алматы холдингі: жылжымайтын мүлік, IT, маркетинг",
      description:
        "Қазақстандық TMK Limited холдингі: Workflow кеңселерін жалға беру, Extra Space заттарды сақтау, TMK TechnoHorizon IT-шешімдері және Qaitadan видеопродакшны.",
    },
    about: {
      title: "TMK Limited холдингі туралы: бағыттар, миссия, деректемелер",
      description:
        "TMK Limited LLP - Алматыдағы қазақстандық холдинг: қызмет бағыттары, миссия мен құндылықтар, холдинг компаниялары және ЖШС деректемелері.",
    },
    projects: {
      title: "TMK Limited холдингінің компаниялары",
      description:
        "Workflow, Valar Group / Extra Space, TMK TechnoHorizon және Qaitadan Creative Partners: TMK Limited холдингінің әр компаниясы немен айналысады.",
    },
    workflow: {
      title: "Алматыда кеңсе жалға алу - TMK Limited-тің Workflow",
      description:
        "Time Square, Venus, Koktem Towers және Koktem Grand бизнес-орталықтарында кеңсе, сервистік кеңсе немесе дайын кеңсе. Кеңсе таңдау - tmk-workflow.kz.",
    },
    valar: {
      title: "Алматыда заттарды сақтау - Valar Group-тың Extra Space",
      description:
        "Extra Space - Valar Group бренді: Алматыда 2-ден 100 м²-ге дейінгі жеке бокстар, бұлтты сақтау және сақтау камерасы. Бокстарға 24/7 қолжетімділік, онлайн брондау.",
    },
    technohorizon: {
      title: "TMK TechnoHorizon - бизнеске арналған IT-шешімдер",
      description:
        "Бизнеске арналған сайттар, платформалар, мобильді қосымшалар, автоматтандыру және AI. Кейстер: Workflow, Extra Space, FIZTEX. TMK Limited компаниясы.",
    },
    qaitadan: {
      title: "Qaitadan Creative Partners - Алматыдағы видеопродакшн",
      description:
        "Толық циклді видео өндірісі: жарнама, имидждік және деректі фильмдер. TMK Limited холдингінің компаниясы.",
    },
    contacts: {
      title: "TMK Limited байланыстары - Алматы, Елебеков к-сі, 10/1",
      description:
        "TMK Limited-тің Алматыдағы телефоны, e-mail, кеңсе мекенжайы және деректемелері. Өтінім қалдырыңыз, жұмыс уақытында хабарласамыз.",
    },
    policy: {
      title: "Құпиялылық саясаты - TMK Limited",
      description:
        "TMK Limited сайт келушілерінің дербес деректерін қалай жинайды, пайдаланады және қорғайды: өтінім формасы, cookie және веб-аналитика.",
    },
  },
  nav: {
    home: "Басты",
    about: "Біз туралы",
    projects: "Жобалар",
    services: "Қызметтер",
    partners: "Серіктестер",
    contacts: "Байланыс",
    contactUs: "Хабарласу",
    menu: "Мәзір",
    close: "Жабу",
    policy: "Құпиялылық саясаты",
  },
  hero: {
    title: "Негізгі салаларда құн жасаймыз: жылжымайтын мүліктен IT-ге дейін",
    titleLines: ["Негізгі салаларда", "құн жасаймыз:", "мүліктен IT-ге дейін"],
    subtitle:
      "TMK Limited - қазақстандық холдинг: коммерциялық жылжымайтын мүлік, IT-шешімдер және маркетинг. Алматы мен Астанада жұмыс істейміз.",
    cta: "Өтінім қалдыру",
    slideAlts: ["Кеңсе ғимараттары, төменнен көрініс", "Түсірілім алаңындағы топ", "", "", ""],
  },
  about: {
    label: "Біз туралы",
    headingMuted: "TMK Limited —",
    headingRest: "әртараптандырылған холдинг",
    description:
      "Экономиканың әртүрлі салаларында жұмыс істейді. Негізгі бағыттардың бірі — коммерциялық жылжымайтын мүлік: кеңсе және қойма үй-жайларын жалға беру мен басқару, клиенттерге сапалы инфрақұрылым ұсыну. Алматы мен Астанада жұмыс істейміз.",
    developLabel: "Жылжымайтын мүліктен бөлек, TMK Limited белсенді дамытады:",
    tags: ["IT-әзірлеу", "Цифрлық маркетинг және продакшн"],
    missionLabel: "Біздің миссиямыз",
    missionText:
      "Экономикалық өсуге, технологиялық дамуға және инновацияға бағытталған кешенді шешімдер жасаймыз, стратегиялық жобаларды халықаралық стандарттарға сай жүзеге асырамыз.",
    readMore: "Компания туралы толығырақ",
    imageAlt: "TMK Limited кеңсесі",
  },
  directions: {
    label: "Қызметтеріміз",
    heading: "Негізгі бағыттарымыз:",
    items: [
      {
        id: "real-estate",
        title: "Коммерциялық жылжымайтын мүлік",
        bullets: [
          "Алматы мен Астананың бизнес-орталықтарында кеңсе жалға беру: кеңсе, сервистік кеңсе, дайын кеңсе - Workflow;",
          "Алматыда заттарды сақтау: жеке бокстар, бұлтты сақтау, сақтау камерасы - Extra Space, Valar Group бренді.",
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
        imageAlt: "Коммерциялық жылжымайтын мүлік",
        panelSide: "left",
        panelVariant: "white",
      },
      {
        id: "it",
        title: "IT",
        bullets: [
          "Бизнеске арналған сайттар, платформалар, мобильді қосымшалар, автоматтандыру және AI;",
          "Кеңсе жалға алушыларға арналған Workflow платформасы мен қосымшасы.",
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
        imageAlt: "IT-шешімдер",
        panelSide: "right",
        panelVariant: "navy",
      },
      {
        id: "marketing",
        title: "Видеопродакшн",
        bullets: [
          "Аудиовизуалды контентті толық циклмен өндіру;",
          "Жарнама, имидждік видео және деректі фильмдер;",
          "Идея мен сценарийден түсірілім мен постпродакшнға дейін.",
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
        imageAlt: "Цифрлық маркетинг және продакшн",
        panelSide: "left",
        panelVariant: "gold",
      },
    ],
  },
  partners: {
    label: "Серіктестер",
    heading: "Біздің серіктестер",
  },
  completed: {
    label: "Аяқталған жобалар",
    heading: "Аяқталған жобалар",
    items: [
      "Streamline Logistics - жүк тасымалы және қойма логистикасы",
      "KazAgris Ventures - етті мал фермасы",
      "TM-3KI Drilling - қатты пайдалы қазбаларды бұрғылау",
      "Qazconnect Telecom - интернет және цифрлық байланыс",
      "Table 61 - бизнес-орталықтардағы кофеханалар және кейтеринг",
      "Kazakhstan Grand Constructions - құрылыс",
      "Kaz innotech",
    ],
  },
  projectsPage: {
    label: "Жобалар",
    heading: "Жобалар",
    cards: [
      {
        page: "workflow",
        title: "Workflow",
        text: "Алматы мен Астананың бизнес-орталықтарында кеңсе жалға беру: классикалық кеңсе, сервистік кеңсе және дайын кеңсе.",
        image: "/images/tmk/projects/workflow.jpg",
        imageAlt: "Workflow кеңсесі",
      },
      {
        page: "valar",
        title: "Valar Group / Extra Space",
        text: "Extra Space - Valar Group бренді: Алматыда жеке бокстар, бұлтты сақтау және заттарды сақтау камерасы.",
        image: "/images/tmk/extraspace/02.jpg",
        imageAlt: "Extra Space заттарды сақтау",
      },
      {
        page: "technohorizon",
        title: "TMK TechnoHorizon",
        text: "Бизнеске арналған сайттар, платформалар, мобильді қосымшалар, автоматтандыру және AI. АХҚО резиденті.",
        image: "/images/tmk/directions/telecom.jpg",
        imageAlt: "TMK TechnoHorizon IT-шешімдері",
      },
      {
        page: "qaitadan",
        title: "Qaitadan Creative Partners",
        text: "Толық циклді видеопродакшн: жарнама, имидждік видео және деректі фильмдер.",
        image: "/images/tmk/directions/marketing.jpg",
        imageAlt: "Qaitadan Creative Partners продакшны",
      },
    ],
  },
  aboutPage: {
    titleLines: ["TMK Limited LLP", "туралы"],
    mission: "Бізбен бірге өсетін идеяларға, адамдарға және компанияларға инвестициялап, болашақты құрамыз",
    whatWeDo: {
      label: "Бағыттар",
      heading: "Холдинг немен айналысады",
      items: [
        [
          "Коммерциялық жылжымайтын мүлік - ",
          { text: "Workflow", page: "workflow" },
          " кеңселерін жалға беру және ",
          { text: "Extra Space (Valar Group)", page: "valar" },
          " заттарды сақтау.",
        ],
        ["IT - ", { text: "TMK TechnoHorizon", page: "technohorizon" }, " сайттары, платформалары, қосымшалары және автоматтандыруы."],
        [
          "Видеопродакшн - ",
          { text: "Qaitadan Creative Partners", page: "qaitadan" },
          ": жарнама, имидждік және деректі фильмдер.",
        ],
        ["Алматы мен Астанада жұмыс істейміз."],
      ],
    },
    numbers: {
      label: "Сандар",
      heading: "Сандармен",
      items: [
        { value: "350 000+ м²", label: "басқаруда" },
        { value: "100+", label: "клиенттер мен жалға алушылар" },
        { value: "100+", label: "жоба" },
        { value: "6 ел", label: "Қазақстан, Өзбекстан, Литва, Германия, Польша, БАӘ" },
      ],
    },
    values: {
      label: "Құндылықтар",
      heading: "Біздің құндылықтарымыз",
      valueWord: "Құндылық",
      items: [
        { title: "Тиімділік", text: "Процестерді жеңілдетіп, нәтижені арттырамыз." },
        { title: "Инновация", text: "Әр жобаға технологияларды енгіземіз." },
        { title: "Клиентке бағдар", text: "Серіктестерге жайлылық пен сенімділік жасаймыз." },
        { title: "Жауапкершілік", text: "Ашық және тұрақты әрекет етеміз." },
        { title: "Икемділік", text: "Міндеттер мен нарыққа тез бейімделеміз." },
        { title: "Команда", text: "Ортақ өсу үшін тәжірибе мен амбицияны біріктіреміз." },
      ],
    },
    philosophy: {
      label: "Біздің философиямыз",
      headingBefore: "Біз ",
      headingGold: "сенім мен адалдыққа",
      headingAfter: ", ортақ өсуге негізделген әріптестік құрамыз.",
      text: "Әр жоба біз үшін жай міндет емес — уақыт сынынан өтетін құнды бірге жасау мүмкіндігі. Клиент мақсатына терең үңіліп, мердігер емес, одақтас боламыз. Ашықтық, стратегия және нәтиже — біздің жолымыз.",
    },
    billboardAlt: "TMK Limited LLP логотипі бар билборд",
  },
  requisites: {
    label: "Деректемелер",
    heading: "Деректемелер",
    legalName: "«TMK LIMITED LLP» ЖШС",
    binLabel: "БСН",
    legalAddressLabel: "Заңды мекенжайы",
    legalAddress: "Алматы қ., Медеу ауданы, Елебеков к-сі, 10",
    officeLabel: "Кеңсе",
    office: "Алматы қ., Елебеков к-сі, 10/1",
  },
  contactsPage: {
    addressLine: "Елебеков к-сі, 10/1, 050051",
    workflowLabel: "Workflow",
    workflowHeading: "Workflow кеңселерін жалға алу",
    instagramLabel: "Instagram",
  },
  company: {
    aboutLabel: "Біз туралы",
    aboutHeading: "Компания туралы",
  },
  companies: {
    workflow: {
      name: "Workflow",
      intro: "Алматы мен Астананың бизнес-орталықтарында кеңсе жалға беру: классикалық кеңсе, сервистік кеңсе және дайын кеңсе.",
      heroImage: "/images/tmk/projects/workflow.jpg",
      aboutImage: "/images/tmk/projects/workflow-body.jpg",
      aboutAlt: "Workflow кеңсесі",
      cta: { label: "Кеңсе таңдау", href: companyLinks.workflow.site, company: "workflow" },
      aboutParagraphs: [
        "Workflow — жаңа буын сервистік кеңселерін ұсынатын компания.",
        "Жалдау құнына барлық негізгі қызметтер кіреді: тәулік бойы күзет, кәсіби тазалау, техникалық қызмет көрсету (сантехника және электрика), сондай-ақ кофе мен шайы бар толық жабдықталған асүй.",
        "Workflow — артық шығынсыз жайлылық, икемділік және тиімді жұмыс ортасы.",
      ],
      blocks: [
        {
          label: "Қызметтеріміз",
          heading: "Қызметтеріміз",
          items: [
            { title: "Smart Office жалға", text: "Толық дайын жұмыс кеңістігін жалға алып, сол күні кіре аласыз." },
            {
              title: "Технологиялық жабдықтау",
              text: "Қашықтан басқарылатын смарт-құлыптар, реттелетін жарық, заманауи жиһаз және жайлы микроклимат.",
            },
          ],
        },
        {
          label: "Форматтар",
          heading: "Кеңсе форматтары",
          items: [
            { title: "Кеңсе", text: "Бизнес-орталықтағы классикалық кеңсе: аудан мен қабат команда құрылымына сай." },
            { title: "Сервистік кеңсе", text: "Жиһазы, инфрақұрылымы және қызметі бар дайын кеңістік - тезірек кіруге болады." },
            { title: "Дайын кеңсе", text: "Бизнес міндеттеріне сай кеңістікті таңдау, жоспарлау және дайындау." },
          ],
        },
      ],
      form: true,
    },
    valar: {
      name: "Valar Group / Extra Space",
      intro: "Extra Space - Valar Group бренді: Алматыда заттарды жеке және бұлтты сақтау сервисі.",
      heroImage: "/images/tmk/projects/valar-hero.jpg",
      aboutImage: "/images/tmk/projects/valar-body.jpg",
      aboutAlt: "Extra Space заттарды сақтау",
      cta: { label: "extraspace.kz сайтына өту", href: companyLinks.extraspace.site, company: "extraspace" },
      aboutParagraphs: [
        "Жеке және заңды тұлғаларға классикалық сторедж-бөлмелерді жалға береміз, сондай-ақ қашықтан басқарылатын және «сұраныс бойынша» жеткізілетін бұлтты сақтауды ұсынамыз.",
      ],
      blocks: [
        {
          label: "Қызметтеріміз",
          heading: "Сақтау форматтары",
          items: [
            { title: "Жеке сақтау", text: "24/7 өз бетінше кіруге болатын жеке бокс." },
            { title: "Бұлтты сақтау", text: "Бөлек бокс жалдамай сақтау: заттар сұраныс бойынша беріледі." },
            { title: "Сақтау камерасы", text: "Чемодандар, сөмкелер және шағын заттар 1 күннен 2 аптаға дейін." },
          ],
          note: "2-ден 100 м²-ге дейінгі бокстар, температура мен ылғалдылықты бақылау, бейнебақылау, онлайн брондау.",
        },
      ],
      form: false,
    },
    technohorizon: {
      name: "TMK TechnoHorizon",
      intro:
        "Бизнес міндеттеріне арналған сайттар, платформалар, мобильді қосымшалар, автоматтандыру және AI. «Астана» халықаралық қаржы орталығының (АХҚО) резиденті.",
      heroImage: "/images/tmk/projects/technohorizon-hero.jpg",
      aboutImage: "/images/tmk/projects/technohorizon-body.jpg",
      aboutAlt: "TMK TechnoHorizon командасы",
      cta: { label: "TMK TechnoHorizon сайты", href: companyLinks.technohorizon.site, company: "technohorizon" },
      aboutParagraphs: [
        "Процестерді автоматтандыруға, операциялық тиімділікті арттыруға және басқарудың ашықтығына бағытталған технологиялық өнімдер жасаймыз. Шешімдеріміз заманауи бизнес қажеттіліктеріне бейімделген және кәсіпорындардың қолданыстағы экожүйелеріне біріктіріледі.",
        "TMK TechnoHorizon назарында — кеңістікті, ресурстарды және логистикалық ағындарды басқаруды жеңілдететін практикалық, масштабталатын және икемді IT-жобалар.",
      ],
      blocks: [
        {
          label: "Артықшылықтарымыз",
          heading: "Артықшылықтарымыз",
          items: [
            { title: "Инновация", text: "Кеңсе мен қоймаңызға арналған ақылды IT-шешімдер." },
            { title: "Бірегейлік", text: "Кеңсе мен қойманы басқаруға арналған бағдарламалық қамтамасыз ету." },
            { title: "АХҚО қатысушылары", text: "Компания «Астана» халықаралық қаржы орталығының қатысушысы." },
          ],
        },
        {
          label: "Қызметтер",
          heading: "Қызметтер",
          items: [
            { title: "Digital-аудит", text: "Digital қай жерде клиенттер мен тиімділікті жоғалтатынын және алдымен нені өзгерту керегін табамыз." },
            { title: "Digital-өнімдер әзірлеу", text: "Клиенттерді тарту және қызмет көрсету үшін сайттар, платформалар және қосымшалар." },
            { title: "Интеграция және автоматтандыру", text: "Қол жұмысын азайту үшін сервистерді, деректер мен процестерді бір жүйеге біріктіреміз." },
            { title: "AI-шешімдер", text: "Күнделікті жұмысты азайтып, команданы жеделдететін жерге AI енгіземіз." },
          ],
        },
        {
          label: "Кейстер",
          heading: "Кейстер",
          items: [
            { title: "Workflow", text: "Сервистік өтінімдерге арналған платформа мен қосымша: бір өтінімді өңдеу 30 минуттан 5 минутқа қысқарды." },
            {
              title: "Extra Space",
              text: "Сайт пен қоймалар картасы CRM, төлем және электрондық құжат айналымымен байланыстырылды: күніне 2-3 орнына 5-6 онлайн-өтінім, өңделмеген өтінімдер үлесі 5%-дан 1%-ға төмендеді.",
            },
            { title: "FIZTEX", text: "Мектепке арналған платформа: оқытушылардың күнделікті жұмысы 50%-ға дейін азайды." },
          ],
          note: "Сондай-ақ жобалар арасында: Narxoz Business School, Oi-Qaragai.",
        },
      ],
      form: true,
    },
    qaitadan: {
      name: "Qaitadan Creative Partners",
      intro: "Аудиовизуалды контентті толық циклмен өндіру: жарнама, имидждік видео және деректі фильмдер.",
      heroImage: "/images/tmk/projects/qaitadan-hero.png",
      aboutImage: "/images/tmk/projects/qaitadan-body.jpg",
      aboutAlt: "Qaitadan Creative Partners түсірілімі",
      cta: { label: "Qaitadan сайты", href: companyLinks.qaitadan.site, company: "qaitadan" },
      aboutParagraphs: [
        "Qaitadan - Алматыдағы толық циклді продакшн-студия. Бизнестің стратегиялық міндеттері мен авторлық көзқарастың тоғысында жарнама, имидждік видео және деректі фильмдер түсіреміз.",
      ],
      stats: [
        { value: "100-ден астам", label: "Клиент" },
        { value: "Алматы", label: "Қазақстан" },
        { value: "Толық цикл", label: "идеядан постпродакшнға дейін" },
      ],
      blocks: [
        {
          label: "Қызметтеріміз",
          heading: "Қызметтеріміз",
          items: [
            {
              title: "Идея және стратегия",
              text: "Бизнес пен аудиторияны талдау, жобаның идеясы, драматургиясы және визуалды тілі.",
            },
            {
              title: "Өндіріс",
              text: "Бюджет пен мерзімдер, команда, локациялар, кастинг және продюсерлік сүйемелдеумен түсірілім.",
            },
            {
              title: "Постпродакшн",
              text: "Монтаж, графика, түс түзету, дыбыс және дайын материалдарды тапсыру.",
            },
          ],
        },
      ],
      form: true,
    },
  },
  workflow: {
    offices: {
      label: "Мекенжайлар",
      heading: "Мекенжайлар",
      classLabel: "Класы",
      visualization: "визуализация",
      siteLink: "Толығырақ tmk-workflow.kz сайтында",
      callLink: "Workflow-ға қоңырау шалу",
      openGallery: "Фотоларды көру",
      photoBy: "Фото",
      photos: "фото",
      prev: "Алдыңғы фото",
      next: "Келесі фото",
    },
    app: {
      label: "Қосымша",
      heading: "Жалға алушыларға арналған қосымша",
      text: "Workflow қосымшасында жалға алушы компаниялардың қызметкерлері келіссөз бөлмелерін брондайды, тазалау мен қызмет көрсетуге өтінім қалдырады, кеңседегі жарық пен басқа құрылғыларды басқарады (қосылған жерде) және ЖИ-чатқа сұрақ қояды. Қолжетімділікті компания әкімшісі береді.",
      appStore: "App Store",
      developedBy: ["Қосымшаны ", { text: "TMK TechnoHorizon", page: "technohorizon" }, " әзірлеген"],
    },
    contact: {
      label: "Байланыс",
      heading: "Workflow-пен байланысу",
      phoneLabel: "Телефон",
      instagramLabel: "Instagram",
    },
  },
  extraspacePhotos: {
    label: "Фото",
    heading: "Extra Space қоймасының фотолары",
  },
  qaitadanWorks: {
    heading: "Жұмыстар",
    subtitle: "Сапамен бәсекелесетін брендтерге арналған жарнамалық және имидждік жобалар",
    moreLabel: "Басқа жобалар Vimeo-да",
    items: {
      kolesa: {
        title: "Kolesa.kz",
        caption: "30 жыл",
        alt: "Kolesa.kz, 30 жыл - Qaitadan видеосы",
      },
      krisha: {
        title: "Krisha.kz",
        caption: "30 жыл",
        alt: "Krisha.kz, 30 жыл - Qaitadan видеосы",
      },
      "tabys-pro": {
        title: "Tabys Pro",
        caption: "",
        alt: "Tabys Pro - Qaitadan видеосы",
      },
      "esentai-mall": {
        title: "Esentai Mall",
        caption: "",
        alt: "Esentai Mall - Qaitadan видеосы",
      },
    },
  },
  contact: {
    title: "Өтінім қалдырыңыз",
    description: "Деректеріңізді толтырыңыз, біз барлық мәліметтерді нақтылау үшін хабарласамыз.",
    addressLabel: "Мекенжай",
    addressLine1: "Қазақстан, Алматы қ.,",
    addressLine2: "Елебеков к-сі, 10/1",
    hoursLabel: "Жұмыс кестесі",
    hoursTime: "9:00 - 18:00",
    hoursDays: "Жұмыс күндері (Дс-Жм)",
    mapTitle: "Алматы картасы",
    altContact: "Немесе өзіңізге ыңғайлы тәсілмен хабарласыңыз:",
    footerContact: "Бізбен байланысыңыз",
    form: {
      name: "Атыңыз",
      company: "Компания атауы",
      email: "E-mail енгізіңіз",
      message: "Сұрауыңызды сипаттаңыз",
      submit: "Өтінім жіберу",
      privacyPrefix: "Мен келісемін:",
      privacyLink: "Құпиялылық саясатының шарттары",
      success: "Өтінім жіберілді. Жақын арада хабарласамыз.",
      error: "Өтінімді жіберу мүмкін болмады. Кейінірек қайталаңыз.",
      rateLimit: "Тым көп әрекет. Бір минут күтіп, қайталаңыз.",
      invalidPhone: "Телефон нөмірін толық енгізіңіз (10 сан).",
    },
  },
  footer: {
    privacy: "Құпиялылық саясаты",
    backHome: "Басты бетке",
    hoursLabel: "Жұмыс уақыты",
    cookieSettings: "Cookie баптаулары",
  },
  cookie: {
    label: "Cookie келісімі",
    textBefore:
      "Келушілердің сайтты қалай пайдаланатынын түсіну үшін cookie және аналитика сервистерін (Яндекс Метрика және Google Analytics) қолданамыз. Толығырақ - ",
    linkText: "Құпиялылық саясатында",
    textAfter: ".",
    accept: "Қабылдау",
    decline: "Бас тарту",
  },
  notFound: {
    title: "Бет табылмады",
    text: "Сұралған бет жоқ немесе басқа жерге көшірілген.",
    back: "Басты бетке",
  },
};
