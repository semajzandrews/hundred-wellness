const WORDS = [
  "Botanicals",
  "Clean supplements",
  "Herbal teas",
  "Honest guidance",
  "Everyday nourishment",
  "Small batch",
  "Neighborhood shop",
];

export default function Marquee() {
  const set = (
    <span className="inline-flex items-center">
      {WORDS.map((w) => (
        <span key={w} className="inline-flex items-center">
          <span className="disp text-[var(--ink)] font-bold text-[clamp(1.1rem,2.4vw,1.6rem)] px-6">
            {w}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
        </span>
      ))}
    </span>
  );

  return (
    <div className="with-rail border-y border-[var(--rule)] bg-[var(--shell-2)] py-4 overflow-hidden">
      <div className="marquee-track">
        {set}
        {set}
      </div>
    </div>
  );
}
