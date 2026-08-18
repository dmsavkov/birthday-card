import { garage } from "../content";
import { GreenRule } from "./Doodles";
import { SmokeOverlay } from "./MotionOverlays";
import { Note } from "./Note";
import { VideoStage } from "./VideoStage";

const ROTATIONS = ["-1.2deg", "0.9deg", "-0.7deg", "0.8deg", "-0.4deg", "-0.9deg", "1deg"];

type PageGarageProps = {
  src: string;
  active: boolean;
  soundUnlocked: boolean;
};

export function PageGarage({ src, active, soundUnlocked }: PageGarageProps) {
  return (
    <section className="scene relative flex flex-col bg-lawn/80 pb-14 lg:flex-row">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "radial-gradient(#81B29A 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      />

      <VideoStage
        src={src}
        active={active}
        soundUnlocked={soundUnlocked}
        side="left"
        objectPosition="center 78%"
        overlay={<SmokeOverlay />}
      />

      <div className="relative mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col justify-center px-5 py-3 lg:max-w-none lg:px-12 lg:py-8">
        <h2 className="font-caveat text-[30px] font-bold leading-[0.95] lg:text-[42px]" style={{ transform: "rotate(-1deg)" }}>
          {garage.title}
        </h2>
        <p className="mt-1 line-clamp-2 max-w-lg font-neucha text-[14px] leading-[1.25] opacity-70 lg:line-clamp-none lg:text-[18px]">
          {garage.subtitle}
        </p>
        <GreenRule className="mt-1.5 h-[6px] w-[120px]" />

        <div className="mt-3 flex flex-col items-start gap-1.5 lg:mt-5 lg:gap-2">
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
          className="mt-3 self-start bg-paper px-3 py-1 font-patrick text-[13px] opacity-80 paper-border-thin lg:mt-4 lg:text-[15px]"
          style={{ transform: "rotate(-0.8deg)" }}
        >
          {garage.footer}
        </p>
      </div>
    </section>
  );
}
