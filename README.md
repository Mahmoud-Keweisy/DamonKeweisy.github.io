# Damon Keweisy — teacher portfolio

A static, editorial portfolio for Damon Keweisy, an English Teacher in Warsaw.
The site is built around British English, RP pronunciation, practical
communication and verifiable teaching qualifications.

## Architecture

- Next.js App Router with static export and Server Components by default
- Typed source content under `content/`
- Small client islands for navigation, PDF.js certificate rendering and the
  introduction-film ending with its accessible transcript
- Tailwind CSS 4 for the build pipeline, with a bespoke semantic-token system in
  `app/globals.css`
- GitHub Pages deployment from generated `out/` output

The local content model and components take precedence over external component
examples. Read `AGENTS.md` and `docs/design/` before changing user-facing work.

## Local development

Use the Node and npm versions declared in `.nvmrc` and `package.json`.

```bash
npm ci
npm run dev
```

The complete local quality sequence is:

```bash
npm run check:format
npm run lint
npm run typecheck
npm run check:content
npm run check:certificates
npm run check:media
npm run build
npm run check:pages
npm run test:e2e
```

`npm run clean` removes only `.next/` and `out/`. Playwright covers Chromium,
Firefox and WebKit; install its local browser binaries with
`npx playwright install chromium firefox webkit` when needed.

## Content and evidence

- `content/profile.ts` — identity, positioning and contact details
- `content/experience.ts` — teaching and secondary professional experience
- `content/teaching.ts` — approach, classroom practice and sample frameworks
- `content/qualifications.ts` — education, skills, languages and development
- `content/certificates.ts` — public credential model
- `content/media.ts` — explicit introduction-film asset availability
- `content/media-provenance.json` — approved media hashes, geometry, codecs and
  caption provenance
- `content/certificate-provenance.json` — source mapping, hashes, geometry and
  annotation evidence for the four original PDFs

The certificate originals live in `public/certificates/`. Do not edit or
re-export them. `npm run check:certificates` verifies their byte hashes and
metadata; `npm run sync:pdf-assets` refreshes the checked-in PDF.js worker and
standard-font assets after an intentional `pdfjs-dist` update.

## Introduction film

The approved 78.6-second film, deliberate poster and en-GB WebVTT track live in
`public/media/`. The supplied film already contains open English captions, so
the maintained text track is not attached as a second overlapping caption
layer; the HTML transcript remains available immediately below the player.
Playback never autostarts, uses metadata-only preload and ends in the contact
composition.

`content/media.ts` publishes all media paths and the transcript together.
`content/media-provenance.json` records source properties and immutable hashes;
`npm run check:media` verifies the files, caption timing, transcript contract
and fast-start delivery. When replacing the film, update the video, deliberate
poster, accurate captions, transcript and provenance record as one reviewed
change.

## Design references

Updateable design guidance is pinned as git submodules under
`vendor/design-references/`. The selection and usage contract is documented in
`docs/design/REFERENCE_USAGE.md`. References inform decisions; they are not
runtime dependencies or permission to bypass the established local system.

Initialise or refresh them with:

```bash
git submodule update --init --recursive
git submodule update --remote --merge
```

Review upstream changes before committing a new submodule revision.

## Deployment

`.github/workflows/ci.yml` runs the clean quality, build, browser and
accessibility suite. `.github/workflows/deploy.yml` deploys `out/` with the
official GitHub Pages actions only after CI succeeds on `main`; manual dispatch
also runs the critical checks before upload. `npm run check:pages` validates the
finished artifact, including root routing, `.nojekyll`, Pages size/link rules,
canonical metadata and extension-bearing icon/social-image assets.
