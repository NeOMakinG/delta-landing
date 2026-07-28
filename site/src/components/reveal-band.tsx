import { useEffect, useRef } from "react";

import { ResponseCurve } from "./curves";

/**
 * The single material switch of the page: the near-black reveal band, the
 * brand's only dark surface. Carries the founder-directed red blood cell film
 * behind the oversized Adaptive Age numeral. The video is ambient seasoning
 * (never the Tier-1 mechanic), has a poster for screenshot safety, and does
 * not play under reduced motion.
 */
export function RevealBand() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void video.play().catch(() => {
      /* autoplay blocked: the poster stands */
    });
  }, []);

  return (
    <section className="relative overflow-hidden bg-[var(--reveal-bg)] text-[var(--reveal-ink)]">
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        poster="assets/cell-poster.jpg"
        className="pointer-events-none absolute right-[-10%] top-1/2 w-[520px] max-w-[70vw] -translate-y-1/2 opacity-70"
        aria-hidden="true"
      >
        <source src="assets/cell.mp4" type="video/mp4" />
      </video>
      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
        <p className="num text-[clamp(5.5rem,16vw,12rem)] font-extralight leading-none tracking-tight">
          41.2
        </p>
        <div className="mt-2 flex flex-wrap items-end gap-x-10 gap-y-6">
          <div className="max-w-[420px]">
            <p className="text-lg leading-snug text-[var(--reveal-ink)]">
              Your calendar says 48. That gap is yours.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--reveal-dim)]">
              A worked example of the reveal: the number is the level, the bend after the
              protocol is the response.
            </p>
          </div>
          <ResponseCurve draw={1} className="h-16 w-[300px] max-w-full" />
        </div>
      </div>
    </section>
  );
}
