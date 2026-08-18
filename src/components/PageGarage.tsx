import { garage, videoUrl } from "../content";
import { GreenRule } from "./Doodles";
import { LoopVideo } from "./LoopVideo";
import { Note } from "./Note";

const ROTATIONS = ["-1.2deg", "0.9deg", "-0.7deg", "0.8deg", "-0.4deg", "-0.9deg", "1deg"];

type PageGarageProps = {
  active: boolean;
  soundUnlocked: boolean;
};

export function PageGarage({ active, soundUnlocked }: PageGarageProps) {
  return (
    <section className="scene relative flex flex-col bg-lawn/60 lg:flex-row">
      <div className="pointer-events-none absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#81B29A 1px, transparent 1px)", backgroundSize: "22px 22px" }} />

      <div className="h-[40svh] w-full shrink-0 overflow-hidden border-b-2 border-ink lg:h-full lg:w-[36%] lg:border-b-0 lg:border-r-2">
        <LoopVideo src={videoUrl(2)} active={active} soundUnlocked={soundUnlocked} />
      </div>

      <div className="relative mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col justify-center overflow-y-auto px-5 py-4 lg:max-w-none lg:px-12 lg:py-8">
        <h2 className="font-caveat text-[34px] font-bold leading-[0.95] lg:text-[42px]" style={{ transform: "rotate(-1deg)" }}>
          {garage.title}
        </h2>
        <p className="mt-1 max-w-lg font-neucha text-[16px] leading-[1.25] opacity-70 lg:text-[18px]">{garage.subtitle}</p>
        <GreenRule className="mt-2 h-[6px] w-[120px]" />

        <div className="mt-4 flex flex-col gap-2 lg:mt-5 lg:gap-2.5">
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
          className="mt-4 self-start bg-paper px-3 py-1.5 font-patrick text-[14px] opacity-80 paper-border-thin lg:text-[15px]"
          style={{ transform: "rotate(-0.8deg)" }}
        >
          {garage.footer}
        </p>
      </div>
    </section>
  );
}
