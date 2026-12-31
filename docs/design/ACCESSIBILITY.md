# Accessibility

The target is WCAG 2.2 AA. Automated checks find only some faults, so record manual checks separately and do not claim conformance from a score.

## Built in

- One main heading, labelled landmarks, a skip link, and tables for tabular facts. The dates that the planner shows are also written out for each school.
- The page reads and works without scripts. Each frame is then a link to its PDF.
- The viewer is a native dialog: focus moves in, stays in, and returns to the frame that opened it. Status changes are announced.
- Which side leads each lesson stage is stated in text as well as shown by light.
- Text on the lit wall keeps its contrast at the brightest point of the light.
- The film never starts by itself. Its words appear as he speaks, the full text is on the page for everyone, and the file has captions. Position, mute and full screen all work from the keyboard.
- Zoom buttons, arrow keys and a Fit button are alternatives to pinching and dragging.

## Tested by `npm run test:e2e`

axe on desktop, phone and the open viewer; keyboard use and focus; 200% text and wide spacing; every width from 320 to 1920 pixels and four landscape sizes; target size; reduced motion; no scripts; the film playing, stopping and failing to load.

## Check by hand after a design change

- Contrast over the brightest daylight, and the page in forced colours.
- VoiceOver on a Mac and an iPhone, TalkBack on Android. **Not yet done.**
- A real phone and tablet. Browser emulation is not a device test. **Not yet done.**
