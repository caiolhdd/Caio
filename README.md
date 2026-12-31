# Caio Gomes: portfolio

[![The website on a computer and on a phone: a portrait made of dots and a one-minute summary](.github/midia/site.webp)](https://www.caio.app.br)

This website presents my work to recruiters, in English and Portuguese: **[caio.app.br](https://www.caio.app.br)**.

**React · TypeScript · Vite · Tailwind CSS v4 · shadcn/ui · Vercel**

## How it presents the work

The result comes first, followed by how it was achieved. The summary can be read in one minute, and each number leads to the project behind it.

![Dots rearrange to tell the finance story: four days of work, the two connected systems, and the 3 hours of today](.github/midia/historia.gif)

*The finance story. The monthly close took 3 to 4 days. After I integrated the systems and automated the steps, it takes about 3 hours.*

## Technical decisions

- **The pages can be read without JavaScript.** The build writes each one into its HTML, so search engines and slow connections receive the text right away.
- **A missing translation stops the build.** Both languages share the same TypeScript type.
- **The drawings are made of dots, on a canvas.** The portrait has 5,019 of them. They rearrange as the page scrolls, and nothing is drawn while nothing moves.
- **On the profile pages, the movement is CSS** (`animation-timeline: view()`), without an animation library. Browsers without support and visitors who prefer reduced motion receive the finished page.
- **Silent videos play only while they are on screen.** They have a pause button, and they do not start on their own for visitors who prefer reduced motion or are saving data.
- **The client gallery works with the keyboard.** Pressing Tab takes the page to the website in focus.

## How AI was used

I developed this website with the support of two AI assistants, Claude Code and Codex, and I made the final decisions. I rejected three versions before this one: a green one, one made of colored blocks, and one that opened with a stock test instead of a result.

## Run

```sh
npm install
npm run dev     # development
npm run build   # checks types and writes dist/
```

## Pages

| Address | What it is | Language |
| --- | --- | --- |
| `/` and `/pt` | Summary, projects, clients, experience, and contact, for recruiters | English and Portuguese |
| `/skills` and `/pt/skills` | [My AI skills](https://github.com/caiolhdd/skills): a sample conversation, how I test them, and how to install them | English and Portuguese |
| `/skills/<name>` and `/pt/skills/<name>` | The story of each of the eleven skills: scene, clue, test, and answer | English and Portuguese |
| `/servicos` | Services for companies in Brazil | Portuguese |

## Structure

The code and its comments are in Portuguese.

- `src/content/`: all the text. `perfil.ts`, `historias.ts` and `skills.ts` hold both languages; `site.ts` and `servicos.ts` belong to the services page
- `src/components/perfil/`: the home page sections; `pontos.tsx` draws the dots, `filme.tsx` plays the silent videos, and `moldura.tsx` holds what every page shares
- `src/components/skills/`: the conversation, the comparison, and each skill's sample
- `skill.html` and `pt/skill.html`: the template of the skill stories
- `src/components/`: the services page, one section per file
- `src/portaria/`: plays the scene frames on a canvas as you scroll
- `src/entradas/`: the script each HTML page loads
- `scripts/pre-renderizar.mjs`: writes the pages, the skill stories, and the sitemap into the build
- `cenas/`: how the scene frames are made
- `public/curriculo/`: the CV offered for download

A push to `main` publishes on Vercel.
