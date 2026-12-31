# Mahmoud Keweisy, English teacher

A one-page professional profile for schools, published as static files on GitHub Pages. Next.js builds the page once; visitors receive HTML, CSS and a 4 KB script. The certificate viewer loads PDF.js only when someone opens a document.

The site is live at https://mahmoud-keweisy.github.io/DamonKeweisy.github.io/. Every ordinary build asks search engines to stay away. Releasing a change needs Mahmoud's approval and follows [the deployment runbook](docs/DEPLOYMENT.md).

## Work on it

Node 24 and npm 11.

```sh
npm ci
npx playwright install chromium firefox webkit
npm run dev        # http://127.0.0.1:3000/DamonKeweisy.github.io
```

## Check it

```sh
npm run check:format && npm run lint && npm run typecheck
npm run check:content && npm run check:certificates && npm run check:media
npm run build && npm run check:pages
npm run test:e2e   # the finished export, in three browser engines
npm run preview    # http://127.0.0.1:4173/DamonKeweisy.github.io/
```

`npm run review -- "/a/folder/outside/the/repository"` packs the whole site into one HTML file that opens from disk, for private review.

## Where things are

| Path                   | Holds                                                                  |
| ---------------------- | ---------------------------------------------------------------------- |
| `content/`             | Every fact and sentence on the site. Start here for a text change.     |
| `components/`          | The sections, rendered at build time                                   |
| `styles/`              | One file per section, in cascade layers; `tokens.css` sets the palette |
| `client/`              | The browser script: menu, print, certificate wall and viewer           |
| `public/certificates/` | The issuers' original PDFs. Never edit them.                           |
| `scripts/`             | Build steps, checks and the generators below                           |

Four generators write committed files, and only need running when their source changes: `npm run materials` (paint, walnut, moulding, daylight, lamplight), `npm run logos` (the employers' logos), `npm run previews` (certificate previews from the PDFs) and `npm run identity` (icons and social image, after a build).

## Design

[Direction](docs/design/DESIGN_DIRECTION.md), [system](docs/design/DESIGN_SYSTEM.md) and [accessibility](docs/design/ACCESSIBILITY.md).

## Licences

Baskervville and Commissioner are under the SIL Open Font License; the notices are in `public/licences/`. PDF.js is under Apache 2.0, and its licence ships beside it. The certificates belong to their issuers and appear as evidence of Mahmoud's training.
