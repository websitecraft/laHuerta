import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // El sitio se publica en https://websitecraft.github.io/laHuerta/
  // Si algún día usas un dominio propio (ej. lahuerta.com), cámbialo a "/".
  base: "/laHuerta/",
});
