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
  hero: "h-[32svh] w-full shrink-0 video-fade-bottom lg:h-[58svh]",
  left: "h-[32svh] w-full shrink-0 px-4 pt-3 lg:h-full lg:w-[36%] lg:px-5 lg:py-6",
  right:
    "order-first h-[32svh] w-full shrink-0 px-4 pt-3 lg:order-2 lg:h-full lg:w-[36%] lg:px-5 lg:py-6",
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
