"use client";

import { TildaIn } from "@/components/motion/TildaIn";
import { useLanguage } from "@/components/LanguageProvider";

/** «Завершённые проекты»: one line per company, no figures and no links (TZ 4.2, 4.4). */
export function CompletedProjects({ className = "bg-bg" }: { className?: string }) {
  const { t } = useLanguage();

  return (
    <section id="completed-projects" className={`scroll-mt-[84px] py-14 lg:py-[72px] ${className}`}>
      <div className="tilda-container">
        <p className="section-label">{t.completed.label}</p>
        <h2 className="section-title mt-4 lg:mt-7">{t.completed.heading}</h2>
        <TildaIn style="fadeindown" speed="text">
          <ul className="mt-8 max-w-[860px] border-t border-[#d6d8db] lg:mt-10">
            {t.completed.items.map((item) => (
              <li key={item} className="border-b border-[#d6d8db] py-4 text-[15px] leading-[1.5] text-navy sm:text-base">
                {item}
              </li>
            ))}
          </ul>
        </TildaIn>
      </div>
    </section>
  );
}
