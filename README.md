# Site do Caio Gomes

React, Vite, Tailwind v4, shadcn/ui, Motion.

```sh
npm install
npm run dev     # desenvolvimento
npm run build   # confere os tipos e gera dist/
```

- `src/content/site.ts`: todo o texto e os contatos
- `src/components/`: uma seção por arquivo (`topo`, `sistemas`, `campo`, `trajetoria`, `contato`); `cancela` é a cancela que abre no topo
- `src/components/ui/`: componentes do shadcn
- `public/img/`: fotos; logos, telas do INUGG e equipamentos são PNG sem fundo e ficam direto na cor da página
- `scripts/pre-renderizar.mjs`: escreve a página no HTML do build, para ela ser lida sem JavaScript

Quem ativa "reduzir movimento" no aparelho vê o site sem as animações automáticas.
O push na branch de produção publica na Vercel.
