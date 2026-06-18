"use client";

import { useEffect, useRef, useState } from "react";
import { IMG, px } from "./data";

const STEPS = [
  "Drink the water.",
  "Take the walk.",
  "Read the label.",
  "Ask the question.",
  "Choose the simple thing.",
];

export default function Ritual() {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started) {
            setStarted(true);
            if (reduce) {
              setN(100);
              return;
            }
            const dur = 1700;
            const t0 = performance.now();
            const tick = (t: number) => {
              const p = Math.min(1, (t - t0) / dur);
              const eased = 1 - Math.pow(1 - p, 3);
              setN(Math.round(eased * 100));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [started]);

  return (
    <section id="ritual" ref={ref} className="with-rail relative overflow-hidden">
      {/* backdrop image */}
      <div className="photo" style={{ position: "absolute", inset: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={px(IMG.smoothie, 1500)} alt="A calm moment with a fresh green drink beside a houseplant" style={{ position: "absolute", inset: 0, height: "100%" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(105deg, rgba(35,41,31,0.88), rgba(35,41,31,0.62) 55%, rgba(35,41,31,0.42))" }} />
      </div>

      <div className="relative z-10 mx-auto max-w-[1180px] px-5 md:px-10 py-24 md:py-36 grid lg:grid-cols-[1fr_0.9fr] gap-10 items-center">
        <div>
          <span className="kicker text-[var(--gold-3)]">Why we are called Hundred</span>
          <div className="mt-5 flex items-end gap-4">
            <span
              className="h-display text-[var(--shell)] leading-none tabular-nums"
              style={{ fontSize: "clamp(5rem,18vw,11rem)" }}
            >
              {n}
            </span>
            <span className="disp text-[var(--gold-3)] font-bold text-[1.2rem] mb-4">
              small habits
            </span>
          </div>
          <p className="mt-5 max-w-lg text-[1.05rem] leading-relaxed text-[rgba(244,239,230,0.86)]">
            Feeling well is not one big decision. It is a hundred small ones, repeated
            until they feel like nothing. We are here for those. Come in for one, leave
            with a couple more.
          </p>
        </div>

        <ol className="space-y-3">
          {STEPS.map((s, i) => (
            <li
              key={s}
              className="flex items-center gap-4 rounded-2xl border border-[rgba(244,239,230,0.18)] bg-[rgba(244,239,230,0.06)] backdrop-blur-sm px-5 py-4"
            >
              <span className="disp text-[var(--gold-3)] font-extrabold text-[1.05rem] tabular-nums w-7">
                {String((i + 1) * 20).padStart(2, "0")}
              </span>
              <span className="text-[rgba(244,239,230,0.92)] text-[1rem]">{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
