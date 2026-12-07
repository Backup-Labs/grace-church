"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { church, nav } from "@/lib/content";

const links = [{ label: "Home", href: "/" }, ...nav, { label: "Give", href: "/give" }];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-md"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="/" onClick={() => setOpen(false)} className="flex min-w-0 items-center gap-3">
          <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-navy text-accent">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 3v18M6 9h12" />
            </svg>
          </span>
          <span className="text-sm font-semibold leading-tight tracking-tight text-navy sm:text-base">{church.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex xl:gap-3">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="border-b border-transparent px-2 py-2 text-sm font-medium text-muted transition-colors hover:text-navy aria-[current=page]:border-accent aria-[current=page]:text-navy xl:px-3"
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link href="/visit" className="hidden min-h-10 items-center rounded-full bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-mid lg:inline-flex">
          Plan a visit
        </Link>
        <button
          ref={menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-navy lg:hidden"
        >
          {open ? "Close" : "Menu"} <span aria-hidden="true">{open ? "×" : "+"}</span>
        </button>
      </div>

      <div id="mobile-navigation" hidden={!open} className="absolute inset-x-0 top-full border-b border-line bg-white lg:hidden">
        <nav aria-label="Mobile" className="mx-auto grid max-h-[75svh] max-w-7xl grid-cols-2 gap-2 overflow-auto px-4 py-4 sm:px-6">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-between gap-2 rounded-xl bg-wash px-4 text-sm font-semibold text-navy aria-[current=page]:bg-navy aria-[current=page]:text-white"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
