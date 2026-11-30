"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { OfficeGallery } from "@/components/OfficeGallery";
import { extraspacePhotos } from "@/lib/extraspace-photos";

/** Valar Group page: photo grid of the Extra Space storage, opens the full-screen gallery. */
export function ExtraSpacePhotos() {
  const { t } = useLanguage();
  const [start, setStart] = useState<number | null>(null);
  const title = t.extraspacePhotos.heading;

  return (
    <section className="bg-white pb-[72px] pt-[80px]">
      <div className="tilda-container">
        <p className="section-label">{t.extraspacePhotos.label}</p>
        <h2 className="section-title mt-7 lg:mt-[37px] lg:!text-[40px] lg:!leading-[1.5]">{title}</h2>
        <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {extraspacePhotos.slice(0, 8).map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setStart(index)}
              aria-label={`${title}, ${t.workflow.offices.photos} ${index + 1}`}
              className="group relative aspect-[4/3] overflow-hidden bg-[#d9dce1]"
            >
              <Image
                src={photo.src}
                alt={`Extra Space, ${t.workflow.offices.photos} ${index + 1}`}
                fill
                quality={90}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
              />
              {index === 7 && extraspacePhotos.length > 8 && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-lg text-white">
                  +{extraspacePhotos.length - 8}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      {start !== null && <OfficeGallery title={title} photos={extraspacePhotos} start={start} onClose={() => setStart(null)} />}
    </section>
  );
}
