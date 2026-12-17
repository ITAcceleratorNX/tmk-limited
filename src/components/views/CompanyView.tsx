"use client";

import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CompanyLink } from "@/components/CompanyLink";
import { ContactSection } from "@/components/ContactSection";
import { useLanguage } from "@/components/LanguageProvider";
import type { FeatureBlock } from "@/lib/i18n/types";

type CompanyKey = "workflow" | "valar" | "technohorizon" | "qaitadan";

function FeatureGrid({ block, tone }: { block: FeatureBlock; tone: "gray" | "white" }) {
  return (
    <section className={`${tone === "gray" ? "bg-[#ecedf0]" : "bg-white"} pb-[72px] pt-[80px]`}>
      <div className="tilda-container">
        <p className="section-label">{block.label}</p>
        <h2 className="section-title mt-7 lg:mt-[37px] lg:!text-[40px] lg:!leading-[1.5]">{block.heading}</h2>
        <div
          className={`mt-9 grid gap-4 md:grid-cols-2 lg:mt-[9px] ${
            block.items.length === 3 ? "lg:grid-cols-3" : block.items.length === 4 ? "lg:grid-cols-4" : ""
          }`}
        >
          {block.items.map((feature, index) => (
            <div
              key={feature.title}
              className={`min-h-[185px] p-7 lg:min-h-[285px] lg:p-10 ${tone === "gray" ? "bg-white" : "bg-[#ecedf0]"}`}
            >
              <span className="text-[20px] text-gold">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-[20px] leading-tight text-navy lg:mt-[60px] lg:text-[22px]">{feature.title}</h3>
              {feature.text && <p className="mt-3 text-[16px] leading-[1.55] text-navy lg:text-[17px]">{feature.text}</p>}
            </div>
          ))}
        </div>
        {block.note && <p className="mt-8 max-w-[860px] text-[17px] leading-[1.55] text-navy lg:text-[18px]">{block.note}</p>}
      </div>
    </section>
  );
}

/** Template of a holding company page (Workflow, Valar Group, TechnoHorizon, Qaitadan). */
export function CompanyView({ company, children }: { company: CompanyKey; children?: React.ReactNode }) {
  const { t } = useLanguage();
  const c = t.companies[company];

  return (
    <main>
      <section className="relative flex min-h-[744px] items-end overflow-hidden pb-[80px] text-white">
        <Image src={c.heroImage} alt={c.aboutAlt} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="tilda-container relative">
          <Breadcrumbs variant="hero" className="mb-[49px]" />
          <h1 className="max-w-[850px] text-[3rem] font-normal uppercase leading-[1.1] sm:text-[3.75rem]">{c.name}</h1>
          <p className="mt-[27px] max-w-[700px] text-[19px] leading-[1.5] sm:text-[20px]">{c.intro}</p>
          {c.cta && (
            <CompanyLink link={c.cta} className="btn-primary mt-10 inline-flex h-[60px] items-center gap-3 px-8 text-base">
              {c.cta.label} <span aria-hidden>↗</span>
            </CompanyLink>
          )}
        </div>
      </section>

      <section className="bg-white">
        <div className="tilda-container grid gap-12 pb-[88px] pt-[84px] lg:grid-cols-[minmax(0,1fr)_544px] lg:gap-14">
          <div className="flex max-w-[545px] flex-col">
            <p className="section-label">{t.company.aboutLabel}</p>
            <h2 className="section-title mt-5">{t.company.aboutHeading}</h2>
            <div className="mt-9 space-y-6 text-[18px] leading-[1.55] text-navy lg:text-[19px]">
              {c.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {c.stats && (
              <div className="mt-auto grid grid-cols-1 gap-5 pt-14 sm:grid-cols-3">
                {c.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-[24px] text-gold lg:text-[28px]">{stat.value}</div>
                    <p className="mt-3 text-[16px] leading-[1.5] text-navy lg:text-[17px]">{stat.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="relative min-h-[500px]">
            <Image src={c.aboutImage} alt={c.aboutAlt} fill className="object-cover" sizes="(max-width:1200px) 100vw, 544px" />
          </div>
        </div>
      </section>

      {c.blocks.map((block, index) => (
        <FeatureGrid key={block.heading} block={block} tone={index % 2 === 0 ? "gray" : "white"} />
      ))}

      {children}

      {c.form && <ContactSection />}
    </main>
  );
}
