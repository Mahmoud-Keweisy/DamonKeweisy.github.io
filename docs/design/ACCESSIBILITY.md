# Accessibility

## Standard

Target WCAG 2.2 Level AA. This is a delivery target, not a claim of conformance.
Use semantic HTML and test with more than one input method before describing the
site as accessible.

Set the document language to `en-GB` because public copy uses UK English.

## Structure and reading

- Provide one descriptive page-level heading and a logical heading hierarchy.
- Use landmarks for header, navigation, main content and footer.
- Keep DOM order meaningful without CSS and align it with visual reading order.
- Use lists for true lists and ordered lists for teaching sequences.
- Expand abbreviations such as RP or TESOL where first-use context requires it.
- Keep paragraphs readable and do not rely on colour, position or shape alone to
  communicate meaning.

## Keyboard and focus

- Every interactive element must work with a keyboard.
- Provide a visible, high-contrast focus indicator that is not clipped.
- Include a skip link and test its focus destination.
- Avoid positive `tabindex`, unexpected focus movement and focus traps.
- When a menu, dialog or disclosure closes, return focus logically.

## Colour, text and reflow

- Meet WCAG AA contrast for text, controls, states and focus indicators.
- Test at 200% browser zoom and 400% text/reflow conditions.
- Support a viewport width of 320 CSS pixels without loss of content or
  functionality.
- Do not disable text zoom, selection or user colour preferences.
- Maintain useful spacing when a user overrides line, word and paragraph
  spacing.

## Media

- Do not autoplay the teacher-introduction video.
- Provide synchronised, accurate captions and an accessible transcript or
  equivalent text presentation before publication.
- Keep native playback controls keyboard-accessible and visible at all supported
  widths.
- Write alt text for meaningful images based on their purpose, not their file
  name. Use empty alt text for purely decorative images.
- Confirm consent and privacy before publishing identifiable learner media; alt
  text must not reveal private details.

## Controls and links

- Aim for at least 44 by 44 CSS pixels for primary touch targets, with sufficient
  spacing between smaller inline links.
- Give email, telephone and LinkedIn links distinct, descriptive text.
- Do not communicate external-link behaviour by icon alone.
- Error, success and status messages must be programmatically associated with
  the action or field they describe.

## Motion

- Honour `prefers-reduced-motion` and remove non-essential movement.
- Avoid flashes, rapid parallax and large motion tied directly to scrolling.
- Ensure content remains available if animation fails or is disabled.

## Verification

For substantial interface work, verify:

1. keyboard-only reading and operation;
2. visible focus and skip-link behaviour;
3. automated accessibility checks with no unexplained serious violations;
4. narrow-width reflow and zoom;
5. contrast of all semantic states;
6. captions, transcript, poster and controls for video;
7. reduced-motion behaviour;
8. a screen-reader smoke test of landmarks, headings, links and media labels.

Record failures and manual limitations; automated checks alone are not
conformance evidence.
