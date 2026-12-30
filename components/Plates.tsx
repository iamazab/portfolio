/* Technical plates for the work section.
   Each one shows how the real system fits together, so nothing here
   pretends to be a screenshot of company software. */

type PlateProps = { className?: string };

const box = { fill: "none", stroke: "currentColor", strokeWidth: 1.2, opacity: 0.5 } as const;
const label = {
  fontFamily: "var(--mono)",
  fontSize: 12.5,
  letterSpacing: 1.2,
  fill: "var(--ink-3)",
} as const;
const labelInk = { ...label, fill: "var(--ink-2)" } as const;
const node = { fontFamily: "var(--font-grotesk)", fontSize: 15, fill: "var(--ink)" } as const;
const copper = "var(--copper)";

function Arrow({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g stroke="currentColor" strokeWidth="1.2" opacity="0.45" fill="none">
      <line x1={x1} y1={y} x2={x2 - 8} y2={y} />
      <path d={`M${x2 - 8} ${y - 4} L${x2} ${y} L${x2 - 8} ${y + 4}`} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/* 01 — an agent drafts, a person approves, only then the database changes */
export function PlateApproval({ className }: PlateProps) {
  return (
    <svg viewBox="0 0 640 330" className={className} role="img" aria-label="Diagram: an agent stages a change, a person approves it, then it reaches the database">
      <path d="M16 44 H400" stroke="currentColor" strokeWidth="1" opacity="0.18" />
      <path d="M16 44 v8 M400 44 v8" stroke="currentColor" strokeWidth="1" opacity="0.18" />
      <text x="16" y="32" {...label}>AGENT DRAFTS</text>

      <rect x="16" y="86" width="112" height="58" rx="8" {...box} />
      <text x="32" y="121" {...node}>Request</text>

      <rect x="152" y="86" width="112" height="58" rx="8" {...box} />
      <text x="168" y="121" {...node}>Stage</text>

      <rect x="288" y="86" width="112" height="58" rx="8" {...box} />
      <text x="304" y="121" {...node}>Preview</text>

      <Arrow x1={128} x2={152} y={115} />
      <Arrow x1={264} x2={288} y={115} />
      <Arrow x1={400} x2={420} y={115} />

      <path d="M474 76 L524 115 L474 154 L424 115 Z" fill="rgba(201,143,91,0.10)" stroke={copper} strokeWidth="1.6" />
      <path d="M461 115 l9 9 18 -20" fill="none" stroke={copper} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="388" y="170" width="172" height="18" fill="#0c1824" />
      <text x="474" y="184" textAnchor="middle" {...label} fill={copper}>A PERSON APPROVES</text>

      <path d="M474 154 V214" stroke={copper} strokeWidth="1.4" strokeDasharray="2 5" opacity="0.85" />
      <rect x="406" y="214" width="136" height="58" rx="8" {...box} />
      <text x="424" y="249" {...node}>Database</text>

      <path d="M474 272 V292" stroke="currentColor" strokeWidth="1" opacity="0.25" />
      <text x="474" y="312" textAnchor="middle" {...label}>NO WRITE UNTIL THEN</text>
    </svg>
  );
}

/* 02 — nine advertising and analytics platforms behind one API */
const sources = ["Google Ads", "GA4", "Search", "Tag Manager", "Meta Ads", "Reddit", "PostHog", "Semrush", "Clarity"];

export function PlateSources({ className }: PlateProps) {
  return (
    <svg viewBox="0 0 640 330" className={className} role="img" aria-label="Diagram: nine advertising and analytics platforms feeding one API">
      <text x="16" y="32" {...label}>NINE PLATFORMS</text>
      {sources.map((s, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 16 + col * 116;
        const y = 50 + row * 44;
        return (
          <g key={s}>
            <rect x={x} y={y} width="106" height="34" rx="6" {...box} />
            <text x={x + 10} y={y + 22} style={{ fontFamily: "var(--font-grotesk)", fontSize: 12.5 }} fill="var(--ink-2)">{s}</text>
            <path
              d={`M${x + 106} ${y + 17} C ${x + 150} ${y + 17}, 300 ${170}, 386 ${170}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.9"
              opacity={0.1 + (i % 3) * 0.03}
            />
          </g>
        );
      })}

      <path d="M386 170 H402" stroke={copper} strokeWidth="1.4" />
      <path d="M402 165 L410 170 L402 175" fill="none" stroke={copper} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="412" y="88" width="212" height="172" rx="9" {...box} />
      <text x="430" y="114" {...label}>ONE API</text>
      <text x="430" y="156" style={{ fontFamily: "var(--font-grotesk)", fontSize: 42, fontWeight: 600, letterSpacing: -1.6 }} fill="var(--ink)">140</text>
      <text x="430" y="176" {...labelInk}>TYPED TOOLS</text>

      <g fill={copper} opacity="0.9">
        {[22, 38, 30, 50, 34, 54, 42].map((h, i) => (
          <rect key={i} x={430 + i * 27} y={238 - h} width="15" height={h} rx="3" />
        ))}
      </g>
      <path d="M424 238 H612" stroke="currentColor" strokeWidth="1" opacity="0.18" />
      <text x="16" y="312" {...label}>NINE DASHBOARDS BECOME ONE PLACE</text>
    </svg>
  );
}

/* 03 — a voice interview: live transcript, scored on a fixed scale */
export function PlateVoice({ className }: PlateProps) {
  const bars = Array.from({ length: 56 }, (_, i) => {
    const seed = Math.sin(i * 1.7) * Math.cos(i * 0.43);
    return 8 + Math.abs(seed) * 52;
  });
  return (
    <svg viewBox="0 0 640 330" className={className} role="img" aria-label="Diagram: a live voice interview transcript scored on a fixed scale">
      <text x="16" y="32" {...label}>LIVE INTERVIEW</text>
      <g fill={copper}>
        {bars.map((h, i) => (
          <rect key={i} x={18 + i * 6} y={140 - h / 2} width="3" height={h} rx="1.5" opacity={i % 7 === 0 ? 1 : 0.6} />
        ))}
      </g>
      <path d="M16 140 H360" stroke="currentColor" strokeWidth="1" opacity="0.1" />
      <text x="16" y="206" {...label}>TRANSCRIBED AS IT HAPPENS</text>

      <rect x="388" y="52" width="236" height="130" rx="9" {...box} />
      <text x="406" y="76" {...label}>TRANSCRIPT</text>
      <g fill="currentColor" opacity="0.28">
        <rect x="406" y="92" width="140" height="6" rx="3" />
        <rect x="406" y="108" width="188" height="6" rx="3" />
        <rect x="406" y="124" width="112" height="6" rx="3" />
      </g>
      <rect x="406" y="142" width="164" height="6" rx="3" fill={copper} opacity="0.95" />
      <text x="406" y="168" {...label} fill={copper}>ANSWER CAPTURED</text>

      <text x="388" y="228" {...label}>SCORE, 1 TO 7</text>
      <path d="M388 262 H604" stroke="currentColor" strokeWidth="1" opacity="0.22" />
      {[1, 2, 3, 4, 5, 6, 7].map((n, i) => (
        <g key={n}>
          <path d={`M${394 + i * 34} 256 v${n === 5 ? 16 : 9}`} stroke={n === 5 ? copper : "currentColor"} strokeWidth={n === 5 ? 2.2 : 1} opacity={n === 5 ? 1 : 0.35} />
          <text x={394 + i * 34} y="292" textAnchor="middle" {...label} fill={n === 5 ? copper : undefined}>{n}</text>
        </g>
      ))}
      <text x="16" y="312" {...label}>SAME QUESTIONS, SAME SCALE, EVERY CANDIDATE</text>
    </svg>
  );
}

/* 04 — booking, time zones and payments for creators */
export function PlateBooking({ className }: PlateProps) {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const filled = new Set([3, 4, 9, 12, 17, 18, 24, 25, 30]);
  return (
    <svg viewBox="0 0 640 330" className={className} role="img" aria-label="Diagram: a booking calendar with payments">
      <text x="16" y="32" {...label}>BOOKING CALENDAR</text>
      {days.map((d, i) => (
        <text key={i} x={30 + i * 44} y="62" textAnchor="middle" {...label}>{d}</text>
      ))}
      {Array.from({ length: 28 }, (_, i) => {
        const col = i % 7;
        const row = Math.floor(i / 7);
        const on = filled.has(i);
        return (
          <rect
            key={i}
            x={16 + col * 44}
            y={74 + row * 40}
            width="38"
            height="32"
            rx="5"
            fill={on ? "rgba(201,143,91,0.22)" : "none"}
            stroke={on ? copper : "currentColor"}
            strokeWidth="1"
            opacity={on ? 0.95 : 0.2}
          />
        );
      })}

      <text x="360" y="62" {...label}>AVAILABLE</text>
      {[
        ["09:00", false],
        ["10:30", true],
        ["13:00", false],
        ["15:30", false],
      ].map(([t, on], i) => (
        <g key={String(t)}>
          <rect
            x="360"
            y={74 + i * 40}
            width="122"
            height="32"
            rx="6"
            fill={on ? "rgba(201,143,91,0.16)" : "none"}
            stroke={on ? copper : "currentColor"}
            strokeWidth="1"
            opacity={on ? 1 : 0.2}
          />
          <text x="374" y={96 + i * 40} style={{ fontFamily: "var(--mono)", fontSize: 14 }} fill={on ? copper : "var(--ink-2)"}>{t}</text>
        </g>
      ))}

      <text x="506" y="62" {...label}>PAYMENTS</text>
      {["Stripe", "Streamlabs"].map((p, i) => (
        <g key={p}>
          <rect x="506" y={74 + i * 40} width="118" height="32" rx="6" {...box} />
          <circle cx="522" cy={90 + i * 40} r="4" fill={copper} />
          <text x="536" y={95 + i * 40} style={{ fontFamily: "var(--font-grotesk)", fontSize: 13 }} fill="var(--ink-2)">{p}</text>
        </g>
      ))}

      <path d="M16 258 H624" stroke="currentColor" strokeWidth="1" opacity="0.16" />
      <text x="16" y="288" {...label}>TIME ZONES, DAILY LIMITS AND PAYOUTS HANDLED</text>
    </svg>
  );
}

export const plates = {
  approval: PlateApproval,
  sources: PlateSources,
  voice: PlateVoice,
  booking: PlateBooking,
} as const;

export type PlateId = keyof typeof plates;
