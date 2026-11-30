"use client";

import Image from "next/image";
import { useState } from "react";
import { OfficeGallery, photoCaption } from "@/components/OfficeGallery";
import { useLanguage } from "@/components/LanguageProvider";
import { RichTextView } from "@/components/RichTextView";
import { workflowContacts } from "@/lib/site";
import { workflowOffices, type WorkflowOffice } from "@/lib/workflow-offices";

/** Workflow page: 8 locations, tenant app, contacts (TZ 4.5). */
export function WorkflowBlocks() {
  const { locale, t } = useLanguage();
  const w = t.workflow;
  const [gallery, setGallery] = useState<WorkflowOffice | null>(null);

  return (
    <>
      <section className="bg-[#ecedf0] pb-[72px] pt-[80px]">
        <div className="tilda-container">
          <p className="section-label">{w.offices.label}</p>
          <h2 className="section-title mt-7 lg:mt-[37px] lg:!text-[40px] lg:!leading-[1.5]">{w.offices.heading}</h2>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workflowOffices.map((office) => {
              const cover = office.photos[0];
              const name = office.name[locale];
              return (
                <article key={office.id} className="flex flex-col bg-white">
                  <figure className="relative aspect-[4/3] w-full overflow-hidden bg-[#d9dce1]">
                    {cover && (
                      <button
                        type="button"
                        onClick={() => setGallery(office)}
                        className="group absolute inset-0 block w-full"
                        aria-label={`${w.offices.openGallery}: ${name} (${office.photos.length} ${w.offices.photos})`}
                      >
                        <Image
                          src={cover.src}
                          alt={`${name}: ${office.address[locale]}`}
                          fill
                          quality={90}
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                        />
                        <span className="absolute right-2 top-2 bg-black/60 px-2 py-1 text-[11px] text-white">
                          {office.photos.length} {w.offices.photos}
                        </span>
                      </button>
                    )}
                    {cover && photoCaption(cover, w.offices) && (
                      <figcaption className="pointer-events-none absolute bottom-0 left-0 bg-black/55 px-2 py-1 text-[11px] text-white">
                        {photoCaption(cover, w.offices)}
                      </figcaption>
                    )}
                  </figure>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-[20px] font-medium text-navy">{name}</h3>
                    <p className="mt-2 text-sm leading-[1.5] text-navy">{office.address[locale]}</p>
                    {office.officeClass && (
                      <p className="mt-2 text-sm text-text-muted">
                        {w.offices.classLabel}: {office.officeClass}
                      </p>
                    )}
                    {office.photos.length > 1 && (
                      <button type="button" onClick={() => setGallery(office)} className="mt-3 w-fit text-left text-sm text-navy underline-offset-4 hover:text-gold hover:underline">
                        {w.offices.openGallery} ({office.photos.length})
                      </button>
                    )}
                    <div className="mt-auto pt-5 text-sm">
                      {office.url ? (
                        <a href={office.url} target="_blank" rel="noopener" data-company="workflow" className="text-gold hover:underline">
                          {w.offices.siteLink} ↗
                        </a>
                      ) : (
                        <a href={`tel:${workflowContacts.phone}`} className="text-gold hover:underline">
                          {w.offices.callLink}: {workflowContacts.phoneDisplay}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        {gallery && (
          <OfficeGallery title={gallery.name[locale]} photos={gallery.photos} start={0} onClose={() => setGallery(null)} />
        )}
      </section>

      <section className="bg-white pb-[72px] pt-[80px]">
        <div className="tilda-container grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="section-label">{w.app.label}</p>
            <h2 className="section-title mt-7">{w.app.heading}</h2>
          </div>
          <div className="text-base leading-[1.6] text-navy">
            <p>{w.app.text}</p>
            <a
              href={workflowContacts.appStore}
              target="_blank"
              rel="noopener"
              className="btn-primary mt-8 inline-flex h-[52px] items-center gap-2 px-7"
            >
              {w.app.appStore} <span aria-hidden>↗</span>
            </a>
            <p className="mt-6 text-sm text-text-muted">
              <RichTextView text={w.app.developedBy} linkClassName="text-gold hover:underline" />
            </p>
          </div>
        </div>
      </section>

      <section className="bg-navy pb-[64px] pt-[64px] text-white">
        <div className="tilda-container">
          <p className="section-label !text-white/60">{w.contact.label}</p>
          <h2 className="mt-6 text-[2rem] font-normal leading-tight sm:text-[2.5rem]">{w.contact.heading}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase text-gold">{w.contact.phoneLabel}</p>
              <a href={`tel:${workflowContacts.phone}`} className="mt-2 block text-2xl hover:text-gold">
                {workflowContacts.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase text-gold">{w.contact.instagramLabel}</p>
              <a
                href={workflowContacts.instagram}
                target="_blank"
                rel="noopener"
                data-company="workflow"
                className="mt-2 block text-2xl hover:text-gold"
              >
                {workflowContacts.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
