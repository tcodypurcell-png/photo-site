"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { type Photo } from "@/lib/media";
import Picture from "@/components/Picture";

// Pinned film strip: scrolling down slides the row of images sideways.
// Fallback (no JS / reduced motion): a swipeable row with scroll-snap.
export default function HorizontalScroll({ photos, kicker, headline }: { photos: Photo[]; kicker: string; headline: string }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = track.current!;
        root.current?.setAttribute("data-animated", "");
        // How far the strip needs to travel so the last image ends at the right edge.
        const distance = () => el.scrollWidth - window.innerWidth;

        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.6,
            pin: true,
            invalidateOnRefresh: true, // recalculate on resize/rotate
          },
        });

        return () => root.current?.removeAttribute("data-animated");
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="group relative flex min-h-[100svh] flex-col justify-center overflow-hidden py-20">
      <div className="container-page mb-10 sm:mb-14">
        <p className="eyebrow mb-3">{kicker}</p>
        <h2 className="headline max-w-3xl">{headline}</h2>
      </div>

      <div className="overflow-x-auto [scrollbar-width:none] group-data-[animated]:overflow-visible [&::-webkit-scrollbar]:hidden snap-x snap-mandatory group-data-[animated]:snap-none">
        <div ref={track} className="flex w-max gap-4 px-5 will-change-transform sm:gap-6 sm:px-8 lg:px-12">
          {photos.map((p) => (
            <figure key={p.id} className="w-[78vw] shrink-0 snap-center sm:w-[56vw] lg:w-[40vw]">
              <div className="overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
                <Picture file={p.file} alt={p.alt} sizes="(min-width: 1024px) 40vw, (min-width: 640px) 56vw, 78vw" className="aspect-[3/2] w-full object-cover" />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                <span className="text-lg font-semibold tracking-tight">{p.title}</span>
                <span className="text-sm text-muted">{p.category}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
