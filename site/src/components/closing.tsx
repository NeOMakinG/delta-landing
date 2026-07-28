import { useState } from "react";

/**
 * Waitlist endpoint: delta-backend `POST /v1/waitlist` (accepts { email },
 * returns 200 { ok: true }). The backend is not deployed yet — leave the
 * constant empty until it is, and the form degrades to a mailto fallback
 * instead of erroring. Once the backend has a public URL, set e.g.
 *   const WAITLIST_ENDPOINT = "https://<backend-host>/v1/waitlist";
 * and make sure the backend's CORS_ORIGINS includes this page's origin.
 */
const WAITLIST_ENDPOINT = "";
const FALLBACK_MAILTO =
  "mailto:0xm4king@gmail.com?subject=Long%20early%20access&body=Please%20add%20me%20to%20the%20early-access%20list.";

type Status = "idle" | "busy" | "done" | "error" | "fallback";

/**
 * Closing band CTA garment: the whole strip is the control. The email field
 * and submit segment share one hairline frame; the strip shifts grade on
 * hover. Posts to the delta-backend waitlist endpoint.
 */
function AccessForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "busy") return;

    const trimmed = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setMessage("Enter a valid email address.");
      return;
    }

    if (!WAITLIST_ENDPOINT) {
      setStatus("fallback");
      return;
    }

    setStatus("busy");
    setMessage(null);
    try {
      const res = await fetch(WAITLIST_ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      if (res.ok) {
        setStatus("done");
        setMessage("You are on the list.");
      } else if (res.status === 400) {
        setStatus("error");
        setMessage("Enter a valid email address.");
      } else {
        setStatus("fallback");
      }
    } catch {
      // network failure / endpoint not reachable: degrade, never dead-end
      setStatus("fallback");
    }
  };

  if (status === "done") {
    return (
      <div className="flex h-[72px] items-center border border-[var(--ink)] px-6">
        <p className="num text-[15px]">{message}</p>
      </div>
    );
  }

  if (status === "fallback") {
    return (
      <div className="flex min-h-[72px] flex-wrap items-center gap-x-3 gap-y-1 border border-[var(--ink)] px-6 py-4">
        <p className="num text-[15px]">Signups are warming up.</p>
        <a
          href={FALLBACK_MAILTO}
          className="mono-label text-[12px] uppercase underline decoration-[var(--line)] underline-offset-4 hover:decoration-[var(--ink)]"
        >
          Email us instead
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="flex flex-col border border-[var(--ink)] transition-colors duration-200 hover:bg-[var(--fill)] sm:h-[72px] sm:flex-row">
        <label htmlFor="access-email" className="sr-only">
          Email address
        </label>
        <input
          id="access-email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@domain.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          className="num h-[56px] flex-1 bg-transparent px-6 text-[15px] text-[var(--ink)] outline-none placeholder:text-[var(--faint)] sm:h-full"
        />
        <button
          type="submit"
          disabled={status === "busy"}
          className="mono-label h-[56px] border-t border-[var(--ink)] px-8 text-[12px] uppercase transition-colors duration-200 hover:bg-[var(--ink)] hover:text-[var(--paper)] active:scale-[0.99] disabled:opacity-60 sm:h-full sm:border-l sm:border-t-0"
        >
          {status === "busy" ? "Sending" : "Get early access"}
        </button>
      </div>
      {status === "error" && message ? (
        <p className="mt-2 text-sm text-[var(--dim)]">{message}</p>
      ) : null}
    </form>
  );
}

export function Closing() {
  return (
    <section id="access" className="scroll-mt-14">
      <div className="mx-auto max-w-6xl px-6 pb-10 pt-24 md:pt-32">
        <h2 className="max-w-[22ch] text-4xl font-medium tracking-tighter md:text-5xl">
          The number is nice. Did it change anything?
        </h2>
        <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-[var(--dim)]">
          Long exists for the second question. Leave an email and get the first seats as they
          open.
        </p>
        <div className="mt-10 max-w-[720px]">
          <AccessForm />
        </div>
      </div>
      <footer className="mt-14 border-t border-[var(--line2)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-8">
          <p className="text-[15px] font-semibold tracking-[0.18em]">LONG</p>
          <nav className="flex flex-wrap gap-x-8 gap-y-2">
            <a
              href="#how"
              className="mono-label text-[10px] uppercase text-[var(--dim)] hover:text-[var(--ink)]"
            >
              How it works
            </a>
            <a
              href="#curve"
              className="mono-label text-[10px] uppercase text-[var(--dim)] hover:text-[var(--ink)]"
            >
              The curve
            </a>
            <a
              href="#privacy"
              className="mono-label text-[10px] uppercase text-[var(--dim)] hover:text-[var(--ink)]"
            >
              Privacy
            </a>
          </nav>
          <p className="num text-[11px] text-[var(--faint)]">© 2026 Long</p>
        </div>
        <div className="mx-auto max-w-6xl px-6 pb-8">
          <p className="text-[12px] leading-relaxed text-[var(--faint)]">
            Long is a wellness product for informational purposes. It narrates your own
            numbers, is not a substitute for professional medical advice, and never makes
            treatment decisions for you.
          </p>
        </div>
      </footer>
    </section>
  );
}
