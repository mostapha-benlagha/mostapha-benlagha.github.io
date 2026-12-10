# Mostapha Benlagha — Editorial portfolio

A static portfolio recreating the composition and page structure of [Lauren Waller’s portfolio](https://lauren-waller.com/) with Mostapha’s own content. This design is published from `main`. The previous portfolio is preserved on `codex/portfolio-before-editorial-2026-12-09`.

The home page uses an ivory background, large serif navigation, a fixed social rail, and a compact engineering-note feature. Work and Contact use charcoal backgrounds. About, project case studies, and the engineering note use an editorial ivory layout. Resume replaces the reference’s Shop navigation item.

## Typography and assets

The display typeface is **Italiana**, the approved open-license alternative to the reference’s commercial GrandSlang font. Body text uses **Montserrat**, matching the reference’s font family. Both are self-hosted WOFF2 files with their SIL Open Font License texts in `fonts/`.

The portrait belongs to Mostapha. The feature illustration, workflow diagrams, favicon, and social preview are original assets. Workflow diagrams show simplified logical steps. No reference-site copy, project imagery, commercial font files, or Framer runtime is included.

## Pages

- `index.html`: home, navigation, profile metadata and JSON-LD.
- `work.html`: five projects with desktop hover/focus previews.
- `about.html`: biography, all four employers, technical focus, education and languages.
- `contact.html`: email, LinkedIn, GitHub, target roles and Chancenkarte status.
- `creator.html`: creator biography, official Instagram/TikTok profiles, dated audience figures, and four selected Instagram reels.
- `work/*.html`: five case studies covering context, responsibilities, contributions, results and technology.
- `notes/survey-validation.html`: the existing engineering note and public contribution links, restyled to match.
- `Mostapha_benlagha_resume.pdf` and `resume.tex`: the verified two-page resume, preserved from the main branch.
- `styles.css`: responsive layout and reduced-motion behavior.
- `theme.js`: email copying and compatibility with previous single-page section URLs.
- `social-preview.png`: 1200×630 Open Graph/Twitter preview.
- `creator-preview.png`: matching 1200×630 preview for the creator page.

There is no build step, framework, third-party script, or remote font request. Content and navigation work without JavaScript. Previous single-page hashes are forwarded to their matching pages when JavaScript is available.

## Local preview

Serve this directory:

```sh
python -m http.server 8766 --bind 127.0.0.1
```

Open http://127.0.0.1:8766/. GitHub Pages publishes the repository root from `main`.

## Content integrity

Reckon Digital was part-time with flexible hours during the December 2025–July 2026 overlap with SoBiapi, with both companies’ agreement. The Team Lead role ran July 2022–July 2026; total SoBiapi employment ran November 2021–July 2026. Dates and the overlap explanation match the resume.

The contact page uses the confirmed Chancenkarte status. See the [official employment guidance](https://www.make-it-in-germany.com/en/looking-for-foreign-professionals/entering/employment-opportunity-card-holders). WFP work is attributed through Reckon Digital; public naming was confirmed by Mostapha.

Keep project descriptions grounded in supplied facts and public evidence. Do not invent business metrics. Private client code remains private. To update the resume, edit `resume.tex`, compile with XeLaTeX or Tectonic, visually review both pages, and verify text extraction.

## Creator profiles and discovery

The home, About, Contact, and Creator pages connect the engineering identity to the official Instagram `mostapha.benlagha` and TikTok `mostapha.yap` profiles, using visible links and one stable `Person` identifier with `sameAs` and alternate public names. The Creator and About pages use `ProfilePage` structured data.

Follower figures were read from the public profile pages on 10 December 2026: Instagram displayed 42.4K and TikTok displayed 7,309. The 3.2M and 1.6M reel view figures were supplied by Mostapha and are shown as approximate December 2026 figures. Update the date when refreshing counts. Cross-platform follower counts are visible text, not `interactionStatistic` claims about followers of this website.

The selected reels cover gym life, everyday experiences, degree recognition, and finding accommodation before moving. Their summaries describe the posts; they do not reproduce immigration or housing advice. Native links and text keep the page readable without platform embeds or JavaScript.

`robots.txt` allows crawlers, including Googlebot and OAI-SearchBot. Submit the updated sitemap and request inspection of the changed website URLs through the verified Search Console property. Social-platform settings and reciprocal profile-bio links require authenticated access to those accounts. Search inclusion and ranking remain controlled by the search services.

## Public evidence

- [WFP Survey Designer documentation](https://vamresources.manuals.wfp.org/docs/survey-designer)
- [Validation contribution, PR #171](https://github.com/wfp/surveydesigner/pull/171)
- [Error handling contribution, PR #146](https://github.com/wfp/surveydesigner/pull/146)

Validate internal links, metadata, structured data, mobile widths, keyboard focus, copy-email behavior, and Lighthouse mobile/desktop scores before publishing. Lighthouse scores are lab results.
