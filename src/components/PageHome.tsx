import { home, videoUrl } from "../content";
import { LoopVideo } from "./LoopVideo";
import { Note } from "./Note";
import { Squiggle } from "./Doodles";

const ROTATIONS = ["-0.9deg", "0.8deg", "-0.6deg", "0.7deg", "-0.8deg", "0.6deg", "-0.5deg"];

type PageHomeProps = {
  active: boolean;
  soundUnlocked: boolean;
};

export function PageHome({ active, soundUnlocked }: PageHomeProps) {
  return (
    <section className="scene relative flex flex-col bg-peach/80 lg:flex-row">
      <div className="relative mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col justify-center overflow-y-auto px-5 py-4 lg:order-1 lg:max-w-none lg:px-12 lg:py-8">
        <h2 className="font-caveat text-[32px] font-bold leading-[0.95] lg:text-[42px]" style={{ transform: "rotate(0.8deg)" }}>
          {home.title}
        </h2>
        <p className="mt-1 font-neucha text-[16px] leading-[1.2] opacity-70 lg:text-[18px]">{home.subtitle}</p>

        <div className="mt-4 flex flex-col gap-2 lg:mt-5 lg:gap-2.5">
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
        </div>

        <div className="relative mt-5 self-center lg:mt-7">
          <div
            className="bg-white px-6 py-4 text-center paper-border shadow-stampLg"
            style={{ transform: "rotate(1deg)" }}
          >
            <div className="font-caveat text-[28px] font-bold leading-[0.95] lg:text-[32px]">{home.closingTitle}</div>
            <Squiggle className="mx-auto mt-2 h-[14px] w-[180px]" />
            <p className="mt-2 max-w-sm font-neucha text-[16px] leading-[1.2] opacity-80 lg:text-[17px]">{home.closingBody}</p>
          </div>
          <div className="absolute -right-2 -top-3 rotate-12 text-base">♡</div>
          <div className="absolute -bottom-2 -left-3 -rotate-[14deg] text-sm opacity-60">♡</div>
        </div>

        <div className="mt-5 text-center font-patrick text-[13px] leading-[1.3] opacity-60 lg:text-[14px]" style={{ transform: "rotate(-0.4deg)" }}>
          <p>{home.ps}</p>
          <p className="mt-1">
            форма одежды — <span className="bg-white px-1.5 py-0.5 paper-border-thin">как удобно</span>
          </p>
          <p className="mt-3 font-caveat text-2xl text-ink opacity-90">{home.signature}</p>
          <p className="mt-1 text-[12px] opacity-40">{home.mark}</p>
        </div>
      </div>

      <div className="order-first h-[40svh] w-full shrink-0 overflow-hidden border-b-2 border-ink lg:order-2 lg:h-full lg:w-[36%] lg:border-b-0 lg:border-l-2">
        <LoopVideo src={videoUrl(3)} active={active} soundUnlocked={soundUnlocked} />
      </div>
    </section>
  );
}
