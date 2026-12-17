"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK, REDUCED } from "@/lib/gsap";
import { mediaUrl, type Photo } from "@/lib/media";

// Pinned section: a headline sits over a small framed image; as you scroll,
// the image grows to fill the whole screen and its caption slides in.
export default function ZoomReveal({ photo, kicker, headline }: { photo: Photo; kicker: string; headline: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=180%", scrub: 0.6, pin: true },
        });
        tl.fromTo("[data-zoom-frame]", { scale: 0.42 }, { scale: 1, ease: "power2.inOut", duration: 1 }, 0)
          .to("[data-zoom-headline]", { opacity: 0, y: -60, duration: 0.4 }, 0)
          .fromTo("[data-zoom-caption]", { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.3 }, 0.75)
          .to({}, { duration: 0.25 }); // short hold at the end before un-pinning
      });

      mm.add(REDUCED, () => {
        gsap.from("[data-zoom-caption]", {
          opacity: 0,
          duration: 0.6,
          scrollTrigger: { trigger: root.current, start: "top 60%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-[100svh] overflow-hidden">
      <div className="absolute inset-0 grid place-items-center">
        <div data-zoom-frame className="relative h-full w-full overflow-hidden rounded-[2rem] shadow-2xl shadow-black/60 will-change-transform">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mediaUrl(photo.file)} alt={photo.alt} loading="lazy" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg/70 via-transparent to-transparent" />
        </div>
      </div>

      <div data-zoom-headline className="pointer-events-none absolute inset-x-0 top-[12%] text-center">
        <p className="eyebrow mb-3">{kicker}</p>
        <h2 className="headline px-5">{headline}</h2>
      </div>

      <div data-zoom-caption className="container-page absolute inset-x-0 bottom-16 sm:bottom-24">
        <p className="eyebrow mb-3">{photo.category}</p>
        <h3 className="text-4xl font-bold tracking-tight sm:text-6xl">{photo.title}</h3>
        {photo.caption && <p className="mt-3 max-w-md text-lg text-muted">{photo.caption}</p>}
      </div>
    </section>
  );
}
