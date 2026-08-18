import { invitation, videoUrl } from "../content";
import { DateRing, ScrollArrow, Squiggle } from "./Doodles";
import { LoopVideo } from "./LoopVideo";

type PageInvitationProps = {
  active: boolean;
  soundUnlocked: boolean;
};

export function PageInvitation({ active, soundUnlocked }: PageInvitationProps) {
  return (
    <section className="scene relative flex flex-col">
      <div className="h-[40svh] w-full shrink-0 overflow-hidden border-b-2 border-ink lg:h-[60svh]">
        <LoopVideo src={videoUrl(1)} active={active} soundUnlocked={soundUnlocked} />
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-y-auto px-5 py-4">
        <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center">
          <h1
            className="font-caveat text-[52px] font-bold leading-[0.9] tracking-[-0.02em] lg:text-[68px]"
            style={{ transform: "rotate(-1.5deg)" }}
          >
            {invitation.title}
          </h1>
          <Squiggle className="mt-1 h-[22px] w-[280px]" />

          <div className="relative mt-5">
            <DateRing className="pointer-events-none absolute -inset-3 h-[132px] w-[240px]" />
            <div
              className="relative bg-white px-8 py-3 text-center paper-border shadow-stamp"
              style={{ transform: "rotate(0.8deg)" }}
            >
              <div className="font-caveat text-[40px] font-bold leading-none lg:text-[48px]">{invitation.date}</div>
              <div className="mt-1 font-neucha text-[20px] tracking-wide lg:text-[22px]">{invitation.weekday}</div>
              <div className="mt-1 font-patrick text-[13px] opacity-60">{invitation.kicker}</div>
            </div>
            <div className="absolute -right-5 -top-2 text-plum" style={{ transform: "rotate(12deg)" }}>
              ✦
            </div>
            <div className="absolute -bottom-2 -left-4 text-sm text-sage">✦</div>
          </div>

          <p className="mt-5 font-neucha text-[20px] leading-[1.2] lg:text-[23px]" style={{ transform: "rotate(-0.6deg)" }}>
            {invitation.together}
          </p>
          <p className="mt-2 font-patrick text-[14px] opacity-70">
            {invitation.freeEntry} {invitation.weather}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <div
              className="bg-honey/60 px-3 py-1.5 font-patrick text-[14px] leading-none paper-border shadow-stamp"
              style={{ transform: "rotate(-1deg)" }}
            >
              {invitation.garageChip}
            </div>
            <span className="font-patrick text-base opacity-50">↝</span>
            <div
              className="bg-white px-3 py-1.5 font-patrick text-[14px] leading-none paper-border shadow-stamp"
              style={{ transform: "rotate(1deg)" }}
            >
              {invitation.homeChip}
            </div>
          </div>

          <div className="mt-5 flex flex-col items-center gap-1">
            <div className="font-patrick text-[14px] tracking-wide opacity-50">{invitation.scrollHint}</div>
            <div className="bounce">
              <ScrollArrow />
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-[10%] left-6 rotate-[-8deg] font-patrick text-2xl opacity-30">
          ♡
        </div>
      </div>
    </section>
  );
}
