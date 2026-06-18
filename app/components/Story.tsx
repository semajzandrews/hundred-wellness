import { IMG, px } from "./data";
import Reveal from "./Reveal";

export default function Story() {
  return (
    <section id="story" className="with-rail relative">
      <div className="mx-auto max-w-[1180px] px-5 md:px-10 py-20 md:py-28 grid lg:grid-cols-[0.92fr_1.08fr] gap-10 lg:gap-16 items-center">
        {/* image */}
        <Reveal className="photo photo-gold rounded-[22px] h-[58vh] min-h-[340px] order-2 lg:order-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={px(IMG.story, 1200)} alt="A neighbor browsing the shelves with a basket at Hundred" />
        </Reveal>

        {/* copy */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="kicker">The shop</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h-display text-[clamp(2.1rem,5.5vw,3.4rem)] mt-4 text-[var(--ink)]">
              A small corner of Orange,
              <br className="hidden sm:block" /> stocked with care.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 text-[1.04rem] leading-relaxed text-[var(--ink-2)] max-w-lg">
              Hundred is a tucked-away wellness shop in the heart of City of Orange.
              We keep the shelves tight on purpose. Everything here is something we
              would reach for ourselves, from botanicals and clean supplements to
              the everyday goods that quietly make a week feel better.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-4 text-[1.04rem] leading-relaxed text-[var(--ink-2)] max-w-lg">
              Walk in with a question and you will get a real answer, not a sales pitch.
              That is the whole idea. Wellness, kept human and kept local.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 grid grid-cols-3 gap-4 max-w-md">
              {[
                ["4.3", "neighbor rating"],
                ["41", "five-star-leaning reviews"],
                ["100%", "chosen by hand"],
              ].map(([n, l]) => (
                <div key={l} className="border-l border-[var(--gold)] pl-3">
                  <div className="h-display text-[1.8rem] text-[var(--ink)]">{n}</div>
                  <div className="text-[0.74rem] leading-snug text-[var(--ink-2)] mt-1">{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
