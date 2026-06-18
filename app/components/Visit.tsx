import { Phone, MapPin, Clock, Navigation } from "lucide-react";
import { BIZ, IMG, px } from "./data";
import Reveal from "./Reveal";

export default function Visit() {
  const today = new Date().getDay(); // 0 = Sunday
  const idx = today === 0 ? 6 : today - 1; // map to hours[] (Mon..Sun)

  return (
    <section id="visit" className="with-rail relative bg-[var(--shell-2)] border-t border-[var(--rule)]">
      <div className="mx-auto max-w-[1180px] px-5 md:px-10 py-20 md:py-28">
        <div className="mb-12">
          <Reveal><span className="kicker">Visit</span></Reveal>
          <Reveal delay={80}>
            <h2 className="h-display text-[clamp(2.1rem,5.5vw,3.4rem)] mt-3 text-[var(--ink)]">
              Come see us on<br />S Center Street.
            </h2>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-6 lg:gap-8">
          {/* map */}
          <Reveal className="map-frame h-[340px] lg:h-auto lg:min-h-[460px]">
            <iframe
              title={`Hundred location — ${BIZ.address}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(BIZ.mapsQuery)}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>

          {/* details */}
          <div className="flex flex-col gap-5">
            <Reveal className="card p-6">
              <div className="flex items-start gap-4">
                <span className="grid place-items-center h-11 w-11 rounded-full bg-[var(--shell-2)] text-[var(--gold-2)] shrink-0">
                  <MapPin size={18} />
                </span>
                <div>
                  <div className="kicker mb-1">Address</div>
                  <p className="text-[1rem] text-[var(--ink)] leading-snug">
                    {BIZ.addressShort}<br />{BIZ.cityLine}
                  </p>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BIZ.mapsQuery)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-[0.84rem] font-semibold disp text-[var(--gold-2)] hover:text-[var(--ink)] transition-colors"
                  >
                    <Navigation size={14} /> Get directions
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={60} className="card p-6">
              <div className="flex items-start gap-4">
                <span className="grid place-items-center h-11 w-11 rounded-full bg-[var(--shell-2)] text-[var(--gold-2)] shrink-0">
                  <Phone size={18} />
                </span>
                <div className="flex-1">
                  <div className="kicker mb-1">Call the shop</div>
                  <a href={BIZ.phoneHref} className="disp text-[1.4rem] font-extrabold text-[var(--ink)] hover:text-[var(--gold-2)] transition-colors">
                    {BIZ.phone}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="card p-6">
              <div className="flex items-center gap-3 mb-4">
                <Clock size={18} className="text-[var(--gold-2)]" />
                <div className="kicker">Hours</div>
              </div>
              <ul className="divide-y divide-[var(--rule)]">
                {BIZ.hours.map((row, i) => {
                  const isToday = i === idx;
                  const closed = row.h === "Closed";
                  return (
                    <li
                      key={row.d}
                      className={`flex items-center justify-between py-2.5 text-[0.92rem] ${
                        isToday ? "font-bold text-[var(--ink)]" : "text-[var(--ink-2)]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        {isToday && <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />}
                        {row.d}
                      </span>
                      <span className={closed ? "text-[var(--clay)]" : ""}>{row.h}</span>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
