# Caio Gomes: portfolio

My portfolio, in English and Portuguese, live at [caio.app.br](https://www.caio.app.br).

**React · TypeScript · Vite · Tailwind CSS v4 · shadcn/ui · Motion · Vercel**

- **Readable without JavaScript.** The build writes every page into its HTML, so search engines and slow connections get the content right away.
- **One page component per route, two languages.** The text of each language has the same TypeScript type: a missing translation fails the build.
- **Scroll-driven scenes on a canvas** on the services page. Visitors who ask for reduced motion get the page without the automatic animations.

## Run

```sh
npm install
npm run dev     # development
npm run build   # checks types and writes dist/
```

## Pages

| Address | What it is | Language |
| --- | --- | --- |
| `/` and `/pt` | Projects, experience and contact, for recruiters | English and Portuguese |
| `/skills` and `/pt/skills` | [My AI skills](https://github.com/caiolhdd/skills): what they do and where I used them | English and Portuguese |
| `/servicos` | Services for companies in Brazil | Portuguese |

## Structure

The code and its comments are in Portuguese.

- `src/content/`: all the text. `perfil.ts` and `skills.ts` hold both languages; `site.ts` and `servicos.ts` belong to the services page
- `src/components/perfil/`: the home page sections
- `src/components/`: the services page, one section per file
- `src/portaria/`: plays the scene frames on a canvas as you scroll
- `src/entradas/`: the script each HTML page loads
- `scripts/pre-renderizar.mjs`: writes the pages into the build's HTML
- `cenas/`: how the scene frames are made
- `public/curriculo/`: the CV offered for download

A push to `main` publishes on Vercel.
