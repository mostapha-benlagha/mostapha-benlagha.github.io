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

No package installation, framework build, remote font request, or animation library is required. DM Sans and Sora are served locally from fonts/, with their OFL licenses included. Hover and press feedback use CSS; JavaScript handles theme preference, active navigation, and copying the contact email. Publish the repository root with GitHub Pages.

## Local preview

Serve this directory with a static HTTP server, for example:

```sh
python -m http.server 8765 --bind 127.0.0.1
```

Then open http://127.0.0.1:8765/.

## Editing

Keep the project technologies and contribution descriptions grounded in actual work. Keep `resume.tex` and the published PDF in sync when updating the resume. Both themes share the same content, and the theme preference is stored only in the visitor's browser.

## Evidence and product context

- [WFP Survey Designer documentation](https://vamresources.manuals.wfp.org/docs/survey-designer)
- [External choice-file validation contribution](https://github.com/wfp/surveydesigner/pull/171)
- [Error handling and logging contribution](https://github.com/wfp/surveydesigner/pull/146)
- [WFP AIMS](https://aims.vam.wfp.org/)
- [RaceLink product](https://racelink-app.co/)
- [Greadn product](https://greadn.com/)

Product descriptions do not imply personal ownership of every product feature.
