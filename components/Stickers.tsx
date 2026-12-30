type P = { className?: string; size?: number };

export function Starburst({ className, size = 92 }: P) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50 4 57 30 74 12 70 38 96 34 76 51 99 62 73 64 84 88 62 74 58 99 47 76 27 93 31 67 5 72 25 54 2 43 29 41 18 17 41 31 Z"
        fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round"
      />
      <circle cx="50" cy="50" r="9" fill="none" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

export function Spiral({ className, size = 96 }: P) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M18 74c14 8 34 6 40-6 5-10-4-20-14-16-8 3-8 15 3 18 14 4 26-8 24-22-2-16-20-22-32-13-14 10-8 30 6 34 18 5 34-12 30-30"
        fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
      />
    </svg>
  );
}

export function Scribble({ className, size = 180 }: P) {
  return (
    <svg className={className} width={size} height={size * 0.28} viewBox="0 0 180 50" aria-hidden="true">
      <path d="M4 34c26-12 52-16 82-13 22 2 42 6 60 12" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M14 44c30-10 60-13 92-10 18 2 32 5 46 9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

export function Clip({ className, size = 40 }: P) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M24 9v18a7 7 0 0 1-14 0V13a4.5 4.5 0 0 1 9 0v14a2.5 2.5 0 0 1-5 0V12"
        fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Tape({ className }: { className?: string }) {
  return (
    <svg className={className} width="86" height="26" viewBox="0 0 86 26" aria-hidden="true">
      <path d="M2 4 84 2 83 22 1 24Z" fill="currentColor" opacity=".85" />
      <path d="M2 4 84 2M1 24 83 22" stroke="rgba(11,21,32,.25)" strokeWidth="1" />
    </svg>
  );
}

export function Stamp({ className, text = "CAIRO / EG", size = 118 }: P & { text?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="5 6" />
      <circle cx="60" cy="60" r="40" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <text x="60" y="56" textAnchor="middle" fill="currentColor" style={{ font: "600 13px var(--font-jet), monospace", letterSpacing: "1.4px" }}>
        {text.split(" ")[0]}
      </text>
      <text x="60" y="74" textAnchor="middle" fill="currentColor" style={{ font: "500 11px var(--font-jet), monospace", letterSpacing: "1.2px" }}>
        {text.split(" ")[1] ?? ""}
      </text>
    </svg>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg className={className} width="26" height="18" viewBox="0 0 26 18" aria-hidden="true">
      <path d="M1 9h22M16 2l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
