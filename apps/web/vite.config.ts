import { defineConfig } from "vite";
// alijrizvi.github.io is a user site, so it is served from the domain root.
export default defineConfig({ base: "/", build: { outDir: "dist", emptyOutDir: true } });
