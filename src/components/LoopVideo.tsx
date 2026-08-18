import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

type LoopVideoProps = {
  src: string;
  active: boolean;
  soundUnlocked: boolean;
  eager?: boolean;
  fit?: "cover" | "contain";
  className?: string;
};

export function LoopVideo({
  src,
  active,
  soundUnlocked,
  eager = false,
  fit = "cover",
  className = "",
}: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const ready = eager || active;

  useEffect(() => {
    const video = ref.current;
    if (!video || !ready) {
      return;
    }

    video.muted = !soundUnlocked;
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
  }, [active, ready, reducedMotion, soundUnlocked, src]);

  if (!ready) {
    return <div className={`h-full w-full bg-paper ${className}`} aria-hidden="true" />;
  }

  return (
    <video
      ref={ref}
      src={src}
      className={`h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"} ${className}`}
      style={{ filter: "saturate(0.88) contrast(0.96)" }}
      loop
      playsInline
      preload={eager ? "auto" : "metadata"}
      muted
      aria-hidden="true"
    />
  );
}
