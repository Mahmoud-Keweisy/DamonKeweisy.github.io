# Design system

`styles/tokens.css` is the source of truth. Styles load in cascade layers, one file per section.

## Colour

| Token         | Value     | Use                                             |
| ------------- | --------- | ----------------------------------------------- |
| `--wall`      | `#1c2c23` | Painted walls: header, hero, gallery, contact   |
| `--quiet`     | `#121713` | Experience and education, where reading matters |
| `--desk`      | `#211913` | Teaching                                        |
| `--paper`     | `#e8dfcc` | Lesson plans and the contact card               |
| `--ivory`     | `#f0e8d8` | Main text on dark grounds                       |
| `--parchment` | `#cbc1ae` | Supporting text on dark grounds                 |
| `--ink`       | `#221c14` | Text on paper                                   |
| `--brass`     | `#bda06a` | Hooks, wires, stage numbers and focus outlines  |

Brass is hardware. It never fills a surface or a button.

## Type

Baskervville for names, headings and lesson plans; the original was cut by a writing master who taught penmanship. Commissioner, with its flared strokes, for everything else. Both are subset, include Polish letters, and total 41 KB. Headings are in sentence case. No capitals for labels and no small text above headings.

## Materials

`scripts/materials.mjs` draws them, lit from the upper left. Daylight uses `color-dodge` so that it brightens the paint instead of covering it. New materials follow the same light. The certificate frames are the exception: their lamps light them from above.

## The certificate wall

The wall is in evening shade, and each frame has its own brass picture lamp. A frame is built from real faces in CSS 3D: four sides, moulding, recessed mount, document, glass and lamp. Each has its own perspective, so the visible side depends on where the frame hangs, how far the page has scrolled and where the pointer is. The reflections slide across the glass with the same movement. The glass never hides the document: contrast is checked, and the viewer shows it without glass.

Headless Chrome draws the moulding wrongly without a graphics card. Take captures with `--use-angle=metal --enable-gpu-rasterization`. Playwright's WebKit screenshots flatten the frames, but its video recordings do not.

## The planner

Teaching experience is a year planner: a row for each year, a column for each month, and a panel for each school over the months he taught there. Where only the year is on record, no months are ruled. The free months after the latest post say that he is open to work. Below 48rem each school carries its own year and a strip of twelve months instead.

Each school's logo sits on an enamelled plate, so its colours stay as the school made them. The name always follows in text. [REFERENCE_USAGE.md](REFERENCE_USAGE.md#logos) records where each came from.

## Layout

A twelve-column page of 84rem with fluid margins. The gallery has four arrangements, chosen for the space and not scaled:

| Width       | Arrangement                                                 |
| ----------- | ----------------------------------------------------------- |
| from 68rem  | A hung wall: certificate, letter beside it, courses stacked |
| 44 to 68rem | A compact wall in two rows                                  |
| 34 to 44rem | Certificate, letter beside its caption, courses as a pair   |
| up to 34rem | One document at a time                                      |

From 90rem the panelled wall continues past both sides of the window. Landscape phones drop the upper panel.

## Motion

| Moment                   | What moves                                                      | Reduced motion              |
| ------------------------ | --------------------------------------------------------------- | --------------------------- |
| Page opens               | A cloud passes and the sun comes through, once                  | Sun already there           |
| Scrolling                | The light drifts; lesson stages light as they arrive            | Everything lit              |
| The wall comes into view | The picture lamps come on, one after another                    | Lamps already on            |
| Scrolling past the wall  | The view of each frame's sides changes                          | Seen from straight ahead    |
| Pointer over the wall    | The view follows it, reflections slide, the nearest frame lifts | Still                       |
| The film plays           | Each word lights as he says it, then the next line fades in     | Words change without fading |
| A certificate is chosen  | The paper travels from its frame to the viewer and back         | It simply opens             |

Movement settles without bounce. Nothing moves the page for the reader, and nothing plays by itself.

## Certificate viewer

Without scripts, each frame is a link to its PDF. With them, the frame opens a dialog that draws the original with PDF.js over the preview, so there is always something to see. If the original cannot be drawn, or the visitor is saving data, the preview stays and a sentence says so.

| Input    | Actions                                                                        |
| -------- | ------------------------------------------------------------------------------ |
| Keyboard | `+` `−` `0` zoom, arrows change document, or scroll when zoomed, Escape closes |
| Mouse    | Double-click or Ctrl and wheel to zoom, drag to move                           |
| Touch    | Pinch to zoom, drag to move                                                    |

## The film

There is no player. The picture dissolves into the wall and his words, set large, lead. `client/film.ts` lights them from the timings in `content/film.ts`. Nothing is downloaded until someone reaches for the button, and the still stays until the film is moving. It pauses when it is scrolled out of view.

The crop hides captions burnt into the file, because the page already shows the words. Full screen shows the whole picture. Room for the longest line and for the controls is kept from the start, so nothing shifts. Without scripts the browser's own controls appear.

## Budgets

Checked by `npm run check:pages`: 20 KB of HTML with its styles, 6 KB of script and 48 KB of fonts, all compressed.
