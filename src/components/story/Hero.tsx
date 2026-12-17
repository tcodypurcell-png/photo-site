"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK, REDUCED } from "@/lib/gsap";
import { mediaUrl, type Photo } from "@/lib/media";
import Picture from "@/components/Picture";
import { site } from "@/lib/site";

// Full-screen opener. As you scroll, the media slowly zooms in and dims while
// your name drifts up and fades: scrubbed, so it tracks the scrollbar exactly.
export default function Hero({ photo }: { photo: Photo }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Intro on load (both modes): title fades up.
      gsap.from("[data-hero-title] > *", { opacity: 0, y: 30, duration: 1.1, stagger: 0.12, ease: "power3.out", delay: 0.1 });

      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        tl.to("[data-hero-media]", { scale: 1.18, ease: "none" }, 0)
          .to("[data-hero-shade]", { opacity: 0.85, ease: "none" }, 0)
          .to("[data-hero-title]", { y: -120, opacity: 0, ease: "none" }, 0);
      });

      mm.add(REDUCED, () => {
        // No autoplaying video for people who've asked for less motion.
        const v = root.current?.querySelector("video");
        v?.pause();
        gsap.to("[data-hero-title]", {
          opacity: 0,
          scrollTrigger: { trigger: root.current, start: "center top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  const video = site.heroVideo;

  return (
    <section ref={root} className="relative h-[100svh] min-h-[560px] overflow-hidden">
      <div data-hero-media className="absolute inset-0 will-change-transform">
        {video ? (
          <video
            className="h-full w-full object-cover"
            src={mediaUrl(video.src)}
            poster={mediaUrl(video.poster)}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
          />
        ) : (
          <Picture file={photo.file} alt={photo.alt} sizes="100vw" priority className="h-full w-full object-cover" />
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
      <div data-hero-shade className="absolute inset-0 bg-bg opacity-0" />

      <div className="container-page relative flex h-full items-end pb-20 sm:pb-28">
        <div data-hero-title>
          <h1 className="text-6xl font-bold tracking-tight sm:text-8xl lg:text-9xl" style={{ lineHeight: 0.95 }}>
            {site.name}
          </h1>
          <p className="mt-4 text-xl text-muted sm:text-2xl">{site.tagline}</p>
        </div>
      </div>

      <div aria-hidden className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.2em] text-muted">
        Scroll
      </div>
    </section>
  );
}
