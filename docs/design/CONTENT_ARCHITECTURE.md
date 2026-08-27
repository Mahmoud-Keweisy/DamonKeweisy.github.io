# Content architecture

## Authoritative modules

All public copy and structured facts must be derived from the typed modules in
`content/`:

| Module                          | Owns                                                                                                                         |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `content/profile.ts`            | Identity, role, professional focus, location, contact, profile summary and teaching priorities                               |
| `content/experience.ts`         | Teaching experience, exact supplied dates, responsibilities and secondary experience                                         |
| `content/teaching.ts`           | Teaching approach, values, process, activity types and illustrative sample frameworks                                        |
| `content/qualifications.ts`     | Education, supported qualifications, course names, development, skills, tools, languages, interests and references statement |
| `content/certificates.ts`       | Certificate evidence records and their publication metadata                                                                  |
| `content/media.ts`              | Explicit availability and local paths for approved introduction media                                                        |
| `content/media-provenance.json` | Approved video, poster and caption hashes plus technical source evidence                                                     |

Components should render these exports rather than repeat facts locally. Do not
create a second profile object, duplicate arrays in JSX or repair a content fact
only in presentation code.

## Information hierarchy

1. Identity and contactability.
2. Teaching profile and approach.
3. Teaching experience.
4. Illustrative lesson frameworks.
5. Qualifications and certificate evidence.
6. Supporting education, skills, tools, languages, interests and professional
   development.
7. Secondary experience and references statement.

Web Tatweer may show transferable communication and coordination experience, but
must remain visibly secondary to the teaching record.

## Evidence classes

- **Profile fact:** explicitly supplied in the approved brief.
- **Experience fact:** organisation, role, location, date or responsibility
  explicitly supplied in the approved brief.
- **Qualification summary:** a supported professional or education record.
- **Certificate evidence:** a separately verified document record; preserve its
  exact title, issuer, date and provenance.
- **Sample framework:** an illustrative composition of documented methods. It is
  not proof that a specific lesson occurred.

The three sample lessons must show the visible label “Sample framework” and the
shared non-historical notice exported by `content/teaching.ts`.

The authored-interface naming rule applies to site copy, metadata and controls.
The four byte-identical issuer PDFs are immutable evidence and therefore retain
the legal holder name printed by their issuers. Do not redact, rewrite or
re-export those originals. Keep the surrounding public interface under Damon’s
professional name and disclose this source-document exception during handoff.

## Editorial rules

- Use UK English in interface copy and documentation.
- Use the public name **Damon Keweisy** and role **English Teacher**.
- Preserve dates at their supplied precision. Do not invent month ranges for a
  year-only record or dates for Web Tatweer.
- Keep `British English | RP Pronunciation | Communication` as a professional
  focus, not an unsupported nationality claim.
- Keep exact contact values in `content/profile.ts`. Link text for the supplied
  professional network is “LinkedIn”.
- The reference line is exactly: “Professional references are available upon
  request.”
- Never infer quantitative outcomes or claims from responsibilities.
- Do not add placeholder clients, testimonials, learner names, school logos or
  certificate details.

## Legacy exclusion

Legacy developer, business, marketplace, project and social-profile content is
not an alternate source. Do not copy it into the rebuilt interface. Old exported
pages and components may be inspected only to locate assets or understand what
must be removed.

## Change protocol

When a fact changes, update the owning content module first, then its consumers
and tests. Qualification or certificate changes require source evidence. If a
brief conflicts with a certificate, retain both sources for review and do not
silently reconcile them in UI copy.
