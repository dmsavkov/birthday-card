import { useCallback, useEffect, useRef, useState } from "react";
import { CoverGate } from "./components/CoverGate";
import { NavDots } from "./components/NavDots";
import { PageGarage } from "./components/PageGarage";
import { PageHome } from "./components/PageHome";
import { PageInvitation } from "./components/PageInvitation";
import { SceneShell, scrollToScene } from "./components/SceneShell";
import { srcForPage, useVideoPreload } from "./lib/videoPreload";

export default function App() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const preload = useVideoPreload();
  const [opened, setOpened] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const goTo = useCallback((index: number) => {
    scrollToScene(scrollerRef.current, index);
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    if (!opened) {
      return;
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowDown" || event.key === "PageDown" || event.key === " ") {
        event.preventDefault();
        goTo(Math.min(2, activeIndex + 1));
      }
      if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        goTo(Math.max(0, activeIndex - 1));
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, goTo, opened]);

  return (
    <div className="relative min-h-[100svh] bg-paper text-ink">
      <div className="grain" />
      <div className="grain-2" />
      <div className="vignette" />

      {opened ? <NavDots activeIndex={activeIndex} onSelect={goTo} /> : null}

      <SceneShell scrollerRef={scrollerRef} onActiveChange={setActiveIndex} locked={!opened}>
        <PageInvitation
          src={srcForPage(preload, 1)}
          active={activeIndex === 0}
          soundUnlocked={opened}
        />
        <PageGarage
          src={srcForPage(preload, 2)}
          active={opened && activeIndex === 1}
          soundUnlocked={opened}
        />
        <PageHome
          src={srcForPage(preload, 3)}
          active={opened && activeIndex === 2}
          soundUnlocked={opened}
        />
      </SceneShell>

      {opened ? null : (
        <CoverGate progress={preload.progress} page1Ready={preload.page1Ready} onOpen={() => setOpened(true)} />
      )}
    </div>
  );
}
