# Site do Caio Gomes

React, Vite, Tailwind v4, shadcn/ui, Motion.

```sh
npm install
npm run dev     # desenvolvimento
npm run build   # confere os tipos e gera dist/
```

- `index.html` e `servicos.html`: as duas páginas, o perfil em `/` (para quem recruta) e os serviços em `/servicos` (para empresas)
- `src/components/perfil/`: as seções do perfil; o texto fica em `src/content/perfil.ts`
- `public/curriculo/`: o PDF que o site oferece para baixar
- `src/content/`: todo o texto, os serviços e os contatos
- `src/components/`: uma seção por arquivo; `portaria` tem as cenas dos sistemas (topo) e da instalação
- `src/portaria/filme.ts`: passa os quadros das cenas num canvas, conforme a rolagem; `use-portaria` liga isso à página
- `cenas/`: como os quadros são feitos (leia `cenas/README.md`)
- `src/components/ui/`: componentes do shadcn
- `public/img/`: fotos, logos e os quadros das cenas
- `scripts/pre-renderizar.mjs`: escreve a página no HTML do build, para ela ser lida sem JavaScript

Quem ativa "reduzir movimento" no aparelho vê o site sem as animações automáticas.
O push na branch de produção publica na Vercel.
