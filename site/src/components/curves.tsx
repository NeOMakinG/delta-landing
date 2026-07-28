// The red line: the only place the arterial red appears. Every curve here is
// "the user's own data line" per the Red Line identity.

/**
 * Response curve: flat baseline, an event marker, then the line bends down
 * and recovers toward baseline. draw (0..1) controls stroke draw-in.
 */
export function ResponseCurve({
  draw = 1,
  stroke = "var(--red)",
  marker = true,
  className,
}: {
  draw?: number;
  stroke?: string;
  marker?: boolean;
  className?: string;
}) {
  const path =
    "M0,36 L96,35.5 L128,35 C150,34.5 162,44 178,52 C194,60 208,58 224,52 C244,44.5 268,38.5 320,37";
  const total = 340;
  return (
    <svg
      viewBox="0 0 320 72"
      fill="none"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      {marker ? (
        <line x1="128" y1="8" x2="128" y2="64" stroke="var(--line)" strokeWidth="1" />
      ) : null}
      <path
        d={path}
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        style={{
          strokeDasharray: total,
          strokeDashoffset: total * (1 - Math.min(Math.max(draw, 0), 1)),
        }}
      />
    </svg>
  );
}

/** Small rising sparkline used in tiles and the rewards band. */
export function Sparkline({
  className,
  stroke = "var(--red)",
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg viewBox="0 0 96 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M2,19 L12,17.5 L20,18.5 L30,15 L38,16 L48,12.5 L56,13.5 L66,9.5 L74,10.5 L84,6 L94,4"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="94" cy="4" r="1.8" fill={stroke} />
    </svg>
  );
}
