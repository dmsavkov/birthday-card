type CoverGateProps = {
  onOpen: () => void;
};

export function CoverGate({ onOpen }: CoverGateProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="fixed inset-0 z-50 flex items-center justify-center bg-paper/90 px-6 text-ink"
      aria-label="Открыть приглашение"
    >
      <div
        className="paper-border relative max-w-md bg-white px-10 py-12 text-center shadow-stampLg"
        style={{ transform: "rotate(-1.2deg)" }}
      >
        <div className="absolute -right-3 -top-2 font-patrick text-plum">✦</div>
        <div className="absolute -bottom-2 -left-3 font-patrick text-sage">✦</div>
        <p className="font-caveat text-5xl font-bold leading-none">Приглашение</p>
        <p className="mt-3 font-neucha text-xl">22 августа · суббота</p>
        <p className="mt-6 font-patrick text-lg opacity-70">лучше на компьютере</p>
        <p className="mt-8 inline-block paper-border-thin bg-honey/70 px-5 py-2 font-neucha text-xl shadow-stamp">
          Открыть приглашение
        </p>
      </div>
    </button>
  );
}
