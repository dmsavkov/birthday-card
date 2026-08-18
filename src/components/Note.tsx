type NoteProps = {
  mark: string;
  title: string;
  body: string;
  rotate: string;
  accent?: boolean;
};

export function Note({ mark, title, body, rotate, accent = false }: NoteProps) {
  return (
    <div
      className={`w-[88%] paper-border px-3 py-1.5 shadow-stamp md:py-2 ${accent ? "bg-honey/80" : "bg-white/90"}`}
      style={{ transform: `rotate(${rotate})` }}
    >
      <div className="flex items-start gap-2">
        <span className="mt-0.5 font-patrick text-[15px] leading-none">{mark}</span>
        <div className="min-w-0">
          <p className={`font-neucha text-[15px] leading-tight md:text-[17px] ${accent ? "font-bold" : ""}`}>
            {title}
          </p>
          {body ? (
            <p className="font-patrick text-[11px] leading-tight opacity-65 md:text-[12px]">{body}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
