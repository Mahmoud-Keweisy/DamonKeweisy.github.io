# Design system

## System intent

The system should support a readable, evidence-led teacher portfolio. It is a
role-based contract, not a fixed aesthetic preset. Exact colour, type and image
choices may evolve, but they must serve the portfolio’s audience, content and
accessibility requirements.

## Source of truth

During this authorised rebuild, new tokens and components may replace the
legacy interface. As soon as the new local system exists, it takes precedence
over external references, shadcn examples and MCP-generated components. External
sources may fill a verified gap; they must be adapted to local APIs and tokens.

## Tokens

Define semantic tokens before styling sections:

- surfaces: canvas, quiet surface, raised surface and inverse surface;
- text: primary, secondary, muted and inverse;
- borders: subtle, default and strong;
- actions: primary, hover, active, focus and disabled;
- status only when real content needs it;
- typography: display, section heading, body, supporting text and metadata;
- spacing: a consistent small-to-large scale based on a 4px or 8px rhythm;
- shape: a restrained radius family, not one oversized radius everywhere;
- depth: border and spacing first, shadow only when elevation communicates
  something real;
- motion: fast feedback and measured reveal durations with reduced-motion
  equivalents.

Do not encode a gradient, glow, glass effect or arbitrary accent as a required
brand token.

## Typography

- Choose a legible body face with strong punctuation, numerals and Polish/English
  character coverage.
- A display face is optional. If used, it should add mature editorial character
  without making professional information harder to scan.
- Keep body text at a comfortable reading size and line height. Long prose should
  usually stay near 60–70 characters per line.
- Use weight, size and spacing to express hierarchy before colour or decoration.
- Preserve text selection and do not render meaningful copy as an image.

## Layout and rhythm

- Build around a readable content column plus selective wider moments for media,
  experience or teaching-process views.
- Let sections differ according to their information. A timeline, ordered
  process, qualification record and contact block should not all become the same
  card.
- Use alignment and whitespace to group related information. Borders may mark
  changes in evidence or time.
- Keep touch targets and reading order intact as the layout collapses.
- Avoid horizontal scrolling at 320 CSS pixels except for content that genuinely
  requires two-dimensional navigation.

## Core patterns

- **Identity header:** name, role, focus and location; no generic SaaS hero
  template.
- **Introduction media:** poster, native controls, caption/transcript route and
  adjacent context.
- **Experience record:** organisation, role, exact supplied date, location and
  responsibilities; teaching roles have priority over secondary experience.
- **Teaching process:** an ordered sequence that remains meaningful without
  animation.
- **Sample framework:** visibly marked “Sample framework” and accompanied by the
  non-historical notice.
- **Qualification evidence:** qualification summary and individual certificate
  evidence are distinct concepts; do not merge them into an inflated count.
- **Contact route:** real email, telephone and LinkedIn links with visible labels.

## Component states

Every interactive component must define relevant default, hover, focus-visible,
active, disabled, loading, error and success states. Do not add a state that has
no underlying behaviour. Links must remain recognisable without relying on hover.

## Responsive acceptance

Review at representative narrow mobile, wide mobile, tablet and desktop widths.
Check content length, line breaks, video controls, chronological labels, focus
order and touch targets—not merely whether the page avoids overflow.
