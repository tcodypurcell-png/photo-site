"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";
import Picture from "@/components/Picture";
import type { ImageInfo } from "@/lib/images";
import { mediaUrl, type Photo } from "@/lib/media";

type Item = Photo & { info?: ImageInfo };
const ALL = "All";
const slug = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

export default function Gallery({ photos, categories }: { photos: Item[]; categories: string[] }) {
  const [active, setActive] = useState(ALL);
  const [index, setIndex] = useState(-1); // -1 = lightbox closed

  // Filter is mirrored in the URL (e.g. /gallery/#aerial) so you can send
  // a client a link straight to one category.
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1);
      setActive(categories.find((c) => slug(c) === h) ?? ALL);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [categories]);

  const choose = useCallback((c: string) => {
    setActive(c);
    history.replaceState(null, "", c === ALL ? window.location.pathname : `#${slug(c)}`);
  }, []);

  const shown = useMemo(() => (active === ALL ? photos : photos.filter((p) => p.category === active)), [photos, active]);
  const counts = useMemo(
    () => Object.fromEntries(categories.map((c) => [c, photos.filter((p) => p.category === c).length])),
    [photos, categories],
  );

  const slides = useMemo(
    () =>
      shown.map((p) => ({
        src: p.info ? mediaUrl(p.info.variants.at(-1)!.webp) : mediaUrl(p.file),
        width: p.info?.width,
        height: p.info?.height,
        srcSet: p.info?.variants.map((v) => ({ src: mediaUrl(v.webp), width: v.w, height: v.h })),
        alt: p.alt,
        title: p.title,
        description: p.caption || undefined,
      })),
    [shown],
  );

  return (
    <>
      {/* Category filters */}
      <div className="container-page sticky top-[var(--nav-height-compact)] z-30 -mt-4 mb-8 py-4">
        <div role="group" aria-label="Filter by category" className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[ALL, ...categories].map((c) => {
            const on = c === active;
            const n = c === ALL ? photos.length : counts[c];
            if (c !== ALL && !n) return null;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={on}
                onClick={() => choose(c)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium backdrop-blur-xl transition-colors ${
                  on ? "bg-text text-bg" : "bg-surface/80 text-muted hover:text-text"
                }`}
              >
                {c} <span className={on ? "text-bg/60" : "text-muted/60"}>{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {active === ALL ? "photos" : `${active} photos`}
      </p>

      {/* Masonry grid: CSS columns keep each photo at its natural shape */}
      <ul key={active} className="container-page columns-2 gap-2 sm:gap-3 md:columns-3 xl:columns-4">
        {shown.map((p, i) => (
          <li
            key={p.id}
            className="gallery-item mb-2 break-inside-avoid sm:mb-3"
            style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}
          >
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block w-full overflow-hidden rounded-lg bg-surface"
              aria-label={`Open ${p.title} in fullscreen`}
            >
              <Picture
                file={p.file}
                alt={p.alt}
                priority={i < 2}
                sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="text-sm font-semibold">{p.title}</span>
                <span className="text-xs text-text/70">{p.category}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides}
        plugins={[Zoom, Captions, Counter]}
        on={{ view: ({ index: i }) => setIndex(i) }}
        carousel={{ finite: false, padding: "48px" }}
        animation={{ swipe: 350 }}
        controller={{ closeOnBackdropClick: true, closeOnPullDown: true }}
        captions={{ descriptionTextAlign: "start" }}
        className="lightbox"
      />
    </>
  );
}
