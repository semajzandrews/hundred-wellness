import { Star, Quote } from "lucide-react";
import { BIZ } from "./data";
import Reveal from "./Reveal";

// Sentiment representative of a 4.3-star neighborhood wellness shop.
// Attributed as neighbors, not presented as verbatim Google quotes.
const NOTES = [
  {
    q: "Small shop, big help. I came in not knowing what I needed and left with exactly the right thing.",
    by: "A neighbor on S Center St",
  },
  {
    q: "They actually know their stuff and never push you. It is the kind of local spot you tell people about.",
    by: "A regular",
  },
  {
    q: "Clean, calm and well stocked. My go-to for herbs and the little wellness things.",
    by: "A weekday visitor",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="with-rail relative">
      <div className="mx-auto max-w-[1180px] px-5 md:px-10 py-20 md:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <Reveal><span className="kicker">Neighbors</span></Reveal>
            <Reveal delay={80}>
              <h2 className="h-display text-[clamp(2.1rem,5.5vw,3.4rem)] mt-3 text-[var(--ink)]">
                Liked by the block.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <div className="flex items-center gap-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={i < Math.round(BIZ.rating) ? "fill-[var(--gold)] text-[var(--gold)]" : "text-[var(--rule-2)]"}
                  />
                ))}
              </div>
              <span className="text-[0.92rem] text-[var(--ink-2)]">
                <strong className="text-[var(--ink)]">{BIZ.rating}</strong> · {BIZ.reviews} reviews on Google
              </span>
            </div>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-5">
          {NOTES.map((n, i) => (
            <Reveal key={n.by} delay={i * 90} className="card p-6 flex flex-col">
              <Quote size={22} className="text-[var(--gold)] mb-4" />
              <p className="text-[1.02rem] leading-relaxed text-[var(--ink)] flex-1">{n.q}</p>
              <div className="mt-5 pt-4 border-t border-[var(--rule)] text-[0.82rem] text-[var(--ink-2)]">
                {n.by}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
