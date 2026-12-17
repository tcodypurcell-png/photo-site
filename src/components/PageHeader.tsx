export default function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <header className="container-page pb-12 pt-[calc(var(--nav-height)+4rem)] sm:pb-16 sm:pt-[calc(var(--nav-height)+6rem)]">
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h1 className="headline max-w-4xl">{title}</h1>
      {intro && <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">{intro}</p>}
    </header>
  );
}
