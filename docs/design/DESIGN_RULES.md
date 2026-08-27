# Design rules

## Authority

These rules describe the established Damon teacher-portfolio system. The typed
facts in `content/`, the current local tokens and the current local components
take precedence over generated components or external examples. The original
pre-rebuild interface is not design precedent.

Use a reference only after identifying the product, audience, page purpose,
primary task, content density and actual gap. Do not force this portfolio’s
visual treatment onto an unrelated future product.

## Current system

- Next.js 16 App Router, React 19, Tailwind CSS 4 and Server Components by
  default.
- Manrope for functional text and Newsreader for the editorial display voice.
- Obsidian and carbon surfaces, warm ivory text, British racing green actions,
  smoked brass detail and quiet hairline borders.
- A 12-column asymmetric desktop composition that deliberately becomes a
  four-column mobile reading path.
- Little rounding. The document radius belongs to physical certificate sheets,
  not a universal card language.
- Border, alignment and whitespace create hierarchy. Shadow is reserved for the
  actual PDF documents where it communicates physical depth.

The exact semantic tokens live at the top of `app/globals.css`. Reuse them
before adding values. If a new role is genuinely needed, name it semantically
and document why.

## Composition

- Build from the evidence hierarchy: identity, teaching practice, experience,
  illustrative lesson frameworks, qualifications, original documents, personal
  introduction and contact.
- Vary the structure with the information. Experience is a record, an approach
  is a process, a lesson is a sequence and a certificate is evidence; they must
  not collapse into one repeated card component.
- Keep the primary reading path left-to-right and top-to-bottom at every width.
- Use the established `site-shell`, section grid, headings, evidence rows and
  action links before creating another parallel pattern.
- Keep core facts visible. Native disclosure is appropriate only for supporting
  lesson detail, never for hiding experience, qualifications or contact routes.

## Type and copy

- Public language is `en-GB`. Use UK spelling, punctuation and date treatment.
- Maintain one logical heading hierarchy and real HTML lists, terms, records and
  landmarks.
- Keep body copy near 60–70 characters per line and use balanced headings and
  pretty-wrapped prose where supported.
- Write precisely and modestly. Never invent outcomes, numbers, testimonials,
  endorsements, dates or learner details.
- Keep each sample lesson labelled `Sample framework` and retain its
  non-historical disclosure.

## Components and references

- Inspect and compose the current local component first. Extend a local API when
  the difference is systematic.
- Use the official shadcn MCP only for a demonstrated accessible primitive gap.
- Use 21st.dev MCP for contextual exploration, not automatic art direction.
- Treat retrieved source as third-party code: check provenance, licence,
  dependencies, accessibility, responsiveness and compatibility before use.
- Do not add a second design system merely because its repository is reputable.

## Interaction and media

- Links navigate; buttons perform actions. No clickable generic containers.
- Every interactive element needs a useful accessible name, a visible
  `:focus-visible` state and a usable touch target.
- Hover is enhancement only. Pointer depth on certificates must never gate
  information or links and must stay disabled for coarse pointers and reduced
  motion.
- Render certificate pages from their original PDFs, preserve extracted link
  annotations and keep an explicit `Open PDF` action.
- Never autoplay the introduction film with sound. Keep contact information in
  the document regardless of playback, failure or completion state.
- Motion must communicate state or material response, use transform/opacity
  where practical and have a reduced-motion equivalent.

## Responsive and completion rules

- Design narrow mobile, wide mobile, tablet, desktop and large desktop as
  deliberate compositions. Do not merely shrink the desktop layout.
- Preserve safe areas, zoom, native scrolling, readable line length, focus
  order, touch targets and zero unintended horizontal overflow.
- Test loading, error, missing-media, keyboard, touch and reduced-motion states.
- Finish with formatting, lint, strict type checks, content checks, certificate
  integrity, a clean static build, Chromium/Firefox/WebKit tests, axe and visual
  review. Do not hand off a first-pass rendering.
