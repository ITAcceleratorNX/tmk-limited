import type { PageKey } from "./locale";
import type { CompanyKey } from "../site";

export type Locale = "ru" | "en" | "kz";

export interface StatItem {
  value: string;
  label: string;
}

export interface ExternalCompanyLink {
  label: string;
  href: string;
  company: CompanyKey;
}

export interface DirectionBrand {
  name: string;
  /** Internal page of the company on this site. */
  page?: PageKey;
  /** External site of the company (tracked as click_company_site). */
  external?: ExternalCompanyLink;
}

export interface DirectionItem {
  id: string;
  title: string;
  bullets: string[];
  brands: DirectionBrand[];
  image: string;
  imageAlt: string;
  /** Which side the text panel sits on at desktop width */
  panelSide: "left" | "right";
  panelVariant: "white" | "gold" | "navy";
}

export interface FeatureItem {
  title: string;
  text: string;
}

export interface FeatureBlock {
  label: string;
  heading: string;
  items: FeatureItem[];
  /** Line under the cards */
  note?: string;
}

export interface CompanyPageContent {
  /** H1 and last breadcrumb */
  name: string;
  intro: string;
  heroImage: string;
  aboutImage: string;
  aboutAlt: string;
  cta?: ExternalCompanyLink;
  aboutParagraphs: string[];
  stats?: StatItem[];
  blocks: FeatureBlock[];
  /** Show the lead form at the end of the page */
  form: boolean;
}

/** Text with inline links to pages of this site. */
export type RichText = (string | { text: string; page: PageKey })[];

export interface PageMeta {
  title: string;
  description: string;
}

export interface Requisites {
  label: string;
  heading: string;
  legalName: string;
  binLabel: string;
  legalAddressLabel: string;
  legalAddress: string;
  officeLabel: string;
  office: string;
}

export interface Translations {
  meta: Record<PageKey, PageMeta>;
  nav: {
    home: string;
    about: string;
    projects: string;
    services: string;
    partners: string;
    contacts: string;
    contactUs: string;
    menu: string;
    close: string;
    policy: string;
  };
  hero: {
    title: string;
    titleLines: string[];
    subtitle: string;
    cta: string;
    /** alt per hero slide, same order as tmkImages.heroSlides ("" = decorative) */
    slideAlts: string[];
  };
  about: {
    label: string;
    headingMuted: string;
    headingRest: string;
    description: string;
    developLabel: string;
    tags: string[];
    missionLabel: string;
    missionText: string;
    readMore: string;
    imageAlt: string;
  };
  directions: {
    label: string;
    heading: string;
    items: DirectionItem[];
  };
  partners: {
    label: string;
    heading: string;
  };
  completed: {
    label: string;
    heading: string;
    items: string[];
  };
  projectsPage: {
    label: string;
    heading: string;
    cards: { page: PageKey; title: string; text: string; image: string; imageAlt: string }[];
  };
  aboutPage: {
    titleLines: [string, string];
    mission: string;
    whatWeDo: { label: string; heading: string; items: RichText[] };
    numbers: { label: string; heading: string; items: StatItem[] };
    values: { label: string; heading: string; valueWord: string; items: FeatureItem[] };
    philosophy: { label: string; headingBefore: string; headingGold: string; headingAfter: string; text: string };
    billboardAlt: string;
  };
  requisites: Requisites;
  contactsPage: {
    addressLine: string;
    workflowLabel: string;
    workflowHeading: string;
    instagramLabel: string;
  };
  company: {
    aboutLabel: string;
    aboutHeading: string;
  };
  companies: Record<"workflow" | "valar" | "technohorizon" | "qaitadan", CompanyPageContent>;
  workflow: {
    offices: {
      label: string;
      heading: string;
      classLabel: string;
      visualization: string;
      siteLink: string;
      callLink: string;
      openGallery: string;
      photoBy: string;
      photos: string;
      prev: string;
      next: string;
    };
    app: {
      label: string;
      heading: string;
      text: string;
      appStore: string;
      developedBy: RichText;
    };
    contact: {
      label: string;
      heading: string;
      phoneLabel: string;
      instagramLabel: string;
    };
  };
  extraspacePhotos: {
    label: string;
    heading: string;
  };
  qaitadanWorks: {
    heading: string;
    subtitle: string;
    moreLabel: string;
    items: Record<
      "kolesa" | "krisha" | "tabys-pro" | "esentai-mall",
      { title: string; caption: string; alt: string }
    >;
  };
  contact: {
    title: string;
    description: string;
    addressLabel: string;
    addressLine1: string;
    addressLine2: string;
    hoursLabel: string;
    hoursTime: string;
    hoursDays: string;
    mapTitle: string;
    altContact: string;
    footerContact: string;
    form: {
      name: string;
      company: string;
      email: string;
      message: string;
      submit: string;
      privacyPrefix: string;
      privacyLink: string;
      success: string;
      error: string;
      rateLimit: string;
      invalidPhone: string;
    };
  };
  footer: {
    privacy: string;
    backHome: string;
    hoursLabel: string;
    cookieSettings: string;
  };
  cookie: {
    label: string;
    textBefore: string;
    linkText: string;
    textAfter: string;
    accept: string;
    decline: string;
  };
  notFound: {
    title: string;
    text: string;
    back: string;
  };
}
