type OverlayProps = {
  active: boolean;
};

export function HeroDecor({ active }: OverlayProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${active ? "" : "motion-paused"}`} aria-hidden="true">
      <svg viewBox="0 0 800 200" className="anim-drift absolute top-6 h-16 w-[220%] opacity-80">
        <ellipse cx="80" cy="40" rx="54" ry="22" fill="white" stroke="#22201B" strokeWidth="2" />
        <ellipse cx="120" cy="36" rx="40" ry="18" fill="white" stroke="#22201B" strokeWidth="2" />
        <ellipse cx="320" cy="50" rx="48" ry="18" fill="white" stroke="#22201B" strokeWidth="2" />
        <ellipse cx="360" cy="44" rx="36" ry="16" fill="white" stroke="#22201B" strokeWidth="2" />
      </svg>
      <svg viewBox="0 0 40 16" className="anim-bird absolute top-16 left-0 h-4 w-10 opacity-70" style={{ animationDelay: "3s" }}>
        <path d="M2 10 Q10 2 18 10 Q26 2 38 10" fill="none" stroke="#22201B" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function GarageOverlay({ active }: OverlayProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${active ? "" : "motion-paused"}`} aria-hidden="true">
      <svg viewBox="0 0 90 160" className="absolute left-[38%] top-[28%] h-[42%] w-[30%] overflow-visible">
        <ellipse className="anim-rise" cx="28" cy="90" rx="7" ry="10" fill="none" stroke="#22201B" strokeWidth="1.4" opacity="0.55" />
        <ellipse className="anim-rise" cx="42" cy="96" rx="6" ry="9" fill="none" stroke="#22201B" strokeWidth="1.3" style={{ animationDelay: "1.1s" }} />
        <ellipse className="anim-rise" cx="34" cy="102" rx="5" ry="8" fill="none" stroke="#22201B" strokeWidth="1.2" style={{ animationDelay: "2s" }} />
      </svg>

      <div className="absolute right-1 top-0 h-full w-7 overflow-hidden">
        <div className="anim-ticker flex flex-col items-center gap-6 pt-8 text-[15px]">
          <span>🔥</span>
          <span>🥔</span>
          <span>🥒</span>
          <span>🍉</span>
          <span>🔥</span>
          <span>🥔</span>
          <span>🥒</span>
          <span>🍉</span>
        </div>
      </div>

      <div className="anim-melon absolute bottom-3 left-1/2 flex h-12 w-14 -translate-x-1/2 items-center justify-center">
        <svg viewBox="0 0 48 40" className="h-11 w-12 overflow-visible">
          <path d="M6 18 Q24 4 42 18 Q24 38 6 18 Z" fill="#81B29A" stroke="#22201B" strokeWidth="2" />
          <path d="M10 20 Q24 10 38 20" fill="none" stroke="#FFFBF0" strokeWidth="1.4" />
          <path d="M24 12 L24 30" stroke="#22201B" strokeWidth="1.2" />
        </svg>
      </div>
    </div>
  );
}

export function HomeOverlay({ active }: OverlayProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${active ? "" : "motion-paused"}`} aria-hidden="true">
      <svg viewBox="0 0 40 50" className="absolute right-[22%] top-[12%] h-10 w-8 overflow-visible">
        <path className="anim-flicker" d="M16 38 Q18 18 26 22 Q22 32 18 40 Z" fill="#F2CC8F" stroke="#22201B" strokeWidth="1.5" />
      </svg>
      <svg viewBox="0 0 40 50" className="absolute left-[28%] top-[18%] h-12 w-10 overflow-visible">
        <path className="anim-steam" d="M18 40 Q14 28 18 18" fill="none" stroke="#22201B" strokeWidth="1.4" strokeLinecap="round" />
        <path className="anim-steam" d="M24 40 Q28 26 22 14" fill="none" stroke="#22201B" strokeWidth="1.3" strokeLinecap="round" style={{ animationDelay: "0.9s" }} />
      </svg>
      <span className="anim-fall absolute left-[18%] top-0 text-lg" style={{ animationDelay: "0s" }}>
        ♠
      </span>
      <span className="anim-fall absolute left-[48%] top-0 text-lg text-coral" style={{ animationDelay: "1.8s" }}>
        ♥
      </span>
      <span className="anim-fall absolute left-[72%] top-0 text-lg" style={{ animationDelay: "3.4s" }}>
        ♣
      </span>
    </div>
  );
}
