# Site do Caio Gomes

React, Vite, Tailwind v4, shadcn/ui e Motion.

```sh
npm install
npm run dev     # desenvolvimento
npm run build   # confere os tipos e gera dist/
```

- `src/content/site.ts`: todo o texto e os contatos
- `src/components/`: uma seção por arquivo (`topo`, `habilidades`, `projetos`…)
- `src/components/ui/`: componentes do shadcn
- `public/img/`: fotos

Quem ativa "reduzir movimento" no aparelho vê o site sem as animações automáticas.
O push na branch de produção publica na Vercel.
