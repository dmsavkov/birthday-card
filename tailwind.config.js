/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FFFBF0",
        ink: "#22201B",
        sage: "#81B29A",
        plum: "#9A8C98",
        honey: "#F2CC8F",
        coral: "#E07A5F",
        peach: "#FFF1E6",
        lawn: "#F1F5E9",
      },
      fontFamily: {
        caveat: ["Caveat", "cursive"],
        neucha: ["Neucha", "cursive"],
        patrick: ["Patrick Hand", "cursive"],
      },
      boxShadow: {
        stamp: "3px 3px 0 0 #22201B",
        stampLg: "4px 4px 0 0 #22201B",
      },
    },
  },
  plugins: [],
};
