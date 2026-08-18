import { type ReactNode } from "react";

type NoteProps = {
  mark: string;
  title: string;
  body: string;
  rotate: string;
  accent?: boolean;
  echo?: boolean;
};

export function Note({ mark, title, body, rotate, accent = false, echo = false }: NoteProps) {
  const background = accent ? "bg-honey/70" : echo ? "bg-paper" : "bg-white";

  return (
    <div
      className={`${accent ? "col-span-2" : ""} w-full min-w-0 paper-border ${background} px-2.5 py-1.5 shadow-stamp lg:px-3`}
      style={{ transform: `rotate(${rotate})` }}
    >
      <div className="flex gap-2">
        <span className="mt-0.5 shrink-0 font-patrick text-[15px] leading-none">{mark}</span>
        <div className="min-w-0 flex-1">
          <span className={`block font-neucha text-[15px] leading-[1.15] lg:text-[17px] ${accent ? "font-bold" : ""}`}>
            {title}
          </span>
          {body ? (
            <span className="mt-0.5 block font-patrick text-[12px] leading-normal opacity-70 lg:text-[13px]">
              {body}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function NoteBoard({ children }: { children: ReactNode }) {
  return <div className="mt-3 grid grid-cols-2 items-start gap-2 lg:mt-5 lg:gap-2.5">{children}</div>;
}
