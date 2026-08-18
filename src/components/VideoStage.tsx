import { type ReactNode } from "react";
import { LoopVideo } from "./LoopVideo";

type StageSide = "hero" | "left" | "right";

type VideoStageProps = {
  src: string;
  active: boolean;
  soundUnlocked: boolean;
  side: StageSide;
  objectPosition?: string;
  overlay?: ReactNode;
};

const SIDE_CLASS: Record<StageSide, string> = {
  hero: "h-[38svh] w-full shrink-0 video-fade-bottom lg:h-[56svh]",
  left: "h-[40svh] w-full shrink-0 px-3 pb-3 pt-3 lg:h-full lg:w-[38%] lg:px-5 lg:py-8",
  right:
    "order-first h-[40svh] w-full shrink-0 px-3 pb-4 pt-3 lg:order-2 lg:h-full lg:w-[38%] lg:px-5 lg:py-8",
};

export function VideoStage({
  src,
  active,
  soundUnlocked,
  side,
  objectPosition = "center",
  overlay,
}: VideoStageProps) {
  return (
    <div className={`relative ${SIDE_CLASS[side]}`}>
      <div className={`relative h-full w-full overflow-hidden ${side === "hero" ? "" : "paper-stage"}`}>
        <LoopVideo
          src={src}
          active={active}
          soundUnlocked={soundUnlocked}
          objectPosition={objectPosition}
        />
        {overlay}
      </div>
    </div>
  );
}
