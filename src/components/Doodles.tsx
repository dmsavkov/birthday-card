export function Squiggle({ className = "", color = "#E07A5F" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 300 22" className={className} aria-hidden="true">
      <path
        d="M8 14 Q 42 6 86 12 T 148 10 T 210 14 T 268 9 T 292 12"
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M14 18 Q 60 20 100 16 Q 160 12 220 17 Q 260 19 288 15"
        fill="none"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

export function DateRing({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 120" className={className} aria-hidden="true">
      <ellipse cx="110" cy="62" rx="102" ry="54" fill="none" stroke="#22201B" strokeWidth="2.2" strokeDasharray="6 3" opacity="0.22" />
      <ellipse cx="112" cy="60" rx="98" ry="50" fill="none" stroke="#22201B" strokeWidth="2" />
    </svg>
  );
}

export function ScrollArrow() {
  return (
    <svg viewBox="0 0 32 36" className="h-8 w-[26px] overflow-visible" aria-hidden="true">
      <path d="M16 2 Q17 12 16 22" fill="none" stroke="#22201B" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 3" opacity="0.6" />
      <path d="M10 20 L16 28 L22 20" fill="none" stroke="#22201B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 26 L16 34 L22 26" fill="none" stroke="#22201B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
    </svg>
  );
}

export function GreenRule({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 6" className={className} aria-hidden="true">
      <path d="M2 3 Q20 0 40 3 T80 3 T118 3" fill="none" stroke="#81B29A" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}
