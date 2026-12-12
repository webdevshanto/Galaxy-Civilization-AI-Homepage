# Galaxy Civilization AI

The Galaxy Civilization AI homepage, migrated to Next.js, React, TypeScript,
and Tailwind CSS. The interface uses shadcn/ui components, GSAP and Motion
animations, and Redux Toolkit for the model-release countdown.

## Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

- `/` — Home
- `/about` — About Galaxy
- `/company` — Company setup
- `/founder` — Founder and CEO
- `/models` — AI model details
- `/download` — Model release countdown

## Validation

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

## Project structure

```text
app/                 Next.js routes and global styles
components/          Shared page UI and shadcn/ui components
store/               Redux Toolkit state
public/
  documents/          Public documents, including the privacy policy PDF
  media/              Background video and other media
  standalone/         Single-file HTML version of the website
```

The standalone version is available at
`http://localhost:3000/standalone/Galaxy_Civilization_AI.html` after starting
the development server. It shares the video and privacy PDF from `public/`.
# Galaxy-Civilization-AI-Homepage
