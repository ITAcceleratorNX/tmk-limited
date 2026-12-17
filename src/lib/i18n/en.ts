import type { Translations } from "./types";
import { companyLinks, tmkImages } from "../site";

/** DRAFT translation — final EN texts come from the SEO specialist after the RU version is approved. */
export const en: Translations = {
  meta: {
    home: {
      title: "TMK Limited - Almaty holding: real estate, IT, marketing",
      description:
        "Kazakhstan holding TMK Limited: Workflow office rental, Extra Space storage, TMK TechnoHorizon IT solutions and Qaitadan video production.",
    },
    about: {
      title: "About TMK Limited: business lines, mission, company details",
      description:
        "TMK Limited LLP is a Kazakhstan holding based in Almaty: what we do, mission and values, holding companies and legal details.",
    },
    projects: {
      title: "TMK Limited holding companies",
      description:
        "Workflow, Valar Group / Extra Space, TMK TechnoHorizon and Qaitadan Creative Partners: what each TMK Limited company does.",
    },
    workflow: {
      title: "Office rental in Almaty - Workflow by TMK Limited",
      description:
        "Office, serviced office or turnkey office in Time Square, Venus, Koktem Towers and Koktem Grand business centers. Find an office at tmk-workflow.kz.",
    },
    valar: {
      title: "Storage in Almaty - Extra Space by Valar Group",
      description:
        "Extra Space is a Valar Group brand: personal storage units from 2 to 100 m², cloud storage and luggage storage in Almaty. 24/7 access, online booking.",
    },
    technohorizon: {
      title: "TMK TechnoHorizon - IT solutions for business",
      description:
        "Websites, platforms, mobile apps, automation and AI for business. Cases: Workflow, Extra Space, FIZTEX. A TMK Limited holding company.",
    },
    qaitadan: {
      title: "Qaitadan Creative Partners - video production in Almaty",
      description:
        "Full-cycle video production: commercials, brand films and documentaries. A TMK Limited holding company.",
    },
    contacts: {
      title: "TMK Limited contacts - Almaty, 10/1 Elebekov St.",
      description:
        "Phone, e-mail, office address and legal details of TMK Limited in Almaty. Leave a request and we will contact you during business hours.",
    },
    policy: {
      title: "Privacy Policy - TMK Limited",
      description:
        "How TMK Limited collects, uses and protects personal data of site visitors: request form, cookies and web analytics.",
    },
  },
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    services: "Services",
    partners: "Partners",
    contacts: "Contacts",
    contactUs: "Contact us",
    menu: "Menu",
    close: "Close",
    policy: "Privacy Policy",
  },
  hero: {
    title: "Creating value in key industries: from real estate to IT",
    titleLines: ["Creating value", "in key industries:", "from real estate to IT"],
    subtitle:
      "TMK Limited is a Kazakhstan holding: commercial real estate, IT solutions and marketing. We operate in Almaty and Astana.",
    cta: "Leave a request",
    slideAlts: ["Office buildings, view from below", "Film crew on set", "", "", ""],
  },
  about: {
    label: "About us",
    headingMuted: "TMK Limited is a",
    headingRest: "diversified holding",
    description:
      "Operating across several sectors of the economy. One of our core lines is commercial real estate: we lease and manage office and storage space, providing clients with high-quality infrastructure. We operate in Almaty and Astana.",
    developLabel: "Beyond real estate, TMK Limited actively develops:",
    tags: ["IT development", "Digital marketing and production"],
    missionLabel: "Our mission",
    missionText:
      "We create integrated solutions aimed at economic growth, technological development and innovation, delivering strategic projects in line with international business standards.",
    readMore: "Read more about the company",
    imageAlt: "TMK Limited office",
  },
  directions: {
    label: "Our services",
    heading: "Our key business lines:",
    items: [
      {
        id: "real-estate",
        title: "Commercial real estate",
        bullets: [
          "Office rental in Almaty and Astana business centers: office, serviced office, turnkey office - Workflow;",
          "Storage in Almaty: personal units, cloud storage, luggage storage - Extra Space, a Valar Group brand.",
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
        imageAlt: "Commercial real estate",
        panelSide: "left",
        panelVariant: "white",
      },
      {
        id: "it",
        title: "IT",
        bullets: [
          "Websites, platforms, mobile apps, automation and AI for business;",
          "The Workflow platform and app for office tenants.",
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
        imageAlt: "IT solutions",
        panelSide: "right",
        panelVariant: "navy",
      },
      {
        id: "marketing",
        title: "Video production",
        bullets: [
          "Full-cycle production of audiovisual content;",
          "Commercials, brand films and documentaries;",
          "From idea and script to shoot and post-production.",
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
        imageAlt: "Digital marketing and production",
        panelSide: "left",
        panelVariant: "gold",
      },
    ],
  },
  partners: {
    label: "Partners",
    heading: "Our partners",
  },
  completed: {
    label: "Completed projects",
    heading: "Completed projects",
    items: [
      "Streamline Logistics - freight and warehouse logistics",
      "KazAgris Ventures - beef cattle farm",
      "TM-3KI Drilling - drilling for solid minerals",
      "Qazconnect Telecom - internet and digital communications",
      "Table 61 - coffee shops in business centers and catering",
      "Kazakhstan Grand Constructions - construction",
      "Kaz innotech",
    ],
  },
  projectsPage: {
    label: "Projects",
    heading: "Projects",
    cards: [
      {
        page: "workflow",
        title: "Workflow",
        text: "Office rental in Almaty and Astana business centers: classic office, serviced office and turnkey office.",
        image: "/images/tmk/projects/workflow.jpg",
        imageAlt: "Workflow office",
      },
      {
        page: "valar",
        title: "Valar Group / Extra Space",
        text: "Extra Space is a Valar Group brand: personal storage units, cloud storage and luggage storage in Almaty.",
        image: "/images/tmk/extraspace/02.jpg",
        imageAlt: "Extra Space storage",
      },
      {
        page: "technohorizon",
        title: "TMK TechnoHorizon",
        text: "Websites, platforms, mobile apps, automation and AI for business. AIFC participant.",
        image: "/images/tmk/directions/telecom.jpg",
        imageAlt: "TMK TechnoHorizon IT solutions",
      },
      {
        page: "qaitadan",
        title: "Qaitadan Creative Partners",
        text: "Full-cycle video production: commercials, brand films and documentaries.",
        image: "/images/tmk/directions/marketing.jpg",
        imageAlt: "Qaitadan Creative Partners production",
      },
    ],
  },
  aboutPage: {
    titleLines: ["About", "TMK Limited LLP"],
    mission: "We build the future by investing in ideas, people and companies that grow with us",
    whatWeDo: {
      label: "Business lines",
      heading: "What the holding does",
      items: [
        [
          "Commercial real estate - office rental by ",
          { text: "Workflow", page: "workflow" },
          " and storage by ",
          { text: "Extra Space (Valar Group)", page: "valar" },
          ".",
        ],
        ["IT - websites, platforms, apps and automation by ", { text: "TMK TechnoHorizon", page: "technohorizon" }, "."],
        [
          "Video production - ",
          { text: "Qaitadan Creative Partners", page: "qaitadan" },
          ": commercials, brand films and documentaries.",
        ],
        ["We operate in Almaty and Astana."],
      ],
    },
    numbers: {
      label: "Numbers",
      heading: "In numbers",
      items: [
        { value: "350,000+ m²", label: "under management" },
        { value: "100+", label: "clients and tenants" },
        { value: "100+", label: "projects" },
        { value: "6 countries", label: "Kazakhstan, Uzbekistan, Lithuania, Germany, Poland, UAE" },
      ],
    },
    values: {
      label: "Values",
      heading: "Our company values",
      valueWord: "Value",
      items: [
        { title: "Efficiency", text: "We simplify processes and improve results." },
        { title: "Innovation", text: "We bring technology into every project." },
        { title: "Customer focus", text: "We create comfort and reliability for partners." },
        { title: "Responsibility", text: "We act transparently and sustainably." },
        { title: "Flexibility", text: "We adapt quickly to tasks and the market." },
        { title: "Team", text: "We unite experience and ambition for shared growth." },
      ],
    },
    philosophy: {
      label: "Our philosophy",
      headingBefore: "We build partnerships based on ",
      headingGold: "trust, honesty",
      headingAfter: " and shared growth.",
      text: "Every project is an opportunity to create lasting value together. We immerse ourselves in our clients' goals and build a path forward through openness, strategic thinking and results.",
    },
    billboardAlt: "Billboard with the TMK Limited LLP logo",
  },
  requisites: {
    label: "Company details",
    heading: "Company details",
    legalName: "TMK LIMITED LLP",
    binLabel: "BIN",
    legalAddressLabel: "Legal address",
    legalAddress: "10 Elebekov St., Medeu district, Almaty",
    officeLabel: "Office",
    office: "10/1 Elebekov St., Almaty",
  },
  contactsPage: {
    addressLine: "10/1 Elebekov St., 050051",
    workflowLabel: "Workflow",
    workflowHeading: "Workflow office rental",
    instagramLabel: "Instagram",
  },
  company: {
    aboutLabel: "About us",
    aboutHeading: "About the company",
  },
  companies: {
    workflow: {
      name: "Workflow",
      intro: "Office rental in Almaty and Astana business centers: classic office, serviced office and turnkey office.",
      heroImage: "/images/tmk/projects/workflow.jpg",
      aboutImage: "/images/tmk/projects/workflow-body.jpg",
      aboutAlt: "Workflow office",
      cta: { label: "Find an office", href: companyLinks.workflow.site, company: "workflow" },
      aboutParagraphs: [
        "Workflow provides next-generation serviced offices.",
        "The rent includes all core services: 24/7 security, professional cleaning, maintenance (plumbing and electrics) and access to a fully equipped kitchen with coffee and tea.",
        "Workflow is about comfort, flexibility and an efficient workplace without unnecessary costs.",
      ],
      blocks: [
        {
          label: "Our services",
          heading: "Our services",
          items: [
            { title: "Smart Office for rent", text: "Rent a fully ready workspace and move in the same day." },
            {
              title: "Smart equipment",
              text: "Smart locks with remote access, adjustable lighting, modern furniture and a comfortable climate.",
            },
          ],
        },
        {
          label: "Formats",
          heading: "Office formats",
          items: [
            { title: "Office", text: "A classic office in a business center: area and floor to match your team." },
            {
              title: "Serviced office",
              text: "A ready space with furniture, infrastructure and service - move in faster.",
            },
            { title: "Turnkey office", text: "Selection, layout and preparation of the space for your business needs." },
          ],
        },
      ],
      form: true,
    },
    valar: {
      name: "Valar Group / Extra Space",
      intro: "Extra Space is a Valar Group brand: personal and cloud storage service in Almaty.",
      heroImage: "/images/tmk/projects/valar-hero.jpg",
      aboutImage: "/images/tmk/projects/valar-body.jpg",
      aboutAlt: "Extra Space storage",
      cta: { label: "Go to extraspace.kz", href: companyLinks.extraspace.site, company: "extraspace" },
      aboutParagraphs: [
        "We rent classic storage rooms to individuals and companies, and offer cloud storage with remote management and on-demand delivery.",
      ],
      blocks: [
        {
          label: "Our services",
          heading: "Storage formats",
          items: [
            { title: "Personal storage", text: "A personal unit with self-service 24/7 access." },
            { title: "Cloud storage", text: "Storage without renting a separate unit: items are returned on request." },
            { title: "Luggage storage", text: "Suitcases, bags and small items for 1 day to 2 weeks." },
          ],
          note: "Units from 2 to 100 m², temperature and humidity control, video surveillance, online booking.",
        },
      ],
      form: false,
    },
    technohorizon: {
      name: "TMK TechnoHorizon",
      intro:
        "Websites, platforms, mobile apps, automation and AI for business needs. Participant of the Astana International Financial Centre (AIFC).",
      heroImage: "/images/tmk/projects/technohorizon-hero.jpg",
      aboutImage: "/images/tmk/projects/technohorizon-body.jpg",
      aboutAlt: "TMK TechnoHorizon team",
      cta: { label: "TMK TechnoHorizon website", href: companyLinks.technohorizon.site, company: "technohorizon" },
      aboutParagraphs: [
        "We build technology products that automate processes, improve operational efficiency and make management transparent. Our solutions fit modern business needs and integrate into existing company ecosystems.",
        "TMK TechnoHorizon focuses on practical, scalable and flexible IT projects that simplify the management of space, resources and logistics flows.",
      ],
      blocks: [
        {
          label: "Our advantages",
          heading: "Our advantages",
          items: [
            { title: "Innovation", text: "Smart IT solutions for your office and warehouse." },
            { title: "Uniqueness", text: "Software to manage your office and warehouse." },
            { title: "AIFC participants", text: "The company is a participant of the Astana International Financial Centre." },
          ],
        },
        {
          label: "Services",
          heading: "Services",
          items: [
            { title: "Digital audit", text: "We find where digital loses customers and efficiency, and what to fix first." },
            { title: "Digital product development", text: "Websites, platforms and apps to attract and serve customers." },
            {
              title: "Integrations and automation",
              text: "We connect services, data and processes into one system to remove manual work.",
            },
            { title: "AI solutions", text: "We embed AI where it removes routine and speeds up the team." },
          ],
        },
        {
          label: "Cases",
          heading: "Cases",
          items: [
            {
              title: "Workflow",
              text: "Platform and app for service requests: handling one request went down from 30 to 5 minutes.",
            },
            {
              title: "Extra Space",
              text: "Website and storage map connected to CRM, payments and e-documents: 5-6 online requests a day instead of 2-3, unprocessed requests down from 5% to 1%.",
            },
            { title: "FIZTEX", text: "A school platform: up to 50% less routine for teachers." },
          ],
          note: "Other projects include Narxoz Business School and Oi-Qaragai.",
        },
      ],
      form: true,
    },
    qaitadan: {
      name: "Qaitadan Creative Partners",
      intro: "Full-cycle production of audiovisual content: commercials, brand films and documentaries.",
      heroImage: "/images/tmk/projects/qaitadan-hero.png",
      aboutImage: "/images/tmk/projects/qaitadan-body.jpg",
      aboutAlt: "Qaitadan Creative Partners shoot",
      cta: { label: "Qaitadan website", href: companyLinks.qaitadan.site, company: "qaitadan" },
      aboutParagraphs: [
        "Qaitadan is a full-cycle production studio in Almaty. We make commercials, brand films and documentaries where strategic business goals meet an authorial vision.",
      ],
      stats: [
        { value: "100+", label: "Clients" },
        { value: "Almaty", label: "Kazakhstan" },
        { value: "Full cycle", label: "from idea to post-production" },
      ],
      blocks: [
        {
          label: "Our services",
          heading: "Our services",
          items: [
            {
              title: "Idea and strategy",
              text: "Business and audience analysis, the idea, dramaturgy and visual language of the project.",
            },
            {
              title: "Production",
              text: "Budget and timeline, crew, locations, casting and the shoot with producer supervision.",
            },
            {
              title: "Post-production",
              text: "Editing, graphics, colour grading, sound and delivery of the final materials.",
            },
          ],
        },
      ],
      form: true,
    },
  },
  workflow: {
    offices: {
      label: "Locations",
      heading: "Locations",
      classLabel: "Class",
      visualization: "rendering",
      siteLink: "More at tmk-workflow.kz",
      callLink: "Call Workflow",
      openGallery: "View photos",
      photoBy: "Photo",
      photos: "photos",
      prev: "Previous photo",
      next: "Next photo",
    },
    app: {
      label: "App",
      heading: "App for tenants",
      text: "In the Workflow app, tenant employees book meeting rooms, request cleaning and maintenance, control lights and other office devices (where connected) and ask an AI chat. Access is granted by the company administrator.",
      appStore: "App Store",
      developedBy: ["The app was developed by ", { text: "TMK TechnoHorizon", page: "technohorizon" }],
    },
    contact: {
      label: "Contacts",
      heading: "Contact Workflow",
      phoneLabel: "Phone",
      instagramLabel: "Instagram",
    },
  },
  extraspacePhotos: {
    label: "Photos",
    heading: "Extra Space storage photos",
  },
  qaitadanWorks: {
    heading: "Work",
    subtitle: "Commercials and brand films for companies that compete on quality",
    moreLabel: "More projects on Vimeo",
    items: {
      kolesa: {
        title: "Kolesa.kz",
        caption: "30th Anniversary",
        alt: "Kolesa.kz, 30th Anniversary - Qaitadan video",
      },
      krisha: {
        title: "Krisha.kz",
        caption: "30th Anniversary",
        alt: "Krisha.kz, 30th Anniversary - Qaitadan video",
      },
      "tabys-pro": {
        title: "Tabys Pro",
        caption: "",
        alt: "Tabys Pro - Qaitadan video",
      },
      "esentai-mall": {
        title: "Esentai Mall",
        caption: "",
        alt: "Esentai Mall - Qaitadan video",
      },
    },
  },
  contact: {
    title: "Leave a request",
    description: "Fill in your details and we will contact you to clarify everything.",
    addressLabel: "Address",
    addressLine1: "Kazakhstan, Almaty,",
    addressLine2: "10/1 Elebekov St.",
    hoursLabel: "Working hours",
    hoursTime: "9:00 - 18:00",
    hoursDays: "Weekdays (Mon-Fri)",
    mapTitle: "Almaty map",
    altContact: "Or contact us in any convenient way:",
    footerContact: "Contact us",
    form: {
      name: "Your name",
      company: "Company name",
      email: "Enter e-mail",
      message: "Describe your request",
      submit: "Send request",
      privacyPrefix: "I agree to the terms of the",
      privacyLink: "Privacy Policy",
      success: "Request sent. We will contact you shortly.",
      error: "Could not send the request. Please try again later.",
      rateLimit: "Too many attempts. Wait a minute and try again.",
      invalidPhone: "Enter the full phone number (10 digits).",
    },
  },
  footer: {
    privacy: "Privacy Policy",
    backHome: "Back to home",
    hoursLabel: "Working hours",
    cookieSettings: "Cookie settings",
  },
  cookie: {
    label: "Cookie consent",
    textBefore:
      "We use cookies and analytics services (Yandex Metrica and Google Analytics) to understand how visitors use the site. Learn more in the ",
    linkText: "Privacy Policy",
    textAfter: ".",
    accept: "Accept",
    decline: "Decline",
  },
  notFound: {
    title: "Page not found",
    text: "The page you requested does not exist or has been moved.",
    back: "Back to home",
  },
};
