export function SmokeOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <span className="smoke-puff left-[42%] bottom-[18%]" />
      <span className="smoke-puff smoke-puff-delay left-[48%] bottom-[16%]" />
      <span className="smoke-puff smoke-puff-slow left-[38%] bottom-[14%]" />
    </div>
  );
}

export function HearthOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <span className="steam left-[58%] top-[18%]" />
      <span className="steam steam-delay left-[62%] top-[20%]" />
      <span className="candle-glow" />
    </div>
  );
}
