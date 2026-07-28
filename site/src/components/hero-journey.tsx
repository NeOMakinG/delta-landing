import { useEffect, useRef, useState } from "react";

import { Instrument, type InstrumentState } from "./instrument";

// Hero + journey share ONE phone frame (founder direction, static rebuild):
// the hero copy and the three chapters scroll in the left column while a
// single sticky Instrument sits in a shared right rail. Scroll only swaps the
// CONTENT inside that one frame (dashboard → connect → ask → curve) — the
// frame itself never moves past, stacks over, or clips another frame. GSAP
// ScrollTrigger just reads progress; CSS sticky does the pinning. All copy is
// normal document flow, fully visible without JS.
//
// Mobile degradation: the rail is hidden; the hero and each chapter carry
// their own static composed instrument inline (stacked in flow, never
// overlapping).

type Chapter = {
  id: string;
  kicker: string;
  state: InstrumentState;
  title: string;
  body: React.ReactNode;
  extra?: React.ReactNode;
};

const SOURCE_ROWS = [
  { icon: "assets/icons/watch.png", label: "Apple Watch, Whoop, Fitbit, Oura" },
  { icon: "assets/icons/scale.png", label: "Withings scale and blood pressure" },
  { icon: "assets/icons/spark.png", label: "Sleep earbuds via Health Connect" },
  { icon: "assets/icons/drop.png", label: "Blood panels, scanned on device" },
];

const CHAPTERS: Chapter[] = [
  {
    id: "how",
    kicker: "01 Connect",
    state: "connect",
    title: "Every device, one private lane.",
    body: (
      <>
        Withings, Apple Watch, Whoop, Fitbit, Oura, sleep earbuds. Everything flows through
        Apple Health and Health Connect on your phone, so no vendor ever holds the whole of
        you.
      </>
    ),
    extra: (
      <ul className="mt-8 max-w-[420px]">
        {SOURCE_ROWS.map((r) => (
          <li
            key={r.label}
            className="flex items-center gap-4 border-t border-[var(--line2)] py-3 last:border-b"
          >
            <img
              src={r.icon}
              alt=""
              width={24}
              height={24}
              className="mix-blend-multiply"
              loading="lazy"
            />
            <span className="text-[14px] text-[var(--dim)]">{r.label}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "ask",
    kicker: "02 Ask",
    state: "ask",
    title: "Ask your data real questions.",
    body: (
      <>
        The assistant reads your numbers at the moment you ask and answers plainly. Only the
        small summaries a question needs are sent: analyzed live, never stored on our
        servers.
      </>
    ),
    extra: (
      <p className="mt-8 max-w-[420px] border-l-2 border-[var(--line)] pl-4 text-[14px] leading-relaxed text-[var(--faint)]">
        Prefer that nothing leaves the phone at all? On-device mode answers locally, with
        simpler answers as the honest tradeoff.
      </p>
    ),
  },
  {
    id: "curve",
    kicker: "03 Respond",
    state: "curve",
    title: "Not a verdict, a trend.",
    body: (
      <>
        One blood panel gives you an Adaptive Age, computed by a published formula and never
        guessed by AI. Repeat panels bend the line. Your level moves over years; your
        response moves in days. Long keeps the two apart, in the math and in the words.
      </>
    ),
    extra: (
      <div className="mt-8 max-w-[440px]">
        <div className="flex items-center gap-4 border-y border-[var(--line2)] py-3">
          <img
            src="assets/icons/curve.png"
            alt=""
            width={24}
            height={24}
            className="mix-blend-multiply"
            loading="lazy"
          />
          <span className="text-[14px] text-[var(--dim)]">
            Level and response, reported separately
          </span>
        </div>
        <p className="mt-4 text-[13px] leading-relaxed text-[var(--faint)]">
          The measured 48-hour protocol behind the response curve is screened first. Some
          conditions and medications rule it out, and the app says no plainly.
        </p>
      </div>
    ),
  },
];

/**
 * Hero CTA garment: corner-bracket viewfinder. Four ink brackets close around
 * the label on hover; :active imprints. Owned here only.
 */
function ViewfinderCta() {
  return (
    <a
      href="#access"
      className="group relative inline-block px-7 py-3.5 text-[15px] font-medium active:scale-[0.98]"
    >
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-[var(--ink)] transition-transform duration-200 group-hover:translate-x-1 group-hover:translate-y-1"
      />
      <span
        aria-hidden="true"
        className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-[var(--ink)] transition-transform duration-200 group-hover:-translate-x-1 group-hover:translate-y-1"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[var(--ink)] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[var(--ink)] transition-transform duration-200 group-hover:-translate-x-1 group-hover:-translate-y-1"
      />
      Get early access
    </a>
  );
}

/**
 * Secondary garment: text link whose arrow travels along a drawn hairline
 * path down toward the journey (the lane motif).
 */
function PathArrowLink() {
  return (
    <a
      href="#how"
      className="group inline-flex items-center gap-3 text-[14px] text-[var(--dim)] hover:text-[var(--ink)]"
    >
      See how it works
      <span className="relative block h-px w-10 bg-[var(--line)]">
        <span className="absolute -top-[3.5px] left-0 text-[10px] leading-none transition-transform duration-300 group-hover:translate-x-8">
          →
        </span>
      </span>
    </a>
  );
}

export function HeroJourney() {
  const chaptersRef = useRef<HTMLDivElement | null>(null);
  const [chapter, setChapter] = useState(-1); // -1 = hero (dashboard state)
  const [step, setStep] = useState(0); // 0..24 within chapter

  useEffect(() => {
    if (typeof window === "undefined") return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !chaptersRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const trigger = ScrollTrigger.create({
        trigger: chaptersRef.current,
        start: "top center",
        end: "bottom bottom",
        onUpdate: (self) => {
          const p = Math.min(self.progress, 0.999);
          const c = Math.min(2, Math.floor(p * 3));
          const within = p * 3 - c;
          setChapter(c);
          setStep(Math.round(within * 24));
        },
        // back above the chapters: the one frame returns to the dashboard
        onLeaveBack: () => {
          setChapter(-1);
          setStep(0);
        },
      });
      cleanup = () => trigger.kill();
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  const state: InstrumentState = chapter < 0 ? "dashboard" : CHAPTERS[chapter].state;
  const progress = chapter < 0 ? 1 : Math.max(step / 24, 0.05);

  return (
    <section id="top" className="relative" aria-label="Long — how it works">
      {/* hero backdrop: dot grid + generated red-thread plate, hero band only */}
      <div
        aria-hidden="true"
        className="dotfield pointer-events-none absolute inset-x-0 top-0 h-[calc(100vh+2rem)] [mask-image:linear-gradient(to_bottom,black_78%,transparent)]"
      >
        <img
          src="assets/hero-thread.webp"
          alt=""
          className="absolute bottom-8 right-0 w-[72%] max-w-[900px] opacity-80 [mask-image:linear-gradient(to_top_left,black_55%,transparent_95%)]"
          data-parallax="hero-thread"
        />
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-x-16 px-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          {/* hero copy */}
          <div className="flex min-h-[calc(100vh-3.5rem)] flex-col justify-center pb-16 pt-28 md:pt-32">
            <h1 className="text-5xl font-medium leading-none tracking-tighter md:text-7xl">
              <span className="rise block">Go long</span>
              <span className="rise rise-2 block">on yourself.</span>
            </h1>
            <p className="rise rise-3 mt-6 max-w-[46ch] text-base leading-relaxed text-[var(--dim)]">
              One private place for every health signal you own, read by an assistant the way a
              private banker reads a portfolio.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-8">
              <ViewfinderCta />
              <PathArrowLink />
            </div>
            {/* mobile: static dashboard instrument inline under the hero copy */}
            <div className="mt-14 lg:hidden">
              <Instrument state="dashboard" progress={1} className="mx-auto" />
            </div>
          </div>

          {/* chapters */}
          <div ref={chaptersRef}>
            {CHAPTERS.map((ch) => (
              <article
                key={ch.id}
                id={ch.id}
                className="flex min-h-[92vh] scroll-mt-24 flex-col justify-center py-16"
              >
                <p className="mono-label text-[11px] uppercase text-[var(--faint)]">
                  {ch.kicker}
                </p>
                <h2 className="mt-4 max-w-[16ch] text-4xl font-medium tracking-tighter md:text-5xl">
                  {ch.title}
                </h2>
                <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-[var(--dim)]">
                  {ch.body}
                </p>
                {ch.extra}
                {/* mobile: each chapter carries its own composed static state */}
                <div className="mt-10 lg:hidden">
                  <Instrument state={ch.state} progress={1} className="mx-auto" />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* the ONE phone frame: shared sticky rail spanning hero + chapters */}
        <div className="hidden lg:block">
          <div className="sticky top-1/2 -translate-y-1/2 py-8">
            <Instrument state={state} progress={progress} />
          </div>
        </div>
      </div>
    </section>
  );
}
