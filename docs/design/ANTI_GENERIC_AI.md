# Anti-generic AI design review

## Principle

Recognizable patterns are not automatically bad. Unexamined repetition is. A
pattern belongs only when it expresses the product, content hierarchy, or user
task better than a simpler alternative.

Before keeping a fashionable treatment, answer: “What specific job does this do
on this page?” If the answer is only “modern,” “premium,” “clean,” or “visual
interest,” revise it.

## High-signal failure modes

| Default pattern                           | Reject when                                                                                                        | Prefer instead                                                                                                              |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| Gradients, glow, glass, and ambient blobs | They decorate empty space, reduce contrast, or substitute for hierarchy                                            | Strong typography, restrained color roles, real imagery, texture tied to the subject, or intentional whitespace             |
| Rounded cards everywhere                  | Every paragraph, metric, or section receives the same floating container                                           | Use page structure, dividers, alignment, lists, tables, or typography; reserve a surface for a real grouping or interaction |
| Arbitrary bento grid                      | Unequal tiles exist for novelty rather than information priority                                                   | Choose a layout from content relationships and reading order; let important items earn space                                |
| Pills everywhere                          | Ordinary navigation, metadata, labels, and controls all become capsules                                            | Use plain text, links, compact labels, tabs, or conventional buttons appropriate to the role                                |
| Centered generic SaaS hero                | The page opens with an eyebrow, huge vague claim, two CTAs, and a decorative product mockup regardless of audience | Lead with the strongest real proof, work sample, task, story, search, or product interaction; choose alignment from content |
| Repeated three-column features            | Features are forced into equal teaser cards and repeated down the page                                             | Group by workflow, narrative sequence, comparison, demonstration, or actual hierarchy                                       |

## Additional tells

- Generic copy such as “Transform your workflow,” “Unlock the power of,” or
  “Everything you need,” unsupported by specific proof.
- Fake logos, users, testimonials, metrics, activity, or charts.
- Oversized headlines that consume the viewport but communicate little.
- Icon-in-circle headings repeated for every section.
- The same radius, shadow, padding, and centered alignment at every level.
- A dark navy or white background with a purple-blue gradient as the automatic
  notion of “tech.”
- Glassmorphism added to a product that has no visual or spatial reason for it.
- Motion on every entrance, hover, and scroll event with no hierarchy.
- Desktop layouts that become one long stack on mobile without reprioritization.
- A screen made visually “clean” by hiding labels, state, or essential actions.

## Review questions

1. Could the same layout and copy plausibly belong to five unrelated products?
2. Does the interface reveal something specific about this audience or content?
3. Are the strongest visual choices connected to the primary task?
4. Did a local component already solve this problem with more continuity?
5. Is each card, pill, radius, shadow, gradient, and animation doing a named job?
6. Are real content and difficult states shaping the design?
7. Do mobile and desktop express the same priorities appropriately?
8. If all decoration were removed, would hierarchy and usability remain clear?

If the first answer is yes or several later answers are no, revise before
handoff.

## Exceptions

Use a listed pattern when it is supported by the product, brand, information
model, or explicit user direction. Document the reason in the reference note.
An exception for one component or page does not establish a repository-wide
style.
