import { invitation, videoUrl } from "../content";
import { DateRing, Squiggle } from "./Doodles";
import { HeroDecor } from "./MotionLayers";
import { LoopVideo } from "./LoopVideo";
import { OpenStamp } from "./OpenStamp";

type PageInvitationProps = {
  active: boolean;
  soundUnlocked: boolean;
  onUnlockSound: () => void;
};

export function PageInvitation({ active, soundUnlocked, onUnlockSound }: PageInvitationProps) {
  return (
    <section className="scene relative flex flex-col bg-paper pb-16">
      <div className="relative h-[42svh] w-full shrink-0 overflow-hidden md:h-[58svh]">
        <LoopVideo src={videoUrl(1)} active={active} soundUnlocked={soundUnlocked} eager fit="cover" />
        <HeroDecor active={active} />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-paper" />
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center px-5 pb-2 text-center">
        <h1
          className="font-caveat text-[44px] font-bold leading-[0.9] tracking-[-0.02em] md:text-[64px]"
          style={{ transform: "rotate(-1.5deg)" }}
        >
          {invitation.title}
        </h1>
        <Squiggle className="mt-0.5 h-[18px] w-[240px] md:h-[22px] md:w-[280px]" />

        <div className="relative mt-3 md:mt-5">
          <DateRing className="pointer-events-none absolute -inset-3 hidden h-[120px] w-[220px] md:block" />
          <div
            className="relative bg-white/90 px-7 py-2 text-center paper-border shadow-stamp md:px-8 md:py-3"
            style={{ transform: "rotate(0.8deg)" }}
          >
            <div className="font-caveat text-[34px] font-bold leading-none md:text-[46px]">{invitation.date}</div>
            <div className="font-neucha text-[18px] tracking-wide md:text-[22px]">{invitation.weekday}</div>
            <div className="font-patrick text-[12px] opacity-60 md:text-[13px]">{invitation.kicker}</div>
          </div>
        </div>

        <p className="mt-3 font-neucha text-[18px] md:mt-4 md:text-[22px]">{invitation.together}</p>
        <p className="mt-1 max-w-md font-patrick text-[13px] opacity-70 md:text-[14px]">
          {invitation.freeEntry} {invitation.weather}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 md:mt-4">
          <div className="bg-honey/60 px-3 py-1 font-patrick text-[13px] paper-border shadow-stamp" style={{ transform: "rotate(-1deg)" }}>
            {invitation.garageChip}
          </div>
          <span className="opacity-50">↝</span>
          <div className="bg-white px-3 py-1 font-patrick text-[13px] paper-border shadow-stamp" style={{ transform: "rotate(1deg)" }}>
            {invitation.homeChip}
          </div>
        </div>

        <div className="mt-4 min-h-[48px] md:mt-5">
          <OpenStamp visible={!soundUnlocked} onOpen={onUnlockSound} />
        </div>
      </div>
    </section>
  );
}
