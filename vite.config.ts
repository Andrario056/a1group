import { defineConfig } from "vite-plus";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  // GitHub Pages sirve el sitio en `/<repo>/`; el workflow define VITE_BASE.
  base: process.env.VITE_BASE ?? "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  fmt: {
    // docs/ son maquetas de referencia; cms/, api/ y supabase/ son apps
    // independientes con su propia toolchain (Strapi, Prisma, Supabase CLI).
    ignorePatterns: ["dist/**", "docs/**", "cms/**", "api/**", "supabase/**"],
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
    ignorePatterns: ["dist/**", "docs/**", "cms/**", "api/**", "supabase/**"],
  },
});
