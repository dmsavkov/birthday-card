import { PAGE_LABELS } from "../content";

type NavDotsProps = {
  activeIndex: number;
  onSelect: (index: number) => void;
};

export function NavDots({ activeIndex, onSelect }: NavDotsProps) {
  return (
    <nav
      className="fixed right-3 top-1/2 z-30 flex -translate-y-1/2 flex-col items-center gap-4 sm:right-4"
      aria-label="Страницы приглашения"
    >
      {PAGE_LABELS.map((label, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={label}
            type="button"
            onClick={() => onSelect(index)}
            className="group relative flex items-center justify-center"
            aria-label={`Перейти: ${label}`}
            aria-current={isActive ? "page" : undefined}
          >
            <span
              className={`flex h-4 w-4 items-center justify-center paper-border-thin transition-all duration-300 ${
                isActive ? "scale-110 bg-ink" : "bg-paper hover:scale-110"
              }`}
            >
              {isActive ? <span className="h-[5px] w-[5px] rounded-full bg-paper" /> : null}
            </span>
            <span className="pointer-events-none absolute right-6 hidden whitespace-nowrap bg-paper px-2.5 py-1 font-neucha text-sm opacity-0 paper-border-thin transition-all duration-200 group-hover:opacity-100 sm:block">
              {label}
            </span>
          </button>
        );
      })}
      <div className="mt-2 hidden origin-center translate-y-6 rotate-90 font-patrick text-[11px] tracking-wide opacity-40 sm:block">
        листай
      </div>
    </nav>
  );
}
