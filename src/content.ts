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
  scrollHint: "листай вниз",
} as const;

export const garage = {
  title: "16:00 — ГАРАЖ",
  subtitle: "На свежем воздухе: пожарить шашлык, покушать и, возможно, покататься на мотоцикле.",
  notes: [
    {
      mark: "🔥",
      title: "Шашлык",
      body: "3 кг мяса — в основном индейка и курица.\nДля меня — как минимум :)\nМаринад желательно на кефире, но готовое тоже отлично.",
      accent: false,
    },
    {
      mark: "🥔",
      title: "Картофель",
      body: "В рукаве, со специями и кожурой.",
      accent: false,
    },
    {
      mark: "🥒",
      title: "Овощи",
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
      mark: "🥫",
      title: "Соусы",
      body: "",
      accent: false,
    },
    {
      mark: "!",
      title: "Шашлык по желанию",
      body: "Можно спокойно пропустить :)",
      accent: true,
    },
    {
      mark: "🏍",
      title: "Мотоцикл",
      body: "Возможно, немного покатаемся.",
      accent: false,
    },
  ],
  footer: "Всех зову. Будет по-домашнему — приезжайте как есть.",
} as const;

export const home = {
  title: "18–19:00+ — НАШ ДОМ",
  subtitle: "Поболтать, поиграть, поесть.",
  notes: [
    {
      mark: "♠",
      title: "Покер",
      body: "Карты, фишки, чуть азарта.",
      echo: false,
    },
    {
      mark: "🎂",
      title: "Торт",
      body: "Свечка, загадать желание.",
      echo: false,
    },
    {
      mark: "☕",
      title: "Чай",
      body: "Горячий, как надо.",
      echo: false,
    },
    {
      mark: "🍉",
      title: "Арбуз",
      body: "Ещё кусочек — если останется с гаража.",
      echo: true,
    },
    {
      mark: "🥗",
      title: "Рис или салатик",
      body: "Острый, панцанелла — ещё решим :)",
      echo: false,
    },
    {
      mark: "🥔",
      title: "Чипсы",
      body: "Может быть.",
      echo: false,
    },
    {
      mark: "💬",
      title: "И просто поговорить",
      body: "и побыть вместе.",
      echo: false,
    },
  ],
  closingTitle: "Буду рад видеть!",
  closingBody: "Приезжайте как хотите — хоть на шашлык, хоть только на торт.",
  ps: "p.s. всё без формальностей, как дома.",
  dress: "форма одежды — как удобно",
  signature: "D. Savkov",
  mark: "✦ 22.08 ✦",
} as const;

export function videoUrl(page: 1 | 2 | 3): string {
  return `${import.meta.env.BASE_URL}videos/page${page}.mp4`;
}
