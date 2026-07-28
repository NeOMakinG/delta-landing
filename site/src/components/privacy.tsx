const ROWS = [
  {
    icon: "assets/icons/drop.png",
    title: "Scored on your phone",
    body: "Report scanning and the Adaptive Age math run on your device. The raw file stays with you.",
  },
  {
    icon: "assets/icons/waveform.png",
    title: "Analyzed live",
    body: "A question sends only the small summaries needed to answer it. They are read in the moment and are not stored on our servers.",
  },
  {
    icon: "assets/icons/lock.png",
    title: "Yours to close",
    body: "On-device mode keeps every answer local. Simpler answers are the honest tradeoff, and the choice stays yours.",
  },
];

export function Privacy() {
  return (
    <section id="privacy" className="scroll-mt-14 border-t border-[var(--line2)]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 py-24 md:py-32 lg:grid-cols-2">
        <div>
          <h2 className="max-w-[14ch] text-4xl font-medium tracking-tighter md:text-5xl">
            Where does my data go?
          </h2>
          <div className="mt-10">
            {ROWS.map((r) => (
              <div
                key={r.title}
                className="flex gap-5 border-t border-[var(--line2)] py-6 last:border-b"
              >
                <img
                  src={r.icon}
                  alt=""
                  width={28}
                  height={28}
                  className="mt-0.5 h-7 w-7 mix-blend-multiply"
                  loading="lazy"
                />
                <div>
                  <h3 className="text-[15px] font-medium">{r.title}</h3>
                  <p className="mt-1 max-w-[52ch] text-sm leading-relaxed text-[var(--dim)]">
                    {r.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <figure className="relative">
          <img
            src="assets/privacy-phone.webp"
            alt="A phone face down on white paper, circled by a single red thread"
            className="w-full rounded-[18px] border border-[var(--line2)] object-cover"
            loading="lazy"
          />
          <figcaption className="mono-label mt-3 text-[10px] uppercase text-[var(--faint)]">
            your numbers, inside the line
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
