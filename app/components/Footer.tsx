import { Phone, MapPin } from "lucide-react";
import { BIZ } from "./data";

export default function Footer() {
  return (
    <footer className="with-rail relative bg-[var(--ink)] text-[var(--shell)]">
      {/* CTA band */}
      <div className="mx-auto max-w-[1180px] px-5 md:px-10 pt-20 pb-14 border-b border-[rgba(244,239,230,0.14)]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <h2 className="h-display text-[clamp(2.2rem,6vw,4rem)] text-[var(--shell)] max-w-2xl">
            Start with one
            <span className="text-[var(--gold-3)]"> small thing.</span>
          </h2>
          <a
            href={BIZ.phoneHref}
            className="inline-flex items-center gap-3 rounded-full bg-[var(--gold)] text-[var(--ink)] px-7 py-4 disp font-extrabold text-[1rem] hover:bg-[var(--gold-3)] transition-colors w-fit"
          >
            <Phone size={18} /> {BIZ.phone}
          </a>
        </div>
      </div>

      {/* info row */}
      <div className="mx-auto max-w-[1180px] px-5 md:px-10 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <div className="disp text-[1.5rem] font-extrabold">
            Hundred<span className="text-[var(--gold-3)]">.</span>
          </div>
          <p className="mt-3 text-[0.9rem] leading-relaxed text-[rgba(244,239,230,0.7)] max-w-[16rem]">
            A small health and wellness shop in City of Orange, New Jersey. A hundred
            small ways to feel well.
          </p>
        </div>

        <div>
          <div className="kicker text-[var(--gold-3)] mb-3">Find us</div>
          <p className="text-[0.92rem] leading-relaxed text-[rgba(244,239,230,0.85)] inline-flex gap-2">
            <MapPin size={15} className="mt-0.5 shrink-0 text-[var(--gold-3)]" />
            <span>{BIZ.addressShort}<br />{BIZ.cityLine}</span>
          </p>
        </div>

        <div>
          <div className="kicker text-[var(--gold-3)] mb-3">Call</div>
          <a href={BIZ.phoneHref} className="text-[0.95rem] text-[rgba(244,239,230,0.9)] hover:text-[var(--gold-3)] transition-colors inline-flex items-center gap-2">
            <Phone size={15} className="text-[var(--gold-3)]" /> {BIZ.phone}
          </a>
        </div>

        <div>
          <div className="kicker text-[var(--gold-3)] mb-3">Hours</div>
          <ul className="text-[0.86rem] text-[rgba(244,239,230,0.8)] space-y-1">
            <li className="flex justify-between gap-4"><span>Mon – Fri</span><span>Open 24 hours</span></li>
            <li className="flex justify-between gap-4"><span>Sat – Sun</span><span className="text-[var(--gold-3)]">Closed</span></li>
          </ul>
        </div>
      </div>

      {/* baseline + bysemaj credit (bespoke treatment) */}
      <div className="border-t border-[rgba(244,239,230,0.14)]">
        <div className="mx-auto max-w-[1180px] px-5 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[0.78rem] text-[rgba(244,239,230,0.6)]">
          <span>© {new Date().getFullYear()} Hundred · City of Orange, NJ</span>
          <a
            href="https://bysemaj.com"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 hover:text-[var(--shell)] transition-colors"
          >
            <span className="h-px w-6 bg-[var(--gold)] group-hover:w-9 transition-all" />
            built by
            <span className="disp font-bold text-[var(--gold-3)] group-hover:text-[var(--shell)]">
              bysemaj.com
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
