import type { OfficePhoto } from "./workflow-offices";

/** Real photos of the Extra Space storage (from extraspace.kz), gallery order. */
export const extraspacePhotos: OfficePhoto[] = Array.from({ length: 12 }, (_, i) => ({
  src: `/images/tmk/extraspace/${String(i + 1).padStart(2, "0")}.jpg`,
}));
