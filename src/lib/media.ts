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
};

export const categories: string[] = data.categories;
export const photos: Photo[] = data.photos;
export const videos: Video[] = data.videos as Video[];
export const featuredPhotos = photos.filter((p) => p.featured);

export const mediaUrl = (file: string) => `/media/${file}`;
