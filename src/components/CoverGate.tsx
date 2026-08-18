import { useEffect, useState } from "react";

type CoverGateProps = {
  progress: number;
  page1Ready: boolean;
  onOpen: () => void;
};

export function CoverGate({ progress, page1Ready, onOpen }: CoverGateProps) {
  const [phase, setPhase] = useState<"idle" | "loading" | "leaving">("idle");

  useEffect(() => {
    if (phase !== "leaving") {
      return;
    }
    const timeout = window.setTimeout(() => onOpen(), 480);
    return () => window.clearTimeout(timeout);
  }, [onOpen, phase]);

  useEffect(() => {
    if (phase !== "loading" || !page1Ready) {
      return;
    }
    setPhase("leaving");
  }, [page1Ready, phase]);

  useEffect(() => {
    if (phase !== "loading") {
      return;
    }
    const timeout = window.setTimeout(() => setPhase("leaving"), 25000);
    return () => window.clearTimeout(timeout);
  }, [phase]);

  const handleOpen = () => {
    if (phase !== "idle") {
      return;
    }
    setPhase(page1Ready ? "leaving" : "loading");
  };

  const percent = Math.round(progress * 100);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-paper px-6 text-ink transition-opacity duration-500 ${
        phase === "leaving" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div
        className="paper-border relative w-full max-w-md bg-white px-10 py-12 text-center shadow-stampLg"
        style={{ transform: "rotate(-1.2deg)" }}
      >
        <div className="absolute -right-3 -top-2 font-patrick text-plum">✦</div>
        <div className="absolute -bottom-2 -left-3 font-patrick text-sage">✦</div>
        <p className="font-caveat text-5xl font-bold leading-none">Приглашение</p>
        <p className="mt-3 font-neucha text-xl">22 августа · суббота</p>
        <p className="mt-4 font-patrick text-[15px] leading-snug opacity-60">
          лучше включить звук,
          <br />
          да и смотреть на компьютере :)
        </p>

        {phase === "idle" ? (
          <button
            type="button"
            onClick={handleOpen}
            className="stamp-btn mt-8 inline-block bg-honey/80 px-6 py-2.5 font-neucha text-xl paper-border-thin shadow-stamp"
          >
            Открыть приглашение
          </button>
        ) : (
          <div className="mt-10">
            <p className="font-neucha text-lg">собираем страницы…</p>
            <div className="mx-auto mt-4 h-3 w-48 overflow-hidden bg-paper paper-border-thin">
              <div
                className="h-full bg-honey transition-[width] duration-200"
                style={{ width: `${Math.max(8, percent)}%` }}
              />
            </div>
            <p className="mt-2 font-patrick text-sm opacity-50">{percent}%</p>
          </div>
        )}
      </div>
    </div>
  );
}
