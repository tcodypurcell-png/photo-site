import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Videos" };

// Stage 4 adds the video grid and player.
export default function VideosPage() {
  return (
    <>
      <PageHeader eyebrow="Videos" title="Stories in motion." intro="Films, recaps and aerial reels." />
      <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="aspect-video rounded-xl border border-line bg-surface" aria-hidden />
        ))}
      </div>
    </>
  );
}
