import type { Locale } from "./i18n/types";

export interface OfficePhoto {
  /** Path under /public, e.g. /images/tmk/workflow/1_Time_Square/01.jpg */
  src: string;
  /** Rendered photos (file name contains "vizualizaciya") get the caption «визуализация». */
  visualization?: boolean;
  /** Author credit — required for CC BY photos (shown as «Фото: Author, License», linked to the source). */
  credit?: { author: string; license: string; source: string };
}

export interface WorkflowOffice {
  id: string;
  name: Record<Locale, string>;
  address: Record<Locale, string>;
  /** Class only where tmk-workflow.kz states it. */
  officeClass?: string;
  /** Page on tmk-workflow.kz; offices without one show the Workflow phone. */
  url?: string;
  /**
   * Gallery in file-number order; the card shows the first one (01).
   * Time Square, Venus, Koktem Grand: photos from tmk-workflow.kz (company site).
   * Koktem Towers: 01 facade (provided 30.11) + 02–07 from tmk-workflow.kz; Koktem-2: 01 drone facade from tmk-workflow.kz.
   * Teniz Towers: facade photo provided 30.11. Sankt-Peterburg: 01 panorama provided 30.11, 02 from Wikimedia Commons.
   * Nurly Tau: Wikimedia Commons (free licences, credited below).
   */
  photos: OfficePhoto[];
}

/**
 * Photo list in file order; numbers in `renders` are visualizations (file name has "-vizualizaciya").
 * `cover` overrides the file name of photo 01 — a replaced photo gets a new name so browsers
 * and CDNs never show the old cached image under the same URL.
 */
export function gallery(folder: string, count: number, renders: number[] = [], cover?: string): OfficePhoto[] {
  return Array.from({ length: count }, (_, i) => {
    const n = i + 1;
    const visualization = renders.includes(n);
    const file = n === 1 && cover ? cover : `${String(n).padStart(2, "0")}${visualization ? "-vizualizaciya" : ""}.jpg`;
    return { src: `/images/tmk/workflow/${folder}/${file}`, visualization };
  });
}

export const workflowOffices: WorkflowOffice[] = [
  {
    id: "time-square",
    name: { ru: "Time Square", kz: "Time Square", en: "Time Square" },
    address: {
      ru: "Алматы, мкр. Самал-3, 15/1",
      kz: "Алматы, Самал-3 ш/а, 15/1",
      en: "15/1 Samal-3 microdistrict, Almaty",
    },
    officeClass: "A",
    url: "https://tmk-workflow.kz/time-square",
    photos: gallery("time-square", 8, [2, 3, 4, 6]),
  },
  {
    id: "venus",
    name: { ru: "Venus", kz: "Venus", en: "Venus" },
    address: {
      ru: "Алматы, ул. Елебекова, 10/1",
      kz: "Алматы, Елебеков к-сі, 10/1",
      en: "10/1 Elebekov St., Almaty",
    },
    officeClass: "A",
    url: "https://tmk-workflow.kz/venus",
    photos: gallery("venus", 14),
  },
  {
    id: "koktem-towers",
    name: { ru: "Koktem Towers", kz: "Koktem Towers", en: "Koktem Towers" },
    address: {
      ru: "Алматы, пр. Достык, 180",
      kz: "Алматы, Достық д-лы, 180",
      en: "180 Dostyk Ave., Almaty",
    },
    officeClass: "A",
    url: "https://tmk-workflow.kz/koktem-towers",
    photos: gallery("koktem-towers", 7, [], "01-facade.jpg"),
  },
  {
    id: "koktem-grand",
    name: { ru: "Koktem Grand", kz: "Koktem Grand", en: "Koktem Grand" },
    address: {
      ru: "Алматы, пр. Достык, 210",
      kz: "Алматы, Достық д-лы, 210",
      en: "210 Dostyk Ave., Almaty",
    },
    officeClass: "B+",
    url: "https://tmk-workflow.kz/koktem-grand",
    photos: gallery("koktem-grand", 12),
  },
  {
    id: "teniz-towers",
    name: { ru: "Teniz Towers", kz: "Teniz Towers", en: "Teniz Towers" },
    address: {
      ru: "Алматы, пр. Назарбаева, 240г",
      kz: "Алматы, Назарбаев д-лы, 240г",
      en: "240g Nazarbayev Ave., Almaty",
    },
    photos: gallery("teniz-towers", 1),
  },
  {
    id: "nurly-tau",
    name: { ru: "Нурлы-Тау", kz: "Нұрлы Тау", en: "Nurly Tau" },
    address: {
      ru: "Алматы, пр. Аль-Фараби, 19 к3Б",
      kz: "Алматы, Әл-Фараби д-лы, 19 к3Б",
      en: "19 Al-Farabi Ave., bldg. 3B, Almaty",
    },
    photos: [
      // CC0 — no credit needed
      { src: "/images/tmk/workflow/nurly-tau/01.jpg" },
      {
        src: "/images/tmk/workflow/nurly-tau/02.jpg",
        credit: {
          author: "Alexandru Panoiu",
          license: "CC BY 2.0",
          source: "https://commons.wikimedia.org/wiki/File:Nurly_Tau_(AP4M2448_1PS)_(28456673904).jpg",
        },
      },
      {
        src: "/images/tmk/workflow/nurly-tau/03.jpg",
        credit: {
          author: "Alexandru Panoiu",
          license: "CC BY 2.0",
          source: "https://commons.wikimedia.org/wiki/File:Nurly_Tau_(AP4M2186_1PS)_(28971995472).jpg",
        },
      },
    ],
  },
  {
    id: "koktem-2",
    name: { ru: "Коктем-2", kz: "Көктем-2", en: "Koktem-2" },
    address: {
      ru: "Алматы, пр. Достык, 176",
      kz: "Алматы, Достық д-лы, 176",
      en: "176 Dostyk Ave., Almaty",
    },
    photos: gallery("koktem-2", 1, [], "01-drone.jpg"),
  },
  {
    id: "sankt-peterburg",
    name: { ru: "БЦ «Санкт-Петербург»", kz: "«Санкт-Петербург» БО", en: "Sankt-Peterburg Business Center" },
    address: {
      ru: "Астана, ул. Достык, 20",
      kz: "Астана, Достық к-сі, 20",
      en: "20 Dostyk St., Astana",
    },
    photos: [
      // Panorama provided 30.11
      { src: "/images/tmk/workflow/sankt-peterburg/01-panorama.jpg" },
      {
        src: "/images/tmk/workflow/sankt-peterburg/02-commons.jpg",
        credit: {
          author: "Agent026",
          license: "CC BY 4.0",
          source: "https://commons.wikimedia.org/wiki/File:%22Sankt-peterburg%22_biznes_markazi.jpg",
        },
      },
    ],
  },
];
