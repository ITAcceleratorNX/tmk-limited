"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "@/components/LanguageProvider";
import type { OfficePhoto } from "@/lib/workflow-offices";

/** Caption required by TZ 6: «визуализация» for renders, author credit for CC BY photos. */
export function photoCaption(photo: OfficePhoto, labels: { visualization: string; photoBy: string }) {
  if (photo.visualization) return labels.visualization;
  if (photo.credit) return `${labels.photoBy}: ${photo.credit.author}, ${photo.credit.license}`;
  return undefined;
}

/** Full-screen gallery of one office, photos in file-number order. */
export function OfficeGallery({
  title,
  photos,
  start,
  onClose,
}: {
  title: string;
  photos: OfficePhoto[];
  start: number;
  onClose: () => void;
}) {
  const { t } = useLanguage();
  const o = t.workflow.offices;
  const [index, setIndex] = useState(start);
  const photo = photos[index];
  const caption = photoCaption(photo, o);

  const go = useCallback((step: number) => setIndex((i) => (i + step + photos.length) % photos.length), [photos.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [go, onClose]);

  const navButton =
    "absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-black/50 text-2xl text-white transition-colors hover:bg-gold";

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-[110] flex flex-col bg-black/95 text-white">
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <p className="min-w-0 truncate text-sm sm:text-base">
          {title} · {index + 1} / {photos.length}
        </p>
        <button type="button" onClick={onClose} aria-label={t.nav.close} className="flex h-10 w-10 shrink-0 items-center justify-center text-3xl leading-none hover:text-gold">
          ×
        </button>
      </div>

      <figure className="relative mx-auto min-h-0 w-full max-w-[1400px] flex-1">
        <Image key={photo.src} src={photo.src} alt={`${title}, ${o.photos} ${index + 1}`} fill quality={90} className="object-contain" sizes="(max-width:1400px) 100vw, 1400px" />
        {caption && (
          <figcaption className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/60 px-3 py-1 text-xs text-white/90">
            {photo.credit ? (
              <a href={photo.credit.source} target="_blank" rel="noopener" className="underline-offset-2 hover:underline">
                {caption}
              </a>
            ) : (
              caption
            )}
          </figcaption>
        )}
        {photos.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label={o.prev} className={`${navButton} left-2 sm:left-4`}>
              ‹
            </button>
            <button type="button" onClick={() => go(1)} aria-label={o.next} className={`${navButton} right-2 sm:right-4`}>
              ›
            </button>
          </>
        )}
      </figure>

      <div className="flex gap-2 overflow-x-auto px-4 py-3 sm:justify-center sm:px-6">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`${o.photos} ${i + 1}`}
            aria-current={i === index || undefined}
            className={`relative h-14 w-20 shrink-0 overflow-hidden border-2 ${i === index ? "border-gold" : "border-transparent opacity-60 hover:opacity-100"}`}
          >
            <Image src={p.src} alt="" fill className="object-cover" sizes="80px" />
          </button>
        ))}
      </div>
    </div>,
    document.body,
  );
}
