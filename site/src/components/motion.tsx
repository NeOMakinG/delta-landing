import { useEffect } from "react";

/**
 * Cinema-tier motion shell: Lenis smooth scroll bridged into GSAP's ticker
 * (autoRaf: false, the documented bridge), plus a subtle transform-only
 * parallax on the hero thread plate. Everything is skipped under
 * prefers-reduced-motion, and all state is torn down on unmount.
 */
export function Motion() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    void (async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ autoRaf: false, lerp: 0.12 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const plate = document.querySelector<HTMLElement>('[data-parallax="hero-thread"]');
      let parallax: globalThis.ScrollTrigger | undefined;
      if (plate) {
        parallax = ScrollTrigger.create({
          trigger: plate,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
          onUpdate: (self) => {
            plate.style.transform = `translateY(${(self.progress - 0.5) * 60}px)`;
          },
        });
      }

      cleanup = () => {
        parallax?.kill();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return null;
}
