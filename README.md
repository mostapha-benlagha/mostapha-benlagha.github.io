# Mostapha Benlagha — Strata

Static HTML for a senior full-stack engineer and creator in Wuppertal, Germany. GitHub Pages serves the repository root on `main`. This version is a separate design branch.

## Preview

Run `python -m http.server 8776 --bind 127.0.0.1` from the repository root and open [the homepage](http://127.0.0.1:8776/). No build or external runtime dependencies are required.

## Site

- The homepage uses a Canvas 2D terrain renderer with three synthetic landscapes. Drag to rotate and tilt, use the arrow keys with the canvas focused, or press Home to reset the angle. The info button explains the drawing. The renderer is idle between interactions. A static view is available with JavaScript disabled.
- Geist and Geist Mono are self-hosted under the licenses in `fonts/`. The clock uses Europe/Berlin time. No analytics, embeds or third-party scripts are loaded.
- The Work page links to seven case studies in `work/`. The homepage shows three selected projects. The terrain is an independent visual experiment and uses no operational data.
- About lists all four employers, skills, education and languages. Creator lists Mostapha’s own accounts and dated audience figures. Contact includes a copy button with a visible email fallback.
- The engineering note in `notes/` links to the public [WFP Survey Designer changes](https://github.com/wfp/surveydesigner/pull/171). Legacy section URLs redirect in `theme.js`.

## Resume

The two-page A4 resume is built from `resume.tex` with pdfLaTeX. The first page covers work history. The second includes technical skills, five projects, education and languages.

```sh
pdflatex -interaction=nonstopmode -halt-on-error -jobname=Mostapha_benlagha_resume resume.tex
```

Check both pages, metadata, PDF links and text extraction after rebuilding. Leave the auxiliary files out of Git. Update the version query on all PDF links and keep the case studies, dates, page metadata, JSON-LD and sitemap consistent.

## Editorial notes

The Reckon Digital contract was part-time with flexible hours during the overlap with SoBiapi from December 2025 through July 2026. Both companies agreed. The team lead role ran from July 2022 through July 2026. Total SoBiapi employment began in November 2021.

The resume and contact page state two weeks’ notice. WFP work is through Reckon Digital. Use only confirmed figures for team size, downloads, students and pipelines. Keep confidential client code private.

Mostapha supplied December 2026 audience estimates of 50K Instagram and 10K TikTok followers and 3.2M and 1.6M views on the two featured reels. Keep audience figures dated. All pages link to the same official social profiles.
