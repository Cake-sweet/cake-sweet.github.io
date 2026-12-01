# lorenzodigiand.github.io

Portfolio personale realizzato con [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com) e TypeScript, pubblicato su GitHub Pages.

🔗 **https://lorenzodigiand.github.io**

## Sviluppo locale

```bash
npm install
npm run dev      # anteprima su http://localhost:4321
npm run build    # genera il sito statico in dist/
npm run preview  # anteprima della build
```

## Personalizzazione

Non serve toccare i componenti per aggiornare il sito:

| Cosa vuoi cambiare | File |
| --- | --- |
| Nome, ruolo, presentazione, foto, CV, contatti | `src/data/profile.ts` |
| Percorso di studi | `src/data/education.ts` |
| Competenze | `src/data/skills.ts` |
| Progetti | `src/data/projects.ts` |
| Passioni | `src/data/interests.ts` |
| Titolo, SEO, tema predefinito, ordine/visibilità sezioni | `src/config.ts` |
| Colori (tema scuro e chiaro) e font | `src/styles/theme.css` |

- **Icone**: qualsiasi nome da [lucide.dev/icons](https://lucide.dev/icons) in kebab-case, più `github` e `linkedin`.
- **Foto**: mettila in `src/assets/` e scrivi il nome del file nel campo `avatar` di `profile.ts`. Viene convertita in WebP e ridimensionata automaticamente.
- **CV**: metti il PDF in `public/` (es. `public/cv.pdf`) e scrivi `'/cv.pdf'` nel campo `cv` di `profile.ts`.
- **Anteprima social** (`/og.png`): generata a ogni build da `profile.ts` e dai colori di `theme.css`, non va modificata a mano.

## Struttura

```
src/
├── config.ts            # impostazioni generali
├── data/                # contenuti
├── styles/theme.css     # colori e font
├── styles/global.css    # stili base
├── layouts/Layout.astro # <head>, header, footer
├── components/          # Hero, Header, Footer, Icon, Section
│   └── sections/        # una sezione per file
└── pages/index.astro    # compone la pagina
```

## Deploy

Ogni push su `main` avvia il workflow `.github/workflows/deploy.yml`, che compila e pubblica il sito.
Da fare una sola volta: nel repo vai su **Settings → Pages → Source** e seleziona **GitHub Actions**.
