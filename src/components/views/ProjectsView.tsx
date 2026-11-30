"use client";

import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CompletedProjects } from "@/components/CompletedProjects";
import { useLanguage } from "@/components/LanguageProvider";
import { TildaIn, TildaItem, TildaStagger } from "@/components/motion/TildaIn";
import { pagePath } from "@/lib/i18n";

export function ProjectsView() {
  const { locale, t } = useLanguage();

  return (
    <main className="pt-[90px] lg:pt-[84px]">
      <section className="bg-bg pb-16 pt-[68px] lg:pt-[84px]">
        <div className="tilda-container">
          <TildaStagger>
            <TildaItem style="fadeindown" speed="text">
              <Breadcrumbs className="lg:text-center" />
            </TildaItem>
            <TildaItem style="fadeindown" speed="title">
              <h1 className="mt-4 text-center text-[2.25rem] font-normal uppercase leading-[1.1] text-navy lg:mt-5 lg:text-[3.75rem]">
                {t.projectsPage.heading}
              </h1>
            </TildaItem>
          </TildaStagger>

          <div className="mt-[35px] grid gap-x-[22px] gap-y-[46px] md:grid-cols-2 lg:mt-[60px] lg:gap-y-[68px]">
            {t.projectsPage.cards.map((card, index) => (
              <TildaIn key={card.page} style="zoomin" delay={index * 0.05}>
                <Link href={pagePath(card.page, locale)} className="group block">
                  <div className="relative aspect-[343/239] overflow-hidden lg:aspect-[412/252]">
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width:768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="pt-[13px] lg:pt-[22px]">
                    <h2 className="text-[28.5px] font-medium leading-[1.2] text-navy lg:text-[1.875rem]">{card.title}</h2>
                    <p className="mt-[14px] max-w-[520px] text-[14px] font-medium leading-[1.45] text-navy lg:mt-[20px] lg:text-[15px]">
                      {card.text}
                    </p>
                  </div>
                </Link>
              </TildaIn>
            ))}
          </div>
        </div>
      </section>
      <CompletedProjects className="bg-[#ecedf0]" />
    </main>
  );
}
