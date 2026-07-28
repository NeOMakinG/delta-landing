import { Sparkline } from "./curves";

/** Quiet banner band: the rewards teaser, deliberately vague. */
export function Rewards() {
  return (
    <section className="border-y border-[var(--line)] bg-[var(--fill)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-14">
        <div>
          <h2 className="text-2xl font-medium tracking-tight md:text-3xl">
            Acting on your numbers should pay.
          </h2>
          <p className="mono-label mt-3 text-[11px] uppercase text-[var(--dim)]">
            Early member rewards, coming first to the cohort
          </p>
        </div>
        <Sparkline className="h-8 w-28 shrink-0" />
      </div>
    </section>
  );
}
