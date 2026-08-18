import { type ReactNode, type RefObject, useEffect } from "react";

type SceneShellProps = {
  scrollerRef: RefObject<HTMLDivElement | null>;
  onActiveChange: (index: number) => void;
  children: ReactNode;
};

export function SceneShell({ scrollerRef, onActiveChange, children }: SceneShellProps) {
  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) {
      return;
    }

    const sections = Array.from(root.querySelectorAll<HTMLElement>("section.scene"));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) {
          return;
        }
        const index = sections.indexOf(visible.target as HTMLElement);
        if (index >= 0) {
          onActiveChange(index);
        }
      },
      { root, threshold: 0.55 },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) {
        return;
      }
      event.preventDefault();
      root.scrollLeft += event.deltaY;
    };

    root.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      observer.disconnect();
      root.removeEventListener("wheel", onWheel);
    };
  }, [onActiveChange, scrollerRef]);

  return (
    <div ref={scrollerRef} className="scene-shell">
      {children}
    </div>
  );
}

export function scrollToScene(scroller: HTMLDivElement | null, index: number): void {
  const section = scroller?.querySelectorAll<HTMLElement>("section.scene")[index];
  section?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
}
