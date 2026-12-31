# Caio Gomes: portfolio

My portfolio, in English and Portuguese, live at [caio.app.br](https://www.caio.app.br).

**React · TypeScript · Vite · Tailwind CSS v4 · shadcn/ui · Motion · Vercel**

- **Readable without JavaScript.** The build writes every page into its HTML, so search engines and slow connections get the content right away.
- **One page component per route, two languages.** The text of each language has the same TypeScript type: a missing translation fails the build.
- **One set of 5,019 dots tells the opening story.** The dots of my portrait rearrange on a canvas to show how a month-end close went from days to about 3 hours. Nothing is drawn while nothing moves.
- **shadcn/ui components, adapted.** Search (Ctrl+K), tabs, accordions, a carousel and a sample conversation with an AI agent.
- **The whole page moves with the scroll, forwards and backwards.** On the profile pages it is plain CSS (`animation-timeline: view()`), one movement per section, and the text stays still in the middle of the screen. Browsers without support and visitors who ask for reduced motion get the finished page.
- **The client gallery works from the keyboard.** The sites slide sideways as you scroll; pressing Tab takes the page to the site in focus.

## How AI was used

I wrote this site with Claude Code and Codex, and I decided what stayed. I rejected three versions before this one: a green one, one made of colored blocks, and one that opened with a stock test instead of a result.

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
| `/skills` and `/pt/skills` | [My AI skills](https://github.com/caiolhdd/skills): a sample conversation, how I test them and how to install | English and Portuguese |
| `/skills/<name>` and `/pt/skills/<name>` | The story of each of the eleven skills: scene, clue, test and answer | English and Portuguese |
| `/servicos` | Services for companies in Brazil | Portuguese |

## Structure

The code and its comments are in Portuguese.

- `src/content/`: all the text. `perfil.ts`, `historias.ts` and `skills.ts` hold both languages; `site.ts` and `servicos.ts` belong to the services page
- `src/components/perfil/`: the home page sections; `pontos.tsx` draws the dots and `moldura.tsx` holds what every page shares
- `src/components/skills/`: the conversation, the comparison and each skill's sample
- `skill.html` and `pt/skill.html`: the template of the skill stories
- `src/components/`: the services page, one section per file
- `src/portaria/`: plays the scene frames on a canvas as you scroll
- `src/entradas/`: the script each HTML page loads
- `scripts/pre-renderizar.mjs`: writes the pages, the skill stories and the sitemap into the build
- `cenas/`: how the scene frames are made
- `public/curriculo/`: the CV offered for download

A push to `main` publishes on Vercel.
