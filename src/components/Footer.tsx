import Link from "next/link";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="container-page flex flex-col gap-6 py-10 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <ul className="flex flex-wrap gap-6">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-text">{l.label}</Link>
            </li>
          ))}
          <li><a href={`mailto:${site.email}`} className="hover:text-text">Email</a></li>
          <li><a href={site.instagram} className="hover:text-text" rel="me noopener" target="_blank">Instagram</a></li>
        </ul>
      </div>
    </footer>
  );
}
