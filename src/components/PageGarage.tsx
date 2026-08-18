import { garage, videoUrl } from "../content";
import { GreenRule } from "./Doodles";
import { LoopVideo } from "./LoopVideo";
import { GarageOverlay } from "./MotionLayers";
import { Note } from "./Note";
import { StageFrame } from "./StageFrame";

const ROTATIONS = ["-1deg", "1deg", "-1deg", "1deg", "-1deg"];

type PageGarageProps = {
  active: boolean;
  soundUnlocked: boolean;
};

export function PageGarage({ active, soundUnlocked }: PageGarageProps) {
  return (
    <section className="scene relative flex flex-col bg-lawn pb-16 md:grid md:grid-cols-[42%_58%] md:gap-0">
      <StageFrame>
        <LoopVideo src={videoUrl(2)} active={active} soundUnlocked={soundUnlocked} fit="contain" />
        <GarageOverlay active={active} />
      </StageFrame>

      <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden px-3 py-1 md:items-start md:px-8">
        <h2 className="font-caveat text-[30px] font-bold leading-[0.95] md:text-[42px]" style={{ transform: "rotate(-1deg)" }}>
          {garage.title}
        </h2>
        <p className="mt-0.5 max-w-md text-center font-neucha text-[13px] leading-snug opacity-70 md:text-left md:text-[17px]">
          {garage.subtitle}
        </p>
        <GreenRule className="mt-1 h-[6px] w-[100px]" />

        <div className="mt-2 flex w-full flex-col items-center gap-1.5 md:mt-4 md:gap-2">
          {garage.notes.map((note, index) => (
            <Note
              key={note.title}
              mark={note.mark}
              title={note.title}
              body={note.body}
              rotate={ROTATIONS[index] ?? "0deg"}
              accent={note.accent}
            />
          ))}
        </div>

        <p
          className="mt-2 bg-paper px-3 py-1 font-patrick text-[12px] opacity-80 paper-border-thin md:mt-3 md:text-[14px]"
          style={{ transform: "rotate(-0.8deg)" }}
        >
          {garage.footer}
        </p>
      </div>
    </section>
  );
}
