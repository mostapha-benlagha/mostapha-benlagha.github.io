# Mostapha Benlagha — Portfolio

A light-first static portfolio with a Vuesax-inspired visual direction, readable project contributions, and a visible experience timeline.

## Files

- `index.html`: complete page content, metadata, and structured data.
- `styles.css`: responsive layout, accessible contrast, dark and light themes.
- `theme.js`: optional theme control. The page content works without JavaScript.
- `index2.html`: compatibility redirect from the previous light-theme page.
- `fonts/`: self-hosted variable WOFF2 fonts and licenses.
- `Mostapha_benlagha_resume.pdf`: the two-page resume linked from the page.
- `resume.tex`: editable LaTeX source for the published resume.
- `notes/survey-validation.html`: an engineering note grounded in the linked public contributions.
- `social-preview.png`: the 1200×630 Open Graph and Twitter preview.

No package installation, framework build, remote font request, or animation library is required. DM Sans and Sora are served locally from fonts/, with their OFL licenses included. Hover and press feedback use CSS; JavaScript handles theme preference, active navigation, and copying the contact email. Publish the repository root with GitHub Pages.

## Local preview

Serve this directory with a static HTTP server, for example:

```sh
python -m http.server 8765 --bind 127.0.0.1
```

Then open http://127.0.0.1:8765/.

## Editing

Keep the project technologies and contribution descriptions grounded in actual work. Keep `resume.tex` and the published PDF in sync when updating the resume. The resume uses `fontspec`: compile with XeLaTeX or Tectonic, not pdfLaTeX. Explicit word spacing, disabled common ligatures, and disabled kerning preserve text extraction.

Both themes share the same content, and the theme preference is stored only in the visitor's browser. The English-language site deliberately uses `en_US` for Open Graph locale; the profile address and visible content identify Wuppertal, Germany.

## Content and verification

The portfolio presents five project entries, followed by experience, public evidence, skills grouped by depth, and qualifications. Project diagrams are simplified illustrations, not screenshots. Contributions describe concrete behavior without invented business metrics. Private client source code is not published.

Reckon Digital was part-time with flexible hours during the December 2025–July 2026 overlap with SoBiapi, with both companies' agreement. The Team Lead role ran July 2022–July 2026; total SoBiapi employment ran November 2021–July 2026. These dates and the overlap explanation appear in both the portfolio and the resume.

The contact section states the confirmed Chancenkarte status. Full-time employment requires a change to an appropriate residence permit; it does not claim unrestricted work authorization. See the [official employer guidance](https://www.make-it-in-germany.com/en/looking-for-foreign-professionals/entering/employment-opportunity-card-holders).

For validation, serve the repository and run Lighthouse in mobile and desktop modes. Check local links, JSON-LD, social image dimensions, keyboard focus, both themes, and small-screen overflow. Recompile and visually review both PDF pages after resume edits, and compare extraction with independent readers. Lighthouse scores are lab results, not a guarantee of field performance.

## Evidence and product context

- [WFP Survey Designer documentation](https://vamresources.manuals.wfp.org/docs/survey-designer)
- [External choice-file validation contribution](https://github.com/wfp/surveydesigner/pull/171)
- [Error handling and logging contribution](https://github.com/wfp/surveydesigner/pull/146)
- [WFP AIMS](https://aims.vam.wfp.org/)
- [RaceLink product](https://racelink-app.co/)
- [Greadn product](https://greadn.com/)

Product descriptions do not imply personal ownership of every product feature.
