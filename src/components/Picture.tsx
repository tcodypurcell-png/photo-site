import { fallbackSrc, getImage, srcSet } from "@/lib/images";
import { mediaUrl } from "@/lib/media";

type Props = {
  file: string;              // path from media.json, e.g. "photos/beach.jpg"
  alt: string;
  sizes: string;             // how wide the image shows, e.g. "(min-width: 1024px) 50vw, 100vw"
  className?: string;
  priority?: boolean;        // true only for the first big image on a page
};

// Responsive image: the browser picks AVIF (smallest) or WebP, at the width
// that matches the screen. A blurred preview shows until the real image loads,
// and width/height are set so the page doesn't jump around while loading.
export default function Picture({ file, alt, sizes, className = "", priority = false }: Props) {
  const info = getImage(file);
  if (!info) {
    // Not processed yet (e.g. dev server started before adding it): show the original.
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={mediaUrl(file)} alt={alt} className={className} loading={priority ? "eager" : "lazy"} />;
  }
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={srcSet(info, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(info, "webp")} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={fallbackSrc(info)}
        alt={alt}
        width={info.width}
        height={info.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={className}
        style={{ backgroundImage: `url(${info.blur})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
    </picture>
  );
}
