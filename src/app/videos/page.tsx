import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import VideoGrid from "@/components/VideoGrid";
import { videos } from "@/lib/media";

export const metadata: Metadata = { title: "Videos" };

export default function VideosPage() {
  return (
    <>
      <PageHeader eyebrow="Videos" title="Stories in motion." intro="Films, recaps and aerial reels." />
      <VideoGrid videos={videos} />
    </>
  );
}
