import { type ReactNode, type RefObject, useEffect } from "react";

type SceneShellProps = {
  scrollerRef: RefObject<HTMLDivElement | null>;
  onActiveChange: (index: number) => void;
  locked?: boolean;
  children: ReactNode;
};

export function SceneShell({ scrollerRef, onActiveChange, locked = false, children }: SceneShellProps) {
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

    return () => observer.disconnect();
  }, [onActiveChange, scrollerRef]);

  return (
    <div
      ref={scrollerRef}
      className={`scene-shell relative h-[100svh] w-full overflow-x-hidden ${locked ? "overflow-hidden" : "overflow-y-auto"}`}
      style={{ scrollSnapType: "y mandatory", scrollBehavior: "smooth" }}
    >
      {children}
    </div>
  );
}

export function scrollToScene(scroller: HTMLDivElement | null, index: number): void {
  const section = scroller?.querySelectorAll<HTMLElement>("section.scene")[index];
  section?.scrollIntoView({ behavior: "smooth", block: "start" });
}
