import data from "@content/media.json";

// The shape of each entry in content/media.json.
export type Photo = {
  id: string;
  title: string;
  category: string;
  caption: string;
  alt: string;          // describe the image for screen readers
  file: string;         // path inside public/media/, e.g. "photos/beach.jpg"
  featured?: boolean;   // true = can appear in the Home scroll story
};

export type Video = {
  id: string;
  title: string;
  category: string;
  caption: string;
  src: string;          // "videos/clip.mp4" or a Vimeo/YouTube URL
  poster: string;       // thumbnail image path inside public/media/
  duration?: string;    // optional label shown on the thumbnail, e.g. "3:42"
};

// If a video's src is a YouTube or Vimeo link, return a privacy-friendly
// embed URL for it; otherwise null (meaning it's a file we host ourselves).
export function embedUrl(src: string): string | null {
  const yt = src.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0&modestbranding=1`;
  const vimeo = src.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1&dnt=1${vimeo[2] ? `&h=${vimeo[2]}` : ""}`;
  return null;
}

export const categories: string[] = data.categories;
export const photos: Photo[] = data.photos;
export const videos: Video[] = data.videos as Video[];
export const featuredPhotos = photos.filter((p) => p.featured);

export const mediaUrl = (file: string) => `/media/${file}`;
