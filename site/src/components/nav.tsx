import { useRef, useState } from "react";

const LABEL = "Get early access";
const GLYPHS = "abcdefghijklmnopqrstuvwxyz";

/**
 * Nav CTA garment: mono readout that decodes its label character by character
 * on hover (the instrument voice). Owned here; no shared button styles.
 */
function DecodeCta() {
  const [text, setText] = useState(LABEL);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const scramble = () => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => {
      frame += 1;
      const settled = Math.floor((frame / 14) * LABEL.length);
      setText(
        LABEL.split("")
          .map((ch, i) => {
            if (ch === " " || i < settled) return ch;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );
      if (settled >= LABEL.length && timer.current) {
        clearInterval(timer.current);
        setText(LABEL);
      }
    }, 34);
  };

  return (
    <a
      href="#access"
      onMouseEnter={scramble}
      onFocus={scramble}
      className="mono-label whitespace-nowrap text-[11px] uppercase text-[var(--ink)] underline decoration-[var(--line)] underline-offset-4 hover:decoration-[var(--ink)]"
    >
      {text}
    </a>
  );
}

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--line2)] bg-[rgba(255,255,255,0.86)] backdrop-blur-sm">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="text-[17px] font-semibold tracking-[0.18em]">
          LONG
        </a>
        <div className="hidden items-center gap-8 sm:flex">
          <a href="#how" className="text-[13px] text-[var(--dim)] hover:text-[var(--ink)]">
            How it works
          </a>
          <a href="#curve" className="text-[13px] text-[var(--dim)] hover:text-[var(--ink)]">
            The curve
          </a>
          <a href="#privacy" className="text-[13px] text-[var(--dim)] hover:text-[var(--ink)]">
            Privacy
          </a>
        </div>
        <DecodeCta />
      </nav>
    </header>
  );
}
