# Repository instructions

## Releases

The site is live. It was first released on 31 December 2026 with Mahmoud's approval. Each later release needs the same two steps: Mahmoud approves the change, and the user separately authorises it. Until then do not push, merge, publish or change repository settings. Pages serves the `gh-pages` branch, so never point it at `main`, which holds the source. Ordinary builds stay closed to search engines; only `SITE_RELEASE=approved` opens them. See docs/DEPLOYMENT.md.

## Facts and privacy

- The name is Mahmoud Keweisy. Every fact lives in content/. Add nothing that he has not confirmed: no outcomes, pupil numbers, testimonials, employers or completed degree.
- British English, with en-GB as the document language.
- `drive-download-*/` is private source material. Never track, copy or quote it. The CV, private messages and unlisted certificates stay out of the repository, and so does every telephone number except the one in content/profile.ts.
- Files in public/certificates/ are the issuers' originals. Never edit, compress or re-export them.

## Before changing the interface

1. Read docs/design/DESIGN_DIRECTION.md and docs/design/DESIGN_SYSTEM.md. Light comes from the upper left, except on the certificate wall, which has its own lamps. Headings stay plain.
2. Extend the local components and tokens. For a specific gap, docs/design/REFERENCE_USAGE.md lists the reviewed sources. Check provenance and licences.
3. Components render at build time only. scripts/finalise.mjs removes the framework runtime, so browser behaviour belongs in client/.

## Verification

Run the checks in README.md, then look at real captures on a phone, a tablet and a desktop. Check the keyboard, reduced motion and enlarged text. Keep evidence outside the repository.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
