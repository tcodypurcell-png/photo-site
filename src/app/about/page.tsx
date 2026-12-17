import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title={`Hi, I'm ${site.name.split(" ")[0]}.`} />
      <div className="container-page grid gap-16 lg:grid-cols-12">
        <div className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-7 sm:text-xl">
          {/* TODO: replace with your bio */}
          <p>
            <span className="text-text">I'm a photographer and filmmaker</span> working across portraits,
            landscapes, events, action and aerial. This is placeholder text. Swap in a few sentences about who you
            are, how you work, and who you love working with.
          </p>
          <p>Available for commissions, events and collaborations.</p>
        </div>
        <aside className="lg:col-span-4 lg:col-start-9">
          <h2 className="eyebrow mb-6">Get in touch</h2>
          <ul className="space-y-4 text-lg">
            <li><a className="link" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a className="link" href={site.instagram} target="_blank" rel="me noopener">Instagram</a></li>
          </ul>
          <a href={`mailto:${site.email}`} className="btn mt-10">Book a shoot</a>
        </aside>
      </div>
    </>
  );
}
