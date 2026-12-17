"use client";

import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import { qaitadanWorks } from "@/lib/qaitadan-works";
import { qaitadanSocials } from "@/lib/site";

/** Qaitadan page: portfolio cards that open Vimeo videos in a new tab. */
export function QaitadanWorks() {
  const { t } = useLanguage();
  const w = t.qaitadanWorks;

  return (
    <section className="bg-white pb-[72px] pt-[80px]">
      <div className="tilda-container">
        <p className="section-label">{w.heading}</p>
        <h2 className="section-title mt-7 max-w-[860px] lg:mt-[37px] lg:!text-[40px] lg:!leading-[1.5]">{w.heading}</h2>
        <p className="mt-5 max-w-[760px] text-[18px] leading-[1.55] text-navy lg:mt-6 lg:text-[19px]">{w.subtitle}</p>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:mt-[36px]">
          {qaitadanWorks.map((work) => {
            const item = w.items[work.id];
            return (
              <a
                key={work.id}
                href={work.href}
                target="_blank"
                rel="noopener"
                className="group block overflow-hidden bg-[#ecedf0]"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={work.image}
                    alt={item.alt}
                    fill
                    quality={85}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width:640px) 100vw, 50vw"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-3 p-5 lg:p-7">
                  <div>
                    <h3 className="text-[20px] leading-tight text-navy lg:text-[22px]">{item.title}</h3>
                    {item.caption ? (
                      <p className="mt-2 text-[16px] leading-[1.45] text-navy-muted lg:text-[17px]">{item.caption}</p>
                    ) : null}
                  </div>
                  <span aria-hidden className="text-xl text-gold transition-transform group-hover:translate-x-0.5">
                    ↗
                  </span>
                </div>
              </a>
            );
          })}
        </div>
        <a
          href={qaitadanSocials.vimeo}
          target="_blank"
          rel="noopener"
          className="btn-primary mt-10 inline-flex h-[60px] items-center gap-3 px-8 text-[17px]"
        >
          {w.moreLabel} <span aria-hidden>↗</span>
        </a>
      </div>
    </section>
  );
}
