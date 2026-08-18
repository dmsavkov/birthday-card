export const PAGE_LABELS = ["Приглашение", "Гараж", "Дом"] as const;

export const invitation = {
  title: "ПРИГЛАШЕНИЕ",
  date: "22 августа",
  weekday: "суббота",
  kicker: "* почти как лето, но с тортиком",
  together: "Празднуем вместе :)",
  freeEntry: "Вход свободный.",
  weather: "В надежде на хорошую погоду :)",
  garageChip: "16:00 → гараж",
  homeChip: "18–19:00+ наш дом",
  swipeHint: "← свайп →",
  openStamp: "Открыть приглашение",
} as const;

export const garage = {
  title: "16:00 — ГАРАЖ",
  subtitle: "На свежем воздухе: шашлык, еда и, возможно, мотоцикл.",
  notes: [
    {
      mark: "🔥",
      title: "Шашлык",
      body: "Индейка и курица, маринад на кефире.",
      accent: false,
    },
    {
      mark: "🥔",
      title: "Картофель",
      body: "В рукаве, со специями.",
      accent: false,
    },
    {
      mark: "🥒",
      title: "Овощи и соусы",
      body: "Огурцы, помидоры, перец.",
      accent: false,
    },
    {
      mark: "🍉",
      title: "Арбуз",
      body: "Холодный, летний.",
      accent: false,
    },
    {
      mark: "!",
      title: "Шашлык по желанию",
      body: "Можно спокойно пропустить :)",
      accent: true,
    },
  ],
  footer: "Всех зову. Приезжайте как есть.",
} as const;

export const home = {
  title: "18–19:00+ — НАШ ДОМ",
  subtitle: "Поболтать, поиграть, поесть.",
  notes: [
    { mark: "♠", title: "Покер", body: "Карты, фишки, чуть азарта." },
    { mark: "🎂", title: "Торт", body: "Свечка, загадать желание." },
    { mark: "☕", title: "Чай", body: "Горячий, как надо." },
    { mark: "🥗", title: "Рис или салатик", body: "Панцанелла — ещё решим :)" },
    { mark: "💬", title: "Просто поговорить", body: "и побыть вместе." },
  ],
  closingTitle: "Буду рад видеть!",
  closingBody: "Хоть на шашлык, хоть только на торт.",
  ps: "p.s. всё без формальностей, как дома.",
  dress: "как удобно",
  signature: "D. Savkov",
  mark: "✦ 22.08 ✦",
} as const;

export function videoUrl(page: 1 | 2 | 3): string {
  return `${import.meta.env.BASE_URL}videos/page${page}.mp4`;
}
