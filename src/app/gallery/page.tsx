import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { categories, mediaUrl, photos } from "@/lib/media";

export const metadata: Metadata = { title: "Gallery" };

// Stage 1: static grid. Stage 3 adds category filters and the lightbox.
export default function GalleryPage() {
  return (
    <>
      <PageHeader eyebrow="Gallery" title="Every frame, in one place." intro={categories.join(" · ")} />
      <div className="container-page grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 xl:grid-cols-4">
        {photos.map((p) => (
          <figure key={p.id} className="overflow-hidden rounded-lg bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaUrl(p.file)} alt={p.alt} loading="lazy" className="aspect-square w-full object-cover" />
          </figure>
        ))}
      </div>
    </>
  );
}
