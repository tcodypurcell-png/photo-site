import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Gallery from "@/components/Gallery";
import { categories, photos } from "@/lib/media";
import { getImage } from "@/lib/images";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  // Attach size info here (on the server) so the lightbox knows each photo's dimensions.
  const items = photos.map((p) => ({ ...p, info: getImage(p.file) }));
  return (
    <>
      <PageHeader eyebrow="Gallery" title="Every frame, in one place." intro="Tap any photo to view it fullscreen." />
      <Gallery photos={items} categories={categories} />
    </>
  );
}
