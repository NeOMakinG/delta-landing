// The live product instrument: a coded phone frame rendering the Long app's
// Red Line UI. Real component, not an image: it mirrors the shipped app's
// design language (paper cards, tabular mono numbers, red reserved for the
// user's data line).
//
// Founder direction (static rebuild): there is exactly ONE phone frame on
// screen at a time. The frame itself never moves or stacks over another frame;
// only the SCREEN CONTENT inside it swaps (crossfade + slight rise via
// .screen-swap, keyed on state) as scroll advances the chapters.
import { ResponseCurve, Sparkline } from "./curves";

export type InstrumentState = "dashboard" | "connect" | "ask" | "curve";

const SOURCES = [
  { icon: "assets/icons/watch.png", name: "Apple Watch", detail: "Heart, movement" },
  { icon: "assets/icons/scale.png", name: "Withings scale", detail: "Weight, body comp" },
  { icon: "assets/icons/waveform.png", name: "Whoop / Oura", detail: "Recovery, HRV" },
  { icon: "assets/icons/drop.png", name: "Blood panel", detail: "Scanned on device" },
  { icon: "assets/icons/spark.png", name: "Sleep earbuds", detail: "Via Health Connect" },
];

/** progress: 0..1 within the active chapter, drives typing/draw/count. */
export function Instrument({
  state,
  progress = 1,
  className,
}: {
  state: InstrumentState;
  progress?: number;
  className?: string;
}) {
  return (
    <div
      className={
        "relative w-[300px] shrink-0 overflow-hidden rounded-[38px] border border-[var(--line)] bg-[var(--paper)] shadow-[0_24px_60px_-24px_rgba(8,9,11,0.18)] sm:w-[320px] " +
        (className ?? "")
      }
    >
      {/* status bar */}
      <div className="flex items-center justify-between px-6 pb-2 pt-4">
        <span className="num text-[11px] text-[var(--dim)]">09:41</span>
        <span className="h-[18px] w-[54px] rounded-full bg-[var(--fill)]" aria-hidden="true" />
      </div>
      {/* the screen: content swaps inside the fixed frame, keyed on state */}
      <div key={state} className="screen-swap h-[540px] px-4 pb-4">
        {state === "dashboard" ? <Dashboard /> : null}
        {state === "connect" ? <Connect progress={progress} /> : null}
        {state === "ask" ? <Ask progress={progress} /> : null}
        {state === "curve" ? <Curve progress={progress} /> : null}
      </div>
      {/* tab bar */}
      <div className="flex items-center justify-around border-t border-[var(--line2)] px-4 py-3">
        {["Home", "Delta", "Ask", "Me"].map((t, i) => (
          <span
            key={t}
            className={
              "mono-label text-[9px] uppercase " +
              (i === 0 ? "text-[var(--ink)]" : "text-[var(--faint)]")
            }
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={
        "rounded-[18px] border border-[var(--line2)] bg-[var(--paper)] p-4 " + (className ?? "")
      }
    >
      {children}
    </div>
  );
}

function Dashboard() {
  return (
    <div className="flex h-full flex-col gap-3">
      <p className="mono-label text-[10px] uppercase text-[var(--faint)]">Today</p>
      <Card>
        <p className="text-[11px] text-[var(--dim)]">Adaptive Age</p>
        <div className="flex items-baseline gap-2">
          <span className="num text-5xl font-light tracking-tight">41.2</span>
          <span className="num text-[11px] text-[var(--dim)]">calendar 48</span>
        </div>
        <ResponseCurve draw={1} className="mt-2 h-14 w-full" />
        <div className="mt-1 flex justify-between">
          {["Jan", "Mar", "May", "Jul"].map((m) => (
            <span key={m} className="num text-[9px] text-[var(--faint)]">
              {m}
            </span>
          ))}
        </div>
      </Card>
      <div className="grid grid-cols-2 gap-3">
        <Card>
          <p className="text-[11px] text-[var(--dim)]">Resting HR</p>
          <p className="num text-2xl font-light">
            52<span className="ml-1 text-[10px] text-[var(--faint)]">bpm</span>
          </p>
          <Sparkline className="mt-1 h-5 w-full" />
        </Card>
        <Card>
          <p className="text-[11px] text-[var(--dim)]">Sleep</p>
          <p className="num text-2xl font-light">
            7:32<span className="ml-1 text-[10px] text-[var(--faint)]">h</span>
          </p>
          <Sparkline className="mt-1 h-5 w-full" />
        </Card>
        <Card>
          <p className="text-[11px] text-[var(--dim)]">HRV</p>
          <p className="num text-2xl font-light">
            85<span className="ml-1 text-[10px] text-[var(--faint)]">ms</span>
          </p>
        </Card>
        <Card>
          <p className="text-[11px] text-[var(--dim)]">hs-CRP</p>
          <p className="num text-2xl font-light">
            0.6<span className="ml-1 text-[10px] text-[var(--faint)]">mg/L</span>
          </p>
        </Card>
      </div>
    </div>
  );
}

function Connect({ progress }: { progress: number }) {
  const shown = Math.max(1, Math.ceil(progress * SOURCES.length));
  return (
    <div className="flex h-full flex-col gap-3">
      <p className="mono-label text-[10px] uppercase text-[var(--faint)]">Sources</p>
      <Card className="flex-1">
        <ul className="divide-y divide-[var(--line2)]">
          {SOURCES.map((s, i) => {
            const connected = i < shown;
            return (
              <li key={s.name} className="flex items-center gap-3 py-3">
                <img
                  src={s.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="mix-blend-multiply"
                  loading="lazy"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px]">{s.name}</p>
                  <p className="truncate text-[10px] text-[var(--faint)]">{s.detail}</p>
                </div>
                <span
                  className="mono-label text-[9px] uppercase"
                  style={{ color: connected ? "var(--ink)" : "var(--faint)" }}
                >
                  {connected ? "linked" : "..."}
                </span>
              </li>
            );
          })}
        </ul>
      </Card>
      <Card>
        <div className="flex items-baseline justify-between">
          <div>
            <p className="text-[11px] text-[var(--dim)]">Active sources</p>
            <p className="num text-3xl font-light">{String(shown).padStart(2, "0")}</p>
          </div>
          <p className="num text-[10px] text-[var(--faint)]">one lane, your phone</p>
        </div>
      </Card>
    </div>
  );
}

const ANSWER =
  "You averaged 6h 48m, about forty minutes under your usual. Deep sleep held steady. Resting heart rate ran 3 bpm higher on the short nights.";

function Ask({ progress }: { progress: number }) {
  const chars = Math.floor(Math.min(progress * 1.35, 1) * ANSWER.length);
  const toolVisible = progress > 0.12;
  return (
    <div className="flex h-full flex-col gap-3">
      <p className="mono-label text-[10px] uppercase text-[var(--faint)]">Ask</p>
      <div className="flex flex-1 flex-col gap-3 overflow-hidden">
        <div className="ml-auto max-w-[85%] rounded-[18px] rounded-br-[6px] bg-[var(--fill)] px-4 py-3">
          <p className="text-[13px] leading-snug">
            How did I sleep after last week&rsquo;s late shifts?
          </p>
        </div>
        <div
          className="mr-auto flex items-center gap-2 rounded-[6px] border border-[var(--line2)] px-3 py-2"
          style={{ visibility: toolVisible ? "visible" : "hidden" }}
        >
          <img
            src="assets/icons/chat.png"
            alt=""
            width={14}
            height={14}
            className="mix-blend-multiply"
            loading="lazy"
          />
          <span className="mono-label text-[9px] uppercase text-[var(--dim)]">
            reading 30 nights on your phone
          </span>
        </div>
        <div className="mr-auto max-w-[92%] rounded-[18px] rounded-bl-[6px] border border-[var(--line2)] px-4 py-3">
          <p className="min-h-[5.5em] text-[13px] leading-snug">
            {ANSWER.slice(0, chars)}
            <span
              className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-[var(--ink)] align-baseline"
              style={{
                visibility: chars < ANSWER.length ? "visible" : "hidden",
                animation: "long-caret 1s steps(1) infinite",
              }}
            />
          </p>
        </div>
      </div>
      <div className="rounded-full border border-[var(--line)] px-4 py-2.5">
        <p className="text-[12px] text-[var(--faint)]">Ask about your numbers</p>
      </div>
      <p className="text-center text-[9px] text-[var(--faint)]">
        Wellness guidance, not medical advice.
      </p>
    </div>
  );
}

function Curve({ progress }: { progress: number }) {
  const age = (48 - Math.min(progress * 1.15, 1) * 6.8).toFixed(1);
  return (
    <div className="flex h-full flex-col gap-3">
      <p className="mono-label text-[10px] uppercase text-[var(--faint)]">Your DELTA</p>
      <Card className="flex-1">
        <p className="text-[11px] text-[var(--dim)]">Adaptive Age</p>
        <p className="num text-6xl font-extralight tracking-tight">{age}</p>
        <p className="num mt-1 text-[11px] text-[var(--dim)]">calendar 48</p>
        <ResponseCurve draw={progress} className="mt-6 h-20 w-full" />
        <div className="mt-1 flex justify-between">
          <span className="num text-[9px] text-[var(--faint)]">draw 1</span>
          <span className="num text-[9px] text-[var(--faint)]">protocol</span>
          <span className="num text-[9px] text-[var(--faint)]">draw 3</span>
        </div>
        <p className="mt-4 text-[11px] leading-relaxed text-[var(--dim)]">
          The line bends after the protocol marker. The bend is the signal: how your markers
          return toward baseline.
        </p>
      </Card>
      <Card>
        <div className="flex items-center justify-between">
          <p className="text-[11px] text-[var(--dim)]">Level</p>
          <p className="num text-[11px]">moves over years</p>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-[11px] text-[var(--dim)]">Response</p>
          <p className="num text-[11px]">moves in days</p>
        </div>
      </Card>
    </div>
  );
}
