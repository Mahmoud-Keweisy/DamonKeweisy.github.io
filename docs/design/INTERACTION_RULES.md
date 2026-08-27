# Interaction rules

## General behaviour

- Prefer native links, buttons, disclosure elements and media controls.
- Use buttons for actions and links for navigation. Do not make a `div` behave
  like either.
- Keep all functionality keyboard-operable with a clear, persistent
  `:focus-visible` treatment.
- Give controls descriptive accessible names. An icon alone is not a label.
- Do not hijack scrolling, trap the pointer or require hover to reveal essential
  information.
- Preserve the user’s place and entered data when an error can be recovered.

## Navigation

- Provide a skip link to the main content.
- Keep the document and visual navigation order aligned.
- Mark the current destination semantically when page navigation warrants it.
- A mobile menu must manage expanded state, focus and dismissal without hiding
  navigation from screen readers.
- Anchor navigation should account for any sticky header and move focus when
  needed for understandable keyboard use.

## Teacher-introduction video

- Never autoplay audio or video.
- Use native controls and a deliberate poster frame.
- Set conservative preload behaviour, normally `metadata`.
- Provide accurate captions for spoken content and a text transcript or
  equivalent adjacent route before publication.
- Ensure the video can be paused, its controls remain usable at narrow widths,
  and no decorative overlay blocks them.
- Do not loop the introduction video automatically.
- If an accessible text alternative is not ready, do not present the video as
  the only way to learn essential profile information.

## Contact

- Use real `mailto:` and `tel:` links for the supplied email and telephone
  number, with the human-readable values visible.
- Label the LinkedIn link “LinkedIn”. If it opens a new tab, communicate that
  behaviour to assistive technology and use safe link attributes.
- Do not add a non-functional contact form. A real form requires validation,
  submission feedback, failure recovery, spam handling and a clear privacy
  explanation.

## Motion

- Motion must explain state, orientation or hierarchy.
- Keep entrance effects subtle and do not delay access to content.
- Respect `prefers-reduced-motion`; remove non-essential transforms, parallax and
  smooth scrolling when reduction is requested.
- Do not make meaning depend on animation order.

## Feedback and states

- Show immediate feedback for a user action.
- Keep loading labels stable and prevent duplicate submission where applicable.
- Error messages must identify the problem and the recovery step.
- Disabled controls must remain legible and should explain the prerequisite when
  the reason is not obvious.
