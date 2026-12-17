import Link from "next/link";
import { featuredPhotos, mediaUrl } from "@/lib/media";
import { site } from "@/lib/site";

// Stage 1: static layout. Stage 2 turns the hero and the
// featured sections into the pinned, scroll-driven story.
export default function Home() {
  const [hero, ...rest] = featuredPhotos;
  return (
    <>
      <section className="relative flex h-[100svh] min-h-[560px] items-end overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mediaUrl(hero.file)} alt={hero.alt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
        <div className="container-page relative pb-20 sm:pb-28">
          <h1 className="text-6xl font-bold tracking-tight sm:text-8xl lg:text-9xl" style={{ lineHeight: 0.95 }}>
            {site.name}
          </h1>
          <p className="mt-4 text-xl text-muted sm:text-2xl">{site.tagline}</p>
        </div>
      </section>

      {rest.map((p, i) => (
        <section key={p.id} className="container-page py-24 sm:py-32">
          <div className={`grid items-center gap-10 lg:grid-cols-12 ${i % 2 ? "lg:[&>figure]:order-2" : ""}`}>
            <figure className="overflow-hidden rounded-2xl shadow-2xl shadow-black/50 lg:col-span-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={mediaUrl(p.file)} alt={p.alt} loading="lazy" className="aspect-[3/2] w-full object-cover" />
            </figure>
            <div className="lg:col-span-4">
              <p className="eyebrow mb-3">{p.category}</p>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">{p.title}</h2>
              {p.caption && <p className="mt-4 text-lg text-muted">{p.caption}</p>}
            </div>
          </div>
        </section>
      ))}

      <section className="container-page py-24 text-center">
        <h2 className="headline">See the full body of work.</h2>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/gallery/" className="btn">Browse the gallery</Link>
          <Link href="/videos/" className="link self-center text-sm font-semibold">Watch videos ›</Link>
        </div>
      </section>
    </>
  );
}
