# Site do Caio Gomes

React, Vite, Tailwind v4, shadcn/ui, Motion e Motion Primitives.

```sh
npm install
npm run dev     # desenvolvimento
npm run build   # confere os tipos e gera dist/
```

- `src/content/site.ts`: todo o texto e os contatos
- `src/components/`: uma seção por arquivo (`topo`, `projetos`, `percurso`, `contato`); `solucao` mostra problema, o que foi feito e resultado
- `src/components/ui/`: componentes do shadcn
- `public/img/`: fotos

Quem ativa "reduzir movimento" no aparelho vê o site sem as animações automáticas.
O push na branch de produção publica na Vercel.
