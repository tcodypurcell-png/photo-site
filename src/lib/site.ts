// Your details, used across the site. Edit these freely.
export const site = {
  // Your live address. Update after your first deploy (or when you add a custom domain).
  // Used for link previews (iMessage, Instagram, etc.) and the sitemap.
  url: "https://cody-purcell.netlify.app",
  name: "Cody Purcell",
  tagline: "Photographer & Filmmaker",
  description:
    "Portraits, landscapes, events, action and aerial work by Cody Purcell, photographer and filmmaker.",
  email: "hello@example.com",          // TODO: your contact email
  instagram: "https://instagram.com/", // TODO: your Instagram URL
  location: "",                        // optional, e.g. "Based in Nashville, TN"

  // Optional hero video. Leave as null to use the first featured photo.
  // Example: { src: "videos/hero.mp4", poster: "videos/hero-poster.jpg" }
  // Keep it short (10–20s), muted-friendly, and under ~10 MB.
  heroVideo: null as null | { src: string; poster: string },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/videos/", label: "Videos" },
  { href: "/about/", label: "About" },
];
