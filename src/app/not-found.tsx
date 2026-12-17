import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[80svh] flex-col items-start justify-center pt-[var(--nav-height)]">
      <p className="eyebrow mb-4">404</p>
      <h1 className="headline">Out of frame.</h1>
      <p className="mt-6 text-lg text-muted">That page doesn&apos;t exist, or it&apos;s moved.</p>
      <Link href="/" className="btn mt-10">Back home</Link>
    </section>
  );
}
