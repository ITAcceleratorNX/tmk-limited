"use client";

import Image from "next/image";
import Link from "next/link";
import { CompanyLink } from "@/components/CompanyLink";
import { TildaIn } from "@/components/motion/TildaIn";
import { useLanguage } from "@/components/LanguageProvider";
import { pagePath } from "@/lib/i18n";
import type { DirectionItem } from "@/lib/i18n/types";

const PANEL_BG: Record<DirectionItem["panelVariant"], string> = {
  white: "bg-white",
  gold: "bg-gold",
  navy: "bg-navy",
};

function BrandLinks({ brand, dark }: { brand: DirectionItem["brands"][number]; dark: boolean }) {
  const { locale } = useLanguage();
  const linkClass = dark
    ? "inline-flex max-w-full items-center gap-2 break-words border border-white/40 px-3 py-2.5 text-sm font-normal text-white transition-opacity hover:opacity-80 sm:px-4 sm:py-3"
    : "inline-flex max-w-full items-center gap-2 break-words border border-[#ded9ce] bg-[#f4f1eb] px-3 py-2.5 text-sm font-normal text-navy transition-opacity hover:opacity-70 sm:gap-3 sm:px-4 sm:py-3";
  const arrow = <span aria-hidden className={dark ? "text-white/70" : "text-gold"}>↗</span>;

  return (
    <>
      {brand.page ? (
        <Link href={pagePath(brand.page, locale)} className={linkClass}>
          {brand.name}
        </Link>
      ) : (
        <span className={linkClass}>{brand.name}</span>
      )}
      {brand.external && (
        <CompanyLink link={brand.external} className={linkClass}>
          {brand.external.label} {arrow}
        </CompanyLink>
      )}
    </>
  );
}

/**
 * One markup for phone and desktop (TZ 5.8): stacked on small screens,
 * text panel over the photo from lg up.
 */
export function DirectionCard({ item, index, isLast }: { item: DirectionItem; index: number; isLast: boolean }) {
  const panelLeft = item.panelSide === "left";
  const dark = item.panelVariant !== "white";

  return (
    <article className={`relative bg-bg-muted ${isLast ? "" : "sticky top-0"}`} style={{ zIndex: index }}>
      <div className="relative lg:h-[691px] lg:w-full">
        <TildaIn
          style="zoomin"
          delay={index * 0.05}
          className="relative aspect-[16/10] w-full overflow-hidden min-[400px]:aspect-[300/171] sm:aspect-[580/420] lg:absolute lg:left-[5.49%] lg:top-[13.75%] lg:aspect-auto lg:h-[86.06%] lg:w-[89.03%]"
        >
          <Image src={item.image} alt={item.imageAlt} fill className="object-cover" sizes="(max-width:1024px) 100vw, 90vw" />
        </TildaIn>

        <TildaIn
          style="zoomin"
          delay={0.1 + index * 0.05}
          className={`flex flex-col px-4 py-7 min-[400px]:px-6 min-[400px]:py-8 sm:px-10 sm:py-10 lg:absolute lg:top-[16.5%] lg:h-[80.61%] lg:w-[35.35%] lg:p-[42px] ${PANEL_BG[item.panelVariant]} ${
            panelLeft ? "lg:left-[6.81%]" : "lg:left-[57.85%]"
          }`}
        >
          <h3
            className={`break-words text-[1.375rem] font-semibold leading-tight min-[400px]:text-2xl sm:text-[1.625rem] lg:text-[2.125rem] lg:font-medium lg:leading-[1.2] ${
              dark ? "text-white" : "text-navy"
            }`}
          >
            {item.title}
          </h3>
          <ul className="mt-5 space-y-3.5 lg:mt-6">
            {item.bullets.map((bullet) => (
              <li
                key={bullet}
                className={`flex gap-3 text-[0.875rem] font-normal leading-[1.55] min-[400px]:text-[0.9375rem] sm:text-base ${
                  dark ? "text-white/95" : "text-navy-muted"
                }`}
              >
                <span className={`mt-[7px] h-[6px] w-[6px] shrink-0 rounded-full ${dark ? "bg-white" : "bg-gold lg:bg-navy"}`} />
                <span className="min-w-0">{bullet}</span>
              </li>
            ))}
          </ul>
          {item.brands.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3 lg:mt-auto lg:pt-8">
              {item.brands.map((brand) => (
                <BrandLinks key={brand.name} brand={brand} dark={dark} />
              ))}
            </div>
          )}
        </TildaIn>
      </div>
    </article>
  );
}
