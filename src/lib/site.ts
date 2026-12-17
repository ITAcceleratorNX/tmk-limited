export const siteConfig = {
  name: "TMK Limited",
  /** Canonical origin. Staging keeps the production origin so canonical tags match the main site. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://tmk-limited.com").replace(/\/$/, ""),
  email: "tokpanov.k@tmk-limited.com",
  phone: "+77017771881",
  phoneDisplay: "+7 (701) 777-18-81",
  phoneSchema: "+7 701 777 18 81",
  whatsapp: "https://wa.me/77017771881",
  instagram: "https://www.instagram.com/tmk_limited/",
  instagramHandle: "@tmk_limited",
  postalCode: "050051",
  legal: {
    name: "ТОО «TMK LIMITED LLP»",
    nameLatin: "TMK LIMITED LLP",
    bin: "210840005072",
  },
  /** Same coords as tmk-limited.com Tilda map marker */
  map: {
    lon: 76.946642,
    lat: 43.229373,
    zoom: 14,
  },
};

/** External sites of the holding companies (click_company_site). */
export const companyLinks = {
  workflow: { site: "https://tmk-workflow.kz/", siteLabel: "tmk-workflow.kz" },
  extraspace: { site: "https://extraspace.kz/", siteLabel: "extraspace.kz" },
  technohorizon: { site: "https://tmk-technohorizon.kz/", siteLabel: "tmk-technohorizon.kz" },
  qaitadan: { site: "https://qaitadan.com/", siteLabel: "qaitadan.com" },
} as const;

/** Qaitadan social profiles for Organization sameAs (site URL lives in companyLinks). */
export const qaitadanSocials = {
  instagram: "https://www.instagram.com/qaitadan/",
  vimeo: "https://vimeo.com/qaitadan",
} as const;

export type CompanyKey = keyof typeof companyLinks;

export const workflowContacts = {
  phone: "+77009737138",
  phoneDisplay: "+7 700 973 7138",
  instagram: "https://www.instagram.com/workflow.kz/",
  instagramHandle: "@workflow.kz",
  appStore: "https://apps.apple.com/us/app/workflow/id6759451937",
};

const badge = "/images/tmk/contact/badge.svg";

export const tmkImages = {
  logo: "/images/tmk/logo/logo.svg",
  footerLogo: "/images/tmk/logo/footer-logo.svg",
  heroSlides: [
    "/images/tmk/hero/slides/Rectangle_162_1_1.png",
    "/images/tmk/hero/slides/IMG_4418_1_1.png",
    "/images/tmk/hero/slides/10184_1.jpg",
    "/images/tmk/hero/slides/image_3_1.png",
    "/images/tmk/hero/slides/image_1.png",
  ],
  about: "/images/tmk/about/about.jpg",
  aboutBadge: badge,
  contact: {
    bg: "/images/tmk/contact/bg.png",
    badge,
  },
  directions: {
    realEstate: "/images/tmk/directions/real-estate.jpg",
    telecom: "/images/tmk/directions/telecom.jpg",
    marketing: "/images/tmk/directions/marketing.jpg",
  },
} as const;
