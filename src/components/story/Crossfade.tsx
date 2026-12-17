"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { type Photo } from "@/lib/media";
import Picture from "@/components/Picture";

// Pinned split-screen: images stack on one side and crossfade (with a gentle
// zoom) as you scroll, while the matching caption slides in beside them.
// Without motion (or on reduced-motion), it's simply a list of image + caption.
export default function Crossfade({ photos, kicker }: { photos: Photo[]; kicker: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Desktop only: on phones the plain stacked list reads better than a pinned split.
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const imgs = gsap.utils.toArray<HTMLElement>("[data-xf-img]");
        const caps = gsap.utils.toArray<HTMLElement>("[data-xf-cap]");
        root.current?.setAttribute("data-animated", "");

        gsap.set(imgs.slice(1), { opacity: 0, scale: 1.08 });
        gsap.set(caps.slice(1), { opacity: 0, y: 40 });

        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: `+=${photos.length * 90}%`, scrub: 0.6, pin: true },
        });
        for (let i = 1; i < imgs.length; i++) {
          tl.to(imgs[i - 1], { opacity: 0, scale: 0.96, duration: 1 })
            .to(caps[i - 1], { opacity: 0, y: -40, duration: 0.6 }, "<")
            .to(imgs[i], { opacity: 1, scale: 1, duration: 1 }, "<")
            .to(caps[i], { opacity: 1, y: 0, duration: 0.6 }, "<0.4")
            .to({}, { duration: 0.6 }); // hold each image a moment
        }
        return () => root.current?.removeAttribute("data-animated");
      });
    },
    { scope: root },
  );

  // Two layouts share this markup. By default (phones, reduced motion, no JS)
  // it's a simple grid of image + caption cards. When the animation runs, the
  // `data-animated` attribute switches it to the pinned split-screen layout
  // (the `group-data-[animated]:` classes). Tailwind needs each class written
  // out in full, so they are long but literal.
  return (
    <section ref={root} className={`group relative group-data-[animated]:h-[100svh]`}>
      <div className={`container-page grid h-full items-center gap-10 py-24 group-data-[animated]:grid-cols-12 group-data-[animated]:py-0`}>
        <p className={`eyebrow group-data-[animated]:hidden`}>{kicker}</p>
        <div className={`grid gap-6 sm:grid-cols-3 group-data-[animated]:relative group-data-[animated]:col-span-7 group-data-[animated]:block group-data-[animated]:aspect-[4/5] group-data-[animated]:max-h-[78svh]`}>
          {photos.map((p) => (
            <figure
              key={p.id}
              data-xf-img
              className={`overflow-hidden rounded-2xl bg-surface shadow-2xl shadow-black/50 will-change-transform group-data-[animated]:absolute group-data-[animated]:inset-0`}
            >
              <Picture file={p.file} alt={p.alt} sizes="(min-width: 1024px) 50vw, (min-width: 640px) 33vw, 100vw" className={`aspect-[4/5] w-full object-cover group-data-[animated]:h-full`} />
              <figcaption className={`px-5 py-4 group-data-[animated]:hidden`}>
                <p className="text-sm font-semibold text-accent">{p.category}</p>
                <p className="mt-1 text-xl font-bold tracking-tight">{p.title}</p>
                {p.caption && <p className="mt-1 text-muted">{p.caption}</p>}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className={`relative hidden group-data-[animated]:col-span-4 group-data-[animated]:col-start-9 group-data-[animated]:block group-data-[animated]:h-64`}>
          <p className="eyebrow absolute -top-12">{kicker}</p>
          {photos.map((p) => (
            <div key={p.id} data-xf-cap className="absolute inset-x-0 top-0">
              <p className="mb-3 text-sm font-semibold text-accent">{p.category}</p>
              <h3 className="text-4xl font-bold tracking-tight xl:text-5xl">{p.title}</h3>
              {p.caption && <p className="mt-4 text-lg text-muted">{p.caption}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
