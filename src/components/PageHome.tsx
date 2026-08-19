import { home } from "../content";
import { HearthOverlay } from "./MotionOverlays";
import { Note, NoteBoard } from "./Note";
import { Squiggle } from "./Doodles";
import { VideoStage } from "./VideoStage";

const ROTATIONS = ["-0.9deg", "0.8deg", "-0.6deg", "0.7deg", "-0.8deg", "0.6deg"];

type PageHomeProps = {
  src: string;
  active: boolean;
  soundUnlocked: boolean;
};

export function PageHome({ src, active, soundUnlocked }: PageHomeProps) {
  return (
    <section className="scene relative flex flex-col bg-peach pb-24 lg:flex-row">
      <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col justify-start bg-peach px-5 pb-3 pt-4 lg:order-1 lg:max-w-none lg:justify-center lg:bg-transparent lg:px-12 lg:pb-8 lg:pt-12">
        <h2 className="shrink-0 font-caveat text-[28px] font-bold leading-none lg:text-[42px]" style={{ transform: "rotate(0.8deg)" }}>
          {home.title}
        </h2>
        <p className="mt-1 font-neucha text-[14px] leading-[1.2] opacity-70 lg:text-[18px]">{home.subtitle}</p>

        <NoteBoard>
          {home.notes.map((note, index) => (
            <Note
              key={note.title}
              mark={note.mark}
              title={note.title}
              body={note.body}
              rotate={ROTATIONS[index] ?? "0deg"}
              echo={note.echo}
            />
          ))}
          <p className="col-span-2 font-patrick text-[12px] opacity-45 lg:text-[13px]">{home.watermelonEcho}</p>
        </NoteBoard>

        <div className="relative mt-3 self-center lg:mt-6">
          <div className="bg-white px-5 py-3 text-center paper-border shadow-stampLg lg:px-6 lg:py-4" style={{ transform: "rotate(1deg)" }}>
            <div className="font-caveat text-[24px] font-bold leading-[0.95] lg:text-[32px]">{home.closingTitle}</div>
            <Squiggle className="mx-auto mt-1 h-[12px] w-[150px] lg:mt-2 lg:h-[14px] lg:w-[180px]" />
            <p className="mt-1 max-w-sm font-neucha text-[14px] leading-[1.2] opacity-80 lg:mt-2 lg:text-[17px]">
              {home.closingBody}
            </p>
          </div>
          <div className="absolute -right-2 -top-3 rotate-12 text-base">♡</div>
        </div>

        <div
          className="mt-3 text-center font-patrick text-[12px] leading-[1.3] opacity-60 lg:mt-5 lg:text-[14px]"
          style={{ transform: "rotate(-0.4deg)" }}
        >
          <p>{home.ps}</p>
          <p className="mt-0.5">
            форма одежды — <span className="bg-white px-1.5 py-0.5 paper-border-thin">как удобно</span>
          </p>
          <p className="mt-2 font-caveat text-xl text-ink opacity-90 lg:text-2xl hidden lg:block">{home.signature}</p>
          <p className="pointer-events-none absolute right-4 bottom-[78px] font-caveat text-xl text-ink opacity-90 lg:hidden">
            {home.signature}
          </p>
          <p className="mt-0.5 text-[12px] opacity-40">{home.mark}</p>
        </div>
      </div>

      <VideoStage
        src={src}
        active={active}
        soundUnlocked={soundUnlocked}
        side="right"
        objectPosition="center 35%"
        overlay={<HearthOverlay />}
      />
    </section>
  );
}
