# L'Atelier : français de France (CECRL A1 à B2)

Static React + TypeScript app. No server, no API keys.

## Run locally (Node 20 or 22)

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check, then build into dist/
npm run preview      # serve the built site
```

Commit the generated `package-lock.json`.

## Deploy to GitHub Pages

1. Create an empty GitHub repository.
2. Push the project:

```bash
git init -b main
git add .
git commit -m "Initial version"
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

3. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. `.github/workflows/deploy.yml` builds and publishes on every push to `main`. If the first run
   failed because Pages was not yet enabled, re-run it from the **Actions** tab.

The site appears at `https://<user>.github.io/<repo>/`.
`base: './'` and hash routing mean no per-repository configuration is needed.

## Browser behaviour

| Feature | Depends on | Fallback |
|---|---|---|
| Dialogue audio | `speechSynthesis` and an installed French voice | Silent timed transcript |
| Speaking score | `SpeechRecognition` (mainly Chrome, Edge, Safari) | Timed self-assessment |
| Fonts | Google Fonts (network) | System fonts |

- Voice quality and the number of distinct speakers depend on the device.
- Audio is synthetic. Contractions and liaisons are explained in the spotlight, but a synthetic
  voice does not reliably produce them.
- Speech recognition may send audio to the browser vendor's online service. The score compares
  recognised words and is not a pronunciation assessment.
- Timestamps are estimated from line length; with a voice, each line waits for the voice to finish.
- Progress stays in this browser's `localStorage`. There is no sync, and no offline service worker.
- The placement test is a short estimate, not an official CEFR certification.

## Add a unit

Create `src/data/unitXX.ts` following `src/types/lesson.ts`, then add it to `UNITS` in
`src/data/lessons.ts`. It appears in the path and in Explorer automatically.
