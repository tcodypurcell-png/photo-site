import Link from "next/link";
import { featuredPhotos } from "@/lib/media";
import Hero from "@/components/story/Hero";
import ZoomReveal from "@/components/story/ZoomReveal";
import Crossfade from "@/components/story/Crossfade";
import HorizontalScroll from "@/components/story/HorizontalScroll";
import Reveal from "@/components/story/Reveal";

// The Home scroll story is built automatically from photos marked
// "featured": true in content/media.json, in the order they appear there:
//   1st        → hero (unless a hero video is set in src/lib/site.ts)
//   2nd        → zoom reveal
//   3rd–5th    → crossfade
//   the rest   → sideways film strip
// Feature 8–12 photos for the best result. Reorder the file to reorder the story.
export default function Home() {
  const [hero, zoom, ...more] = featuredPhotos;
  const crossfade = more.slice(0, 3);
  const strip = more.length > 3 ? more.slice(3) : more;

  return (
    <>
      <Hero photo={hero} />

      <Reveal className="container-page py-32 text-center sm:py-44">
        <p className="eyebrow mb-4">Selected work</p>
        <p className="mx-auto max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Real moments, <span className="text-muted">honest light, and the stories in between.</span>
        </p>
      </Reveal>

      {zoom && <ZoomReveal photo={zoom} kicker="Up close" headline="Every detail matters." />}

      {crossfade.length > 0 && <Crossfade photos={crossfade} kicker="Across the work" />}

      {strip.length > 0 && <HorizontalScroll photos={strip} kicker="On location" headline="From the ground to the sky." />}

      <Reveal className="container-page py-32 text-center sm:py-44">
        <h2 className="headline">See the full body of work.</h2>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/gallery/" className="btn">Browse the gallery</Link>
          <Link href="/videos/" className="link self-center text-sm font-semibold">Watch videos ›</Link>
        </div>
      </Reveal>
    </>
  );
}
