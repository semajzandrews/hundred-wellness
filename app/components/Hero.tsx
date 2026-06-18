"use client";

import { useEffect, useRef } from "react";
import { MapPin, Star, ArrowDown } from "lucide-react";
import { BIZ, IMG, px } from "./data";

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    (async () => {
      const { gsap } = await import("gsap");
      ctx = gsap.context(() => {
        gsap.from(".hero-line", {
          yPercent: 110,
          opacity: 0,
          duration: 1.05,
          ease: "power3.out",
          stagger: 0.09,
        });
        gsap.from(".hero-meta", { y: 18, opacity: 0, duration: 0.9, delay: 0.5, ease: "power2.out" });
        gsap.from(".hero-photo", { scale: 1.12, opacity: 0, duration: 1.4, ease: "power2.out" });
        gsap.from(".hero-chip", { y: 12, opacity: 0, duration: 0.7, delay: 0.7, stagger: 0.08, ease: "power2.out" });
      }, root);
    })();
    return () => ctx?.revert();
  }, []);

  return (
    <section id="top" ref={root} className="with-rail relative min-h-[100svh] flex flex-col">
      <div className="bloom absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-[1180px] px-5 md:px-10 flex-1 grid lg:grid-cols-[1.05fr_0.95fr] gap-8 items-center pt-28 pb-12">
        {/* Left: type */}
        <div>
          <div className="hero-meta flex items-center gap-3 mb-6">
            <span className="kicker">City of Orange · New Jersey</span>
            <span className="h-px w-10 bg-[var(--gold)]" />
          </div>

          <h1 className="h-display text-[clamp(3.1rem,11vw,7rem)] text-[var(--ink)]">
            <span className="block overflow-hidden"><span className="hero-line block">A hundred</span></span>
            <span className="block overflow-hidden"><span className="hero-line block">small ways</span></span>
            <span className="block overflow-hidden">
              <span className="hero-line block">
                to feel <span className="text-[var(--gold-2)] italic" style={{ fontFamily: "var(--font-reader)" }}>well.</span>
              </span>
            </span>
          </h1>

          <p className="hero-meta mt-7 max-w-md text-[1.02rem] leading-relaxed text-[var(--ink-2)]">
            A small neighborhood wellness shop on S Center Street. Botanicals, clean
            supplements and everyday nourishment, chosen by hand and explained plainly.
            No noise, no hype. Just the good stuff.
          </p>

          <div className="hero-meta mt-8 flex flex-wrap items-center gap-3">
            <a href="#visit" className="btn-gold px-6 py-3.5 inline-flex items-center gap-2 text-[0.92rem]">
              Find the shop <MapPin size={16} />
            </a>
            <a href="#offer" className="btn-ghost px-6 py-3.5 text-[0.92rem]">
              What we carry
            </a>
          </div>

          <div className="hero-meta mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.86rem] text-[var(--ink-2)]">
            <span className="inline-flex items-center gap-2">
              <Star size={15} className="fill-[var(--gold)] text-[var(--gold)]" />
              <strong className="text-[var(--ink)]">{BIZ.rating}</strong> · {BIZ.reviews} neighbor reviews
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--moss)] tick" /> Open weekdays
            </span>
          </div>
        </div>

        {/* Right: full-height photo panel */}
        <div className="hero-photo photo photo-gold relative h-[42vh] min-h-[300px] lg:h-[74vh] rounded-[22px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={px(IMG.hero, 1400)} alt="Botanical bars and apothecary goods on a shelf at Hundred" />
          <div className="absolute left-4 bottom-4 right-4 flex flex-wrap gap-2">
            {["Botanicals", "Supplements", "Everyday goods"].map((c) => (
              <span
                key={c}
                className="hero-chip disp text-[0.7rem] font-bold tracking-wide px-3 py-1.5 rounded-full bg-[rgba(244,239,230,0.9)] text-[var(--ink)] border border-[var(--rule)]"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <div className="with-rail relative z-10 hidden md:block">
        <div className="mx-auto max-w-[1180px] px-10 pb-6">
          <span className="inline-flex items-center gap-2 text-[0.74rem] tracking-[0.2em] uppercase text-[var(--ink-2)]">
            <ArrowDown size={14} className="text-[var(--gold-2)]" /> Scroll
          </span>
        </div>
      </div>
    </section>
  );
}
