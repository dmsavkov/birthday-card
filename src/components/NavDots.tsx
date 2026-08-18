import { PAGE_LABELS } from "../content";

type NavDotsProps = {
  activeIndex: number;
  onSelect: (index: number) => void;
};

export function NavDots({ activeIndex, onSelect }: NavDotsProps) {
  return (
    <nav
      className="fixed bottom-2 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 bg-paper/95 px-3 py-1.5 paper-border-thin sm:bottom-3 sm:gap-4 sm:px-4"
      aria-label="Страницы приглашения"
    >
      {PAGE_LABELS.map((label, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={label}
            type="button"
            onClick={() => onSelect(index)}
            className="group relative flex h-8 w-8 items-center justify-center"
            aria-label={`Перейти: ${label}`}
            aria-current={isActive ? "page" : undefined}
          >
            <span
              className={`flex h-3.5 w-3.5 items-center justify-center paper-border-thin transition-all duration-300 ${
                isActive ? "scale-110 bg-ink" : "bg-paper hover:scale-110"
              }`}
            >
              {isActive ? <span className="h-[5px] w-[5px] rounded-full bg-paper" /> : null}
            </span>
            <span className="pointer-events-none absolute -top-8 hidden whitespace-nowrap bg-paper px-2 py-0.5 font-neucha text-xs opacity-0 paper-border-thin transition-all duration-200 group-hover:opacity-100 sm:block">
              {label}
            </span>
          </button>
        );
      })}
      <span className="hidden font-patrick text-[11px] tracking-wide opacity-40 sm:inline">листай ↓</span>
    </nav>
  );
}
