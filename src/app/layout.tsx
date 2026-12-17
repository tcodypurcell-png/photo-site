import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import { featuredPhotos } from "@/lib/media";
import { getImage } from "@/lib/images";

// next/font downloads Inter at build time and serves it from your own
// domain, so there's no request to Google when visitors load the site.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

// Link-preview image: the 1600px version of your first featured photo.
const previewFile = featuredPhotos[0]?.file;
const preview = previewFile ? getImage(previewFile)?.variants.find((v) => v.w >= 1600) ?? getImage(previewFile)?.variants.at(-1) : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
    images: preview ? [{ url: `/media/${preview.webp}`, width: preview.w, height: preview.h }] : undefined,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a0a0a", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
