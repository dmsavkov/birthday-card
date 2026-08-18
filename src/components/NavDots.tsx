import { PAGE_LABELS } from "../content";

type NavDotsProps = {
  activeIndex: number;
  onSelect: (index: number) => void;
};

export function NavDots({ activeIndex, onSelect }: NavDotsProps) {
  return (
    <nav
      className="pointer-events-none fixed inset-x-0 bottom-3 z-30 flex flex-col items-center gap-1.5 md:bottom-4"
      aria-label="Страницы приглашения"
    >
      <p className="font-patrick text-[13px] tracking-wide text-ink/70">← свайп →</p>
      <div className="pointer-events-auto flex items-center gap-3">
        {PAGE_LABELS.map((label, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={label}
              type="button"
              onClick={() => onSelect(index)}
              className="flex h-11 w-11 items-center justify-center"
              aria-label={`Перейти: ${label}`}
              aria-current={isActive ? "page" : undefined}
            >
              <span
                className={`block h-3 w-3 rounded-full border-2 border-ink transition-transform ${
                  isActive ? "scale-125 bg-ink" : "bg-paper"
                }`}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
