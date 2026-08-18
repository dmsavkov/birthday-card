import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

type LoopVideoProps = {
  src: string;
  active: boolean;
  soundUnlocked: boolean;
  objectPosition?: string;
  className?: string;
};

export function LoopVideo({
  src,
  active,
  soundUnlocked,
  objectPosition = "center",
  className = "",
}: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video) {
      return;
    }

    video.muted = !soundUnlocked || !active;

    if (reducedMotion || !active) {
      video.pause();
      return;
    }

    const play = async () => {
      try {
        await video.play();
      } catch {
        video.muted = true;
        try {
          await video.play();
        } catch (error) {
          console.warn("Video playback blocked", { src, error });
        }
      }
    };

    void play();
  }, [active, reducedMotion, soundUnlocked, src]);

  return (
    <video
      ref={ref}
      src={src}
      className={`h-full w-full object-cover ${className}`}
      style={{ objectPosition }}
      loop
      playsInline
      preload="auto"
      muted
      autoPlay={active}
      aria-hidden="true"
    />
  );
}
