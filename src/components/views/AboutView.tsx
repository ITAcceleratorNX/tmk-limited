"use client";

import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { useLanguage } from "@/components/LanguageProvider";
import { RequisitesBlock } from "@/components/RequisitesBlock";
import { RichTextView } from "@/components/RichTextView";

const valueIcons = [
  "/images/tmk/about/value-efficiency.svg",
  "/images/tmk/about/value-innovation.svg",
  "/images/tmk/about/value-customer-focus.svg",
  "/images/tmk/about/value-responsibility.svg",
  "/images/tmk/about/value-flexibility.svg",
  "/images/tmk/about/value-team.svg",
];

export function AboutView() {
  const { t } = useLanguage();
  const a = t.aboutPage;

  return (
    <main>
      <section className="relative flex min-h-[600px] items-end overflow-hidden pb-[80px] text-white">
        <Image
          src="/images/tmk/about/billboards.png"
          alt={a.billboardAlt}
          fill
          priority
          className="object-cover"
          style={{ objectPosition: "center 20%" }}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="tilda-container relative grid items-end gap-10 lg:grid-cols-[1fr_257px]">
          <div>
            <Breadcrumbs variant="hero" className="mb-11" />
            <h1 className="text-[3rem] font-normal leading-[1.12] sm:text-[3.75rem] lg:-translate-y-[10px]">
              {a.titleLines[0]} <br />
              {a.titleLines[1]}
            </h1>
          </div>
          <div className="pb-1">
            <span aria-hidden className="text-5xl leading-none text-gold">❞</span>
            <h2 className="mt-6 text-2xl font-medium">{t.about.missionLabel}</h2>
            <p className="mt-8 text-base leading-[1.25]">{a.mission}</p>
          </div>
        </div>
      </section>

      <section className="tilda-container pb-[20px] pt-[60px] lg:pt-[84px]">
        <p className="section-label !mb-[39px]">{a.whatWeDo.label}</p>
        <h2 className="section-title">{a.whatWeDo.heading}</h2>
        <ul className="mt-10 grid gap-[14px] md:grid-cols-2">
          {a.whatWeDo.items.map((item, index) => (
            <li key={index} className="border-l-[3px] border-gold bg-[#ecedf0] px-6 py-5 text-base leading-[1.55] text-navy">
              <RichTextView text={item} linkClassName="text-gold underline-offset-4 hover:underline" />
            </li>
          ))}
        </ul>
      </section>

      <section className="tilda-container pb-[20px] pt-[60px]">
        <p className="section-label !mb-[39px]">{a.numbers.label}</p>
        <h2 className="section-title">{a.numbers.heading}</h2>
        <div className="mt-10 grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {a.numbers.items.map((stat) => (
            <div key={stat.label} className="border border-gold bg-white p-7">
              <p className="text-[2rem] leading-tight text-gold">{stat.value}</p>
              <p className="mt-4 text-[15px] leading-[1.45] text-navy">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="tilda-container pb-[53px] pt-[60px]">
        <div className="mb-[52px]">
          <p className="section-label !mb-[39px]">{a.values.label}</p>
          <h2 className="section-title">{a.values.heading}</h2>
        </div>
        <div className="grid gap-[14px] sm:grid-cols-2 lg:grid-cols-3">
          {a.values.items.map((value, index) => (
            <article
              key={value.title}
              className={`flex min-h-[305px] flex-col items-center justify-between p-8 text-center ${
                index === 3 ? "bg-gold text-white" : index === 2 ? "border border-gold bg-white text-navy" : "bg-[#ecedf0] text-navy"
              }`}
            >
              <Image src={valueIcons[index]} alt="" width={54} height={54} className="h-[54px] w-[54px]" />
              <div>
                <h3 className="text-[26px] font-normal leading-tight">{value.title}</h3>
                <p className="mx-auto mt-3 max-w-[230px] text-[15px] leading-[1.45]">{value.text}</p>
              </div>
              <p className={`text-xs ${index === 3 ? "text-white/75" : "text-gold"}`}>
                {String(index + 1).padStart(2, "0")} - {a.values.valueWord}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="tilda-container pb-12 pt-12">
        <div className="grid gap-8 bg-navy px-10 pb-14 pt-7 text-white lg:grid-cols-[20.5%_1fr] lg:px-12">
          <p className="section-label !text-white/60">{a.philosophy.label}</p>
          <div className="lg:pt-7">
            <h2 className="max-w-[780px] text-[2.5rem] font-normal leading-[1.15] sm:text-[3rem]">
              {a.philosophy.headingBefore}
              <span className="text-gold">{a.philosophy.headingGold}</span>
              {a.philosophy.headingAfter}
            </h2>
            <p className="mt-10 max-w-[790px] text-base leading-[1.6] text-white/85">{a.philosophy.text}</p>
          </div>
        </div>
      </section>

      <RequisitesBlock className="tilda-container pb-20 pt-12" />
    </main>
  );
}
