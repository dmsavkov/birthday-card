import { useCallback, useEffect, useRef, useState } from "react";
import { NavDots } from "./components/NavDots";
import { PageGarage } from "./components/PageGarage";
import { PageHome } from "./components/PageHome";
import { PageInvitation } from "./components/PageInvitation";
import { SceneShell, scrollToScene } from "./components/SceneShell";

export default function App() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [soundUnlocked, setSoundUnlocked] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const goTo = useCallback((index: number) => {
    scrollToScene(scrollerRef.current, index);
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
        event.preventDefault();
        goTo(Math.min(2, activeIndex + 1));
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        goTo(Math.max(0, activeIndex - 1));
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, goTo]);

  return (
    <div className="relative h-[100svh] overflow-hidden bg-paper text-ink">
      <div className="grain" />
      <div className="grain-2" />

      <SceneShell scrollerRef={scrollerRef} onActiveChange={setActiveIndex}>
        <PageInvitation
          active={activeIndex === 0}
          soundUnlocked={soundUnlocked}
          onUnlockSound={() => setSoundUnlocked(true)}
        />
        <PageGarage active={activeIndex === 1} soundUnlocked={soundUnlocked} />
        <PageHome active={activeIndex === 2} soundUnlocked={soundUnlocked} />
      </SceneShell>

      <NavDots activeIndex={activeIndex} onSelect={goTo} />
    </div>
  );
}
