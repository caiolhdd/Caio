import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  // Cada página é um HTML próprio: o perfil em / e /pt, as skills em /skills e /pt/skills, a história de cada uma em /skills/<nome> (modelo skill.html), os serviços em /servicos
  appType: "mpa",
  build: { copyPublicDir: !isSsrBuild, ...(!isSsrBuild && { rolldownOptions: { input: ["index.html", "pt.html", "skills.html", "pt/skills.html", "skill.html", "pt/skill.html", "servicos.html"] } }) },
}));
