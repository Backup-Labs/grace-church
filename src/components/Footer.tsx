import Link from "next/link";
import { church, nav, services } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 border-b border-navy-line py-12 sm:flex-row sm:items-end sm:justify-between lg:py-20">
          <div>
            <Link href="/" className="text-4xl font-semibold leading-none tracking-tight sm:text-5xl lg:text-6xl">{church.name}</Link>
            <p className="mt-3 text-soft">{church.tagline}</p>
          </div>
          <Link href="/visit" className="inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-accent px-5 text-sm font-semibold text-navy hover:brightness-105">
            Plan a visit
          </Link>
        </div>

        <div className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-3">
          <nav aria-label="Footer">
            <h2 className="mb-4 text-sm font-semibold text-accent">Explore</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-soft">
              {[...nav, { label: "Give", href: "/give" }].map(({ href, label }) => (
                <li key={href}><Link href={href} className="hover:text-white hover:underline">{label}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="mb-4 text-sm font-semibold text-accent">Service times</h2>
            <ul className="space-y-3 text-sm text-soft">
              {services.map(({ label, time }) => (
                <li key={label}>{label} <span aria-hidden="true">&middot;</span> {time}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-sm font-semibold text-accent">Contact</h2>
            <address className="space-y-3 text-sm text-soft not-italic">
              <p>{church.address}</p>
              <p><a href={`tel:${church.phone.replace(/[^+\d]/g, "")}`} className="hover:text-white hover:underline">{church.phone}</a></p>
              <p><a href={`mailto:${church.email}`} className="break-all hover:text-white hover:underline">{church.email}</a></p>
            </address>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-navy-line py-5 text-xs text-soft">
          <p>&copy; 2026 {church.name}</p>
          <a href="#top" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-navy-line px-4 hover:text-white">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
