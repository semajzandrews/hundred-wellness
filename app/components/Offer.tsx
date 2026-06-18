import { IMG, px } from "./data";
import Reveal from "./Reveal";

const ITEMS = [
  {
    n: "01",
    title: "Botanicals & herbs",
    body: "Dried herbs, tinctures and teas for the small daily rituals. Picked for quality, kept simple.",
    img: IMG.botanicals,
    alt: "Fresh ginger and herbs arranged on marble",
    span: "lg:col-span-2",
    h: "h-[340px] lg:h-[420px]",
  },
  {
    n: "02",
    title: "Clean supplements",
    body: "Vitamins and supplements with labels you can actually read.",
    img: IMG.body,
    alt: "Soft natural body and skin care",
    span: "",
    h: "h-[340px] lg:h-[420px]",
  },
  {
    n: "03",
    title: "Everyday nourishment",
    body: "Wholesome grab-and-go and pantry staples for a better week.",
    img: IMG.nourish,
    alt: "Bright, healthy bowls of food",
    span: "",
    h: "h-[300px]",
  },
  {
    n: "04",
    title: "Apothecary & home",
    body: "Oils, candles and natural goods that make a space feel calmer.",
    img: IMG.apothecary,
    alt: "Candles, oils and lavender in soft light",
    span: "",
    h: "h-[300px]",
  },
  {
    n: "05",
    title: "Sip well",
    body: "Cold-pressed, infused and herbal. Small things that add up.",
    img: IMG.water,
    alt: "Sunlit glass of infused lemon and mint water",
    span: "",
    h: "h-[300px]",
  },
];

export default function Offer() {
  return (
    <section id="offer" className="with-rail relative bg-[var(--shell-2)] border-y border-[var(--rule)]">
      <div className="mx-auto max-w-[1180px] px-5 md:px-10 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">
          <div>
            <Reveal><span className="kicker">What we carry</span></Reveal>
            <Reveal delay={80}>
              <h2 className="h-display text-[clamp(2.1rem,5.5vw,3.4rem)] mt-3 text-[var(--ink)]">
                A short shelf,<br />chosen well.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p className="max-w-sm text-[0.98rem] leading-relaxed text-[var(--ink-2)]">
              We would rather carry a hundred things we trust than a thousand we do not.
              Ask us about anything. We will point you to what actually fits.
            </p>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {ITEMS.map((it, i) => (
            <Reveal
              key={it.n}
              delay={i * 70}
              className={`card overflow-hidden group ${it.span}`}
            >
              <div className={`photo ${it.h}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={px(it.img, 1100)}
                  alt={it.alt}
                  className="transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute top-3 left-3 disp text-[0.72rem] font-bold tracking-widest px-2.5 py-1 rounded-full bg-[rgba(244,239,230,0.92)] text-[var(--gold-2)] border border-[var(--rule)]">
                  {it.n}
                </div>
              </div>
              <div className="p-5">
                <h3 className="disp text-[1.18rem] font-bold text-[var(--ink)]">{it.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-[var(--ink-2)]">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
