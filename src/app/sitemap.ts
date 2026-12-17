import type { MetadataRoute } from "next";
import { navLinks, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return navLinks.map((l) => ({ url: new URL(l.href, site.url).toString(), changeFrequency: "monthly" }));
}
