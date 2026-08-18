import { home, videoUrl } from "../content";
import { LoopVideo } from "./LoopVideo";
import { HomeOverlay } from "./MotionLayers";
import { Note } from "./Note";
import { Squiggle } from "./Doodles";
import { StageFrame } from "./StageFrame";

const ROTATIONS = ["-1deg", "1deg", "-1deg", "1deg", "-1deg"];

type PageHomeProps = {
  active: boolean;
  soundUnlocked: boolean;
};

export function PageHome({ active, soundUnlocked }: PageHomeProps) {
  return (
    <section className="scene relative flex flex-col bg-peach pb-16 md:grid md:grid-cols-[58%_42%] md:gap-0">
      <div className="order-2 flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden px-3 py-1 md:order-1 md:items-start md:px-8">
        <h2 className="font-caveat text-[28px] font-bold leading-[0.95] md:text-[42px]" style={{ transform: "rotate(0.8deg)" }}>
          {home.title}
        </h2>
        <p className="mt-0.5 font-neucha text-[13px] opacity-70 md:text-[17px]">{home.subtitle}</p>

        <div className="mt-2 flex w-full flex-col items-center gap-1.5 md:mt-4 md:gap-2">
          {home.notes.map((note, index) => (
            <Note
              key={note.title}
              mark={note.mark}
              title={note.title}
              body={note.body}
              rotate={ROTATIONS[index] ?? "0deg"}
            />
          ))}
        </div>

        <div className="relative mt-2 self-center md:mt-4">
          <div className="bg-white px-5 py-2 text-center paper-border shadow-stamp md:px-6 md:py-3" style={{ transform: "rotate(1deg)" }}>
            <div className="font-caveat text-[22px] font-bold leading-none md:text-[30px]">{home.closingTitle}</div>
            <Squiggle className="mx-auto mt-1 h-[10px] w-[140px]" />
            <p className="mt-1 font-neucha text-[13px] opacity-80 md:text-[15px]">{home.closingBody}</p>
          </div>
        </div>

        <div className="mt-2 text-center font-patrick text-[11px] leading-tight opacity-60 md:text-[13px]">
          <p>{home.ps}</p>
          <p>
            форма одежды — <span className="bg-white px-1.5 paper-border-thin">{home.dress}</span>
          </p>
          <p className="mt-1 font-caveat text-xl text-ink opacity-90 md:text-2xl">{home.signature}</p>
          <p className="text-[11px] opacity-40">{home.mark}</p>
        </div>
      </div>

      <div className="order-1 md:order-2 md:h-full">
        <StageFrame>
          <LoopVideo src={videoUrl(3)} active={active} soundUnlocked={soundUnlocked} fit="contain" />
          <HomeOverlay active={active} />
        </StageFrame>
      </div>
    </section>
  );
}
