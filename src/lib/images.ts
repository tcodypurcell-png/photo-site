import manifest from "@/generated/images.json";
import { mediaUrl } from "@/lib/media";

export type ImageInfo = {
  width: number;
  height: number;
  blur: string;
  variants: { w: number; h: number; avif: string; webp: string }[];
};

const images = manifest as Record<string, ImageInfo>;

export function getImage(file: string): ImageInfo | undefined {
  return images[file];
}

export function srcSet(info: ImageInfo, format: "avif" | "webp") {
  return info.variants.map((v) => `${mediaUrl(v[format])} ${v.w}w`).join(", ");
}

// Pick a reasonable default (used by older browsers and as the <img src>).
export function fallbackSrc(info: ImageInfo) {
  const v = info.variants.find((x) => x.w >= 960) ?? info.variants.at(-1)!;
  return mediaUrl(v.webp);
}
