"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { IconGlobe, IconMenu, IconClose, IconSearch, IconArrow } from "./Icons";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/suppliers", label: "Suppliers" },
  { href: "/my-rfqs", label: "My RFQs" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-line">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px]">
          <Link href="/" className="flex items-center gap-2 font-display font-bold text-[19px]" onClick={() => setOpen(false)}>
            <IconGlobe className="w-[22px] h-[22px] shrink-0 text-gold" />
            Xporte
          </Link>

          <nav className="hidden lg:flex gap-7 items-center" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-[14.5px] font-medium pb-1.5 border-b-2 transition-colors ${
                  isActive(l.href) ? "text-ink border-ink" : "text-slate border-transparent hover:text-ink"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3.5">
            <div className="flex items-center gap-2 border border-line rounded-md px-3.5 py-2 w-[240px] text-slate-light text-[13.5px]">
              <IconSearch className="w-[15px] h-[15px] opacity-70 shrink-0" />
              <span className="truncate">Search products, HS codes...</span>
            </div>
            <Link href="/rfq" className="btn btn-gold">
              Submit an RFQ <IconArrow />
            </Link>
          </div>

          <button
            className="lg:hidden flex items-center justify-center w-10 h-10 border border-line rounded-md text-ink shrink-0"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>

        {open && (
          <nav id="mobile-menu" className="lg:hidden flex flex-col gap-0.5 pb-5 pt-2 border-t border-line" aria-label="Mobile">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`py-3.5 px-1 text-[15.5px] font-medium border-b border-line ${
                  isActive(l.href) ? "text-gold-dark font-bold" : "text-ink"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link href="/rfq" onClick={() => setOpen(false)} className="btn btn-gold mt-3.5 w-full">
              Submit an RFQ <IconArrow />
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
