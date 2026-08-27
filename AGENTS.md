# Repository instructions

These instructions apply to the whole repository.

## Rebuild authority

This is one explicitly authorised rebuild of Damon Keweisy’s English-teaching
portfolio. During this rebuild, legacy components, styles, generated output and
old content are migration inputs only: they do **not** take precedence and are
not design precedent.

Once the rebuild establishes new local tokens and components, the new local
system becomes authoritative. Subsequent work must reuse or extend it before
adding a parallel component or external pattern.

## Before user-facing work

1. Read the typed content in `content/`; it is the factual source of truth.
2. Read the relevant files in `docs/design/`, especially
   `DESIGN_RULES.md`, `DESIGN_DIRECTION.md`, `DESIGN_SYSTEM.md`,
   `ANTI_GENERIC_AI.md`, `ANTI_GENERIC.md`, `INTERACTION_RULES.md`,
   `CONTENT_ARCHITECTURE.md`, `ACCESSIBILITY.md` and `REFERENCE_USAGE.md`.
3. Inspect the target route, the current rebuild components and tokens, and the
   real content being rendered.
4. Identify the audience, page purpose, primary task, content density and
   constraints. Select references for that context; do not force one visual
   style globally.
5. For substantial UI work, consult the relevant checked-in reference guidance
   described in `REFERENCE_USAGE.md`. Use MCP search only for a specific unmet
   need.

`DESIGN_RULES.md` and `ANTI_GENERIC_AI.md` are the short operating contracts;
the rebuild-specific documents provide the fuller rationale and acceptance
criteria.

## Content integrity

- Use UK English and set public document language to `en-GB`.
- Present Damon Keweisy as an English Teacher in Warsaw, Poland.
- Do not reuse legacy developer, business, marketplace, project or social-profile
  claims.
- Do not invent dates, outcomes, metrics, testimonials, clients, endorsements,
  learner details or credentials.
- Preserve sample lesson frameworks as visibly labelled illustrative examples,
  never historical lesson claims.
- Keep qualification summaries distinct from separately verified certificate
  evidence. Do not alter certificate facts without checking their source.
- Keep the four issuer PDFs byte-identical. Their printed legal holder names are
  source-document evidence, not authored public-name copy; do not redact or
  re-export them to enforce the interface naming rule.

## Components and references

- During the rebuild, replace legacy UI where needed; do not preserve it merely
  because it exists.
- After a new local equivalent exists, compose or extend it before generating
  another.
- Use shadcn MCP for a verified primitive gap, not automatic art direction.
- Use 21st.dev MCP for contextual exploration, then adapt any idea to local
  content, accessibility, tokens and framework conventions.
- Review third-party provenance, dependencies and licences before adding code.

## Quality bar

- Avoid gradients and glow without a content reason, excessive rounded cards,
  arbitrary bento grids, pills everywhere, centred generic SaaS heroes and
  repetitive three-column feature sections.
- Design semantic loading, error, disabled, focus, hover and reduced-motion
  states when relevant.
- Preserve keyboard operation, visible focus, sufficient contrast, useful touch
  targets and responsive reading order.
- Never autoplay the introduction video; captions and an accessible transcript
  are required before it is the sole carrier of any information.
- Run `npm run check:media` after changing the introduction video, poster,
  captions, transcript or playback contract.
- After every production build, run `npm run check:pages` before treating the
  `out/` directory as deployable to GitHub Pages.
- Check representative mobile and desktop widths and run the relevant format,
  type, lint, content, accessibility and build checks.
- In the handoff, record sources consulted, local patterns reused, ideas borrowed
  or rejected, and verification completed.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
