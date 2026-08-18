import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Project Pages URL: https://dmsavkov.github.io/birthday-card/
  base: "/birthday-card/",
});
