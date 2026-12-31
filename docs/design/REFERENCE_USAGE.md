# Reference usage

## Rebuild-specific source order

For this authorised portfolio rebuild, use sources in this order:

1. The approved facts in `content/` and the rebuild direction in `docs/design/`.
2. The audience, purpose and information hierarchy of the page being built.
3. New local tokens and components already established during the rebuild.
4. Relevant checked-in upstream guidance listed below.
5. A focused shadcn or 21st.dev MCP search for a verified gap.
6. Rendered review at representative widths and with keyboard/reduced-motion
   settings.

The rebuild is complete. Its local system now takes precedence over all external
sources and generated components.

References provide questions, patterns and implementation evidence—not a global
visual style. Choose them according to the product, audience, page and task.

## Pinned local references

The repositories in `vendor/design-references/` are git submodules. Their commits
are pinned for reproducibility and can be deliberately updated after review.

### 21st.dev Codex UI workflows

Repository: [21st-dev/codex-plugin](https://github.com/21st-dev/codex-plugin)

Read only the guidance relevant to the task:

- `vendor/design-references/21st-codex-plugin/skills/21st-ui-build/SKILL.md`
  before substantial implementation;
- `vendor/design-references/21st-codex-plugin/skills/21st-ui-explore/SKILL.md`
  when art direction is genuinely undecided;
- `vendor/design-references/21st-codex-plugin/skills/21st-ui-review/SKILL.md`
  during final critique.

The vendored plugin is a reference, not a second installed server. Do not run
its CLI commands unless that CLI is deliberately added as a project dependency.
Use the globally configured 21st.dev MCP when available.

### Vercel Web Interface Guidelines

Repository:
[vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines)

Consult
`vendor/design-references/web-interface-guidelines/README.md` for relevant
interaction, layout, content, form, performance and design guidance. Use
`command.md` as a compact source audit.

Vercel-specific copy preferences are not Mahmoud’s brand. Apply only the general
interface and Next.js guidance that fits this portfolio. When a recommendation
conflicts with WCAG, the approved brief or the local system, use the stronger
applicable requirement.

## MCP sources

### Official shadcn MCP

Use shadcn for accessible primitive source and implementation examples, not art
direction. The normal sequence is:

1. Inspect current rebuild components and confirm a real gap.
2. Call `get_project_registries`.
3. Search with `search_items_in_registries` and
   `registries: ["@shadcn"]`.
4. Inspect source or examples and compare them with local requirements.
5. Request an add command only if the gap remains.
6. Adapt the result to local APIs, tokens, content and accessibility rules, then
   run its audit checklist and project checks.

The explicit registry matters because the official server may not search the
built-in registry when no registry is supplied. The upstream shadcn monorepo is
intentionally not vendored: the MCP exposes the useful registry surface without
adding a large, fast-changing submodule.

### 21st.dev MCP

Use 21st.dev for contextual discovery when the page needs a considered pattern
or design direction. Search terms should include the product, audience, content
and interaction—for example, a restrained teacher portfolio experience record,
not merely “beautiful cards”. Prefer metadata search before retrieving code.

The server requires `API_KEY_21ST` in the environment that launches Codex. Never
store the key in this repository. Community results are third-party code: inspect
licence provenance, dependencies, responsiveness, accessibility and fit before
adapting anything.

## Contextual routing

| Need                                      | Primary source                                | Supporting source                                    |
| ----------------------------------------- | --------------------------------------------- | ---------------------------------------------------- |
| Portfolio narrative or hierarchy          | `DESIGN_DIRECTION.md` and real typed content  | 21st UI explore guidance when direction remains open |
| New rebuild component                     | New local tokens/components                   | 21st UI build guidance                               |
| Accessible React primitive                | Existing new local component                  | shadcn MCP with explicit `@shadcn` registry          |
| Interaction, focus, form or responsive QA | `DESIGN_SYSTEM.md` and `ACCESSIBILITY.md`     | Vercel interface guidance                            |
| Final design critique                     | Rendered interface and anti-generic checklist | Both local upstream review sources                   |

Do not use a branded enterprise design system merely because it is reputable.
Carbon, Polaris, Fluent, Material and Primer are context-specific references,
not defaults for a personal teaching portfolio.

## Repository decisions

Reviewed on 27 August 2026:

| Repository                                                                                      | Decision and rationale                                                                                                                     |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| [21st-dev/codex-plugin](https://github.com/21st-dev/codex-plugin)                               | Pinned as a small, official, Apache-2.0 workflow reference for context-first build, exploration and review.                                |
| [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) | Pinned as a small, active, MIT-licensed implementation and interaction checklist.                                                          |
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui)                                                 | Use through the official MCP. Its large, rapidly changing monorepo would duplicate the registry surface and make an impractical submodule. |
| [anthropics/skills](https://github.com/anthropics/skills)                                       | Not vendored. Its frontend guidance is reputable but the full multi-skill checkout is larger and more prescriptive than this focused pair. |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Not vendored. Its broad preset catalogue risks formulaic style matching and overlaps the selected context-first workflow.                  |

This pair deliberately combines an art-direction workflow with a concrete
quality checklist. It does not install a universal theme.

## Logos

Each logo is the property of the organisation it names. It is used only to identify where Mahmoud worked and suggests no endorsement. All were taken from the organisations' own sites on 31 December 2026. `npm run logos` trims the empty edges and saves them as WebP, and changes nothing else.

| File                          | Source                                                         |
| ----------------------------- | -------------------------------------------------------------- |
| `public/logos/active-school`  | activeschool.edu.pl, `/wp-content/uploads/2017/01/logo.png`    |
| `public/logos/mini-misie`     | minimisie.pl, `/wp-content/uploads/2020/09/minimisie_logo.png` |
| `public/logos/little-academy` | littleacademy.pl, `/wp-content/uploads/2024/06/logo-1.webp`    |
| `public/logos/web-tatweer`    | webtatweer.com, `/cdn/webtatweerlogo.png`                      |

Little Academy also publishes a version with the British Council's logo. It is not used here, because it would suggest a link that Mahmoud has not claimed.

## Initialise and update

After a fresh clone:

```bash
git submodule update --init --recursive
```

Review upstream changes without moving the pins:

```bash
git -C vendor/design-references/21st-codex-plugin fetch origin main
git -C vendor/design-references/web-interface-guidelines fetch origin main
```

Deliberately update both tracked branches:

```bash
git submodule update --remote -- vendor/design-references/21st-codex-plugin
git submodule update --remote -- vendor/design-references/web-interface-guidelines
git diff --submodule=log
```

Review upstream changes and licences before committing the new gitlink pointers.

## Handoff reference note

For substantial UI work, record:

- context: audience, page, task and content density;
- reused: new local components, tokens and patterns;
- consulted: exact local guidance, MCP searches and user-provided references;
- borrowed: structural or interaction ideas and why they fit;
- rejected: generic or mismatched ideas and why;
- verified: states, viewports, accessibility checks and commands run.
