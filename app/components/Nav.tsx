"use client";

import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { BIZ } from "./data";

const LINKS = [
  { href: "#story", label: "Shop" },
  { href: "#offer", label: "What we carry" },
  { href: "#ritual", label: "The Hundred" },
  { href: "#reviews", label: "Neighbors" },
  { href: "#visit", label: "Visit" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      {/* ── Left rail (desktop, lane signature) ── */}
      <aside className="rail hidden md:flex flex-col items-center justify-between py-6">
        <a href="#top" aria-label="Hundred — top" className="block">
          <span className="disp text-[1.05rem] font-extrabold tracking-tight text-[var(--ink)]">
            H<span className="text-[var(--gold-2)]">.</span>
          </span>
        </a>
        <nav className="flex-1 flex items-center">
          <span className="rail-vert select-none">Hundred · Orange NJ</span>
        </nav>
        <a
          href={BIZ.phoneHref}
          aria-label={`Call Hundred at ${BIZ.phone}`}
          className="grid place-items-center h-10 w-10 rounded-full border border-[var(--rule-2)] hover:border-[var(--gold)] hover:bg-[rgba(212,165,116,0.12)] transition-colors"
        >
          <Phone size={15} className="text-[var(--ink)]" />
        </a>
      </aside>

      {/* ── Top bar (links live here, with-rail offset on desktop) ── */}
      <header
        className={`with-rail fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[rgba(244,239,230,0.86)] backdrop-blur-md border-b border-[var(--rule)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1180px] px-5 md:px-10 h-16 flex items-center justify-between">
          <a href="#top" className="disp font-extrabold tracking-tight text-[1.25rem] text-[var(--ink)]">
            Hundred
            <span className="ml-2 align-middle text-[0.6rem] font-bold tracking-[0.24em] uppercase text-[var(--gold-2)]">
              Wellness
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="disp text-[0.82rem] font-semibold text-[var(--ink-2)] hover:text-[var(--gold-2)] transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a href={BIZ.phoneHref} className="btn-gold text-[0.82rem] px-4 py-2 inline-flex items-center gap-2">
              <Phone size={14} /> Call the shop
            </a>
          </nav>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            className="lg:hidden grid place-items-center h-10 w-10 rounded-full border border-[var(--rule-2)] text-[var(--ink)]"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* mobile sheet */}
        <div
          className={`lg:hidden overflow-hidden transition-[max-height] duration-500 bg-[rgba(244,239,230,0.97)] backdrop-blur-md ${
            open ? "max-h-96 border-b border-[var(--rule)]" : "max-h-0"
          }`}
        >
          <div className="px-6 py-4 flex flex-col gap-1">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="disp font-semibold text-[var(--ink)] py-2 border-b border-[var(--rule)] last:border-0"
              >
                {l.label}
              </a>
            ))}
            <a
              href={BIZ.phoneHref}
              className="btn-gold mt-3 px-4 py-3 inline-flex items-center justify-center gap-2"
            >
              <Phone size={15} /> {BIZ.phone}
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
