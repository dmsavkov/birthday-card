import { invitation } from "../content";
import { DateRing, ScrollArrow, Squiggle } from "./Doodles";
import { VideoStage } from "./VideoStage";

type PageInvitationProps = {
  src: string;
  active: boolean;
  soundUnlocked: boolean;
};

export function PageInvitation({ src, active, soundUnlocked }: PageInvitationProps) {
  return (
    <section className="scene relative flex flex-col pb-14">
      <VideoStage src={src} active={active} soundUnlocked={soundUnlocked} side="hero" objectPosition="center 42%" />

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-5 py-3">
        <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center">
          <h1
            className="font-caveat text-[42px] font-bold leading-[0.9] tracking-[-0.02em] lg:text-[68px]"
            style={{ transform: "rotate(-1.5deg)" }}
          >
            {invitation.title}
          </h1>
          <Squiggle className="mt-0.5 h-[18px] w-[240px] lg:h-[22px] lg:w-[280px]" />

          <div className="relative mt-3 lg:mt-5">
            <DateRing className="pointer-events-none absolute -inset-3 hidden h-[132px] w-[240px] lg:block" />
            <div
              className="relative bg-white px-7 py-2.5 text-center paper-border shadow-stamp lg:px-8 lg:py-3"
              style={{ transform: "rotate(0.8deg)" }}
            >
              <div className="font-caveat text-[34px] font-bold leading-none lg:text-[48px]">{invitation.date}</div>
              <div className="mt-0.5 font-neucha text-[18px] tracking-wide lg:text-[22px]">{invitation.weekday}</div>
              <div className="mt-0.5 font-patrick text-[12px] opacity-60 lg:text-[13px]">{invitation.kicker}</div>
            </div>
            <div className="absolute -right-5 -top-2 text-plum" style={{ transform: "rotate(12deg)" }}>
              ✦
            </div>
            <div className="absolute -bottom-2 -left-4 text-sm text-sage">✦</div>
          </div>

          <p className="mt-3 font-neucha text-[18px] leading-[1.2] lg:mt-5 lg:text-[23px]" style={{ transform: "rotate(-0.6deg)" }}>
            {invitation.together}
          </p>
          <p className="mt-1 max-w-sm font-patrick text-[13px] opacity-70 lg:text-[14px]">
            {invitation.freeEntry} {invitation.weather}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 lg:mt-5">
            <div
              className="bg-honey/60 px-3 py-1.5 font-patrick text-[13px] leading-none paper-border shadow-stamp lg:text-[14px]"
              style={{ transform: "rotate(-1deg)" }}
            >
              {invitation.garageChip}
            </div>
            <span className="font-patrick text-base opacity-50">↝</span>
            <div
              className="bg-white px-3 py-1.5 font-patrick text-[13px] leading-none paper-border shadow-stamp lg:text-[14px]"
              style={{ transform: "rotate(1deg)" }}
            >
              {invitation.homeChip}
            </div>
          </div>

          <div className="mt-3 hidden flex-col items-center gap-1 lg:mt-5 lg:flex">
            <div className="font-patrick text-[14px] tracking-wide opacity-50">{invitation.scrollHint}</div>
            <div className="bounce">
              <ScrollArrow />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
