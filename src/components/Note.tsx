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
      className={`paper-border ${background} px-3 py-2 shadow-stamp lg:px-4 lg:py-2.5`}
      style={{ transform: `rotate(${rotate})` }}
    >
      <div className="flex gap-2.5">
        <span className="mt-0.5 font-patrick text-base leading-none">{mark}</span>
        <div className="flex min-w-0 flex-col">
          <span className={`font-neucha text-[16px] leading-[1.15] lg:text-[18px] ${accent ? "font-bold" : ""}`}>
            {title}
          </span>
          {body ? (
            <span className="mt-0.5 whitespace-pre-line font-patrick text-[12px] leading-[1.25] opacity-70 lg:text-[13px]">
              {body}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
