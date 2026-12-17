"use client";

import { useEffect, useRef, useState } from "react";
import Picture from "@/components/Picture";
import { embedUrl, mediaUrl, type Video } from "@/lib/media";

// Grid of video thumbnails. Nothing but the poster images loads until a
// visitor presses play. Then the video opens in a fullscreen-style player.
export default function VideoGrid({ videos }: { videos: Video[] }) {
  const [current, setCurrent] = useState<Video | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  // <dialog> gives us Esc-to-close, a focus trap and a backdrop for free.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (current && !d.open) d.showModal();
    if (!current && d.open) d.close();
  }, [current]);

  const close = () => {
    setCurrent(null);
    opener.current?.focus(); // put keyboard focus back on the thumbnail
  };

  if (videos.length === 0) {
    return <p className="container-page text-muted">Videos coming soon.</p>;
  }

  const embed = current ? embedUrl(current.src) : null;

  return (
    <>
      <ul className="container-page grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((v, i) => (
          <li key={v.id}>
            <button
              type="button"
              className="group block w-full text-left"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setCurrent(v);
              }}
            >
              <div className="relative overflow-hidden rounded-xl bg-surface shadow-xl shadow-black/40">
                <Picture
                  file={v.poster}
                  alt=""
                  priority={i === 0}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/30" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-text/15 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                    <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-text" aria-hidden><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" /></svg>
                  </span>
                </span>
                {v.duration && (
                  <span className="absolute bottom-3 right-3 rounded-md bg-black/60 px-2 py-0.5 text-xs font-medium tabular-nums backdrop-blur">
                    {v.duration}
                  </span>
                )}
              </div>
              <span className="mt-4 block text-sm font-semibold text-accent">{v.category}</span>
              <span className="mt-1 block text-xl font-semibold tracking-tight">
                <span className="sr-only">Play video: </span>
                {v.title}
              </span>
              {v.caption && <span className="mt-1 block text-muted">{v.caption}</span>}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()} // click backdrop to close
        aria-label={current?.title ?? "Video player"}
        className="video-dialog m-auto w-[min(92vw,1400px)] max-w-none bg-transparent p-0 text-text"
      >
        {current && (
          <div>
            <div className="mb-3 flex items-center justify-between gap-4">
              <h2 className="truncate text-base font-semibold">{current.title}</h2>
              <button
                type="button"
                onClick={close}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-surface text-muted hover:text-text"
                aria-label="Close video"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </div>
            <div className="aspect-video overflow-hidden rounded-xl bg-black shadow-2xl">
              {embed ? (
                <iframe
                  src={embed}
                  title={current.title}
                  className="h-full w-full"
                  allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                  allowFullScreen
                />
              ) : (
                <video
                  key={current.id}
                  src={mediaUrl(current.src)}
                  poster={mediaUrl(current.poster)}
                  className="h-full w-full"
                  controls
                  autoPlay
                  playsInline
                  preload="auto"
                />
              )}
            </div>
            {current.caption && <p className="mt-3 text-sm text-muted">{current.caption}</p>}
          </div>
        )}
      </dialog>
    </>
  );
}
