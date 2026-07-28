# Machine Panic — Two Centuries of the Same Headline

A 25-slide deck tracing media panic about machines replacing humans from 1589 to the
2026 AI labour data, in date order. Dark microfilm-archive design.

## Files

| File | What it is |
|---|---|
| `machine-panic.pptx` | The deck — editable PowerPoint, fonts are stock Office (Bookman Old Style / Courier New) |
| `machine-panic.pdf` | PDF export of the same deck |
| `build_deck.js` | Generator script (`npm install pptxgenjs && node build_deck.js` rebuilds the .pptx) |
| `assets/bg_grain.jpg` | Generated film-grain background texture (own work, embedded in the deck) |

## The argument

The deck deliberately holds three facts at once:

1. **Total employment survived every panic here.**
2. **Specific trades did not** — croppers, hand knitters, switchboard operators, typesetters.
3. **The warnings never got the scale right**, and the displaced were never the people who got the new jobs.

## Data verification

The 2026 figures were re-verified on 28 July 2026:

- **Challenger, Gray & Christmas** — AI cited in **101,743** announced US job cuts in H1 2026
  (~23% of all cuts; leading stated reason Mar–Jun). Monthly: Jan 7,624 · Feb 4,680 ·
  Mar 15,341 · Apr 21,490 · May 38,579 (record) · Jun 14,029.
- **Bloomberg** (1 Jul 2026) — finance + information payrolls falling ~28,000/month on average.
- **Mercer Global Talent Trends 2026** — 40% fear AI will make their job obsolete, up from 28% in 2024 (~12,000 respondents).
- Charts on the 2016, 2026 slides are built from these figures (own work, native PowerPoint charts — editable).

## A note on images

The build environment's network egress policy blocked every image host (Wikimedia
Commons, Library of Congress, The National Archives, Project Gutenberg, archive.org),
so **no historical images could be downloaded**. Rather than leave empty boxes, every
slide uses the deliberate full-width typographic treatment specified in the brief; the
only embedded raster is the generated grain texture, so the file renders fully offline.

To add the intended public-domain images later, drop them into `assets/`, add
`slide.addImage({ path, x, y, w, h })` calls in `build_deck.js` (layouts A/B leave the
year column free for art), and rebuild. The shortlist from the brief:

- Wikimedia Commons `Luddite.jpg` — “The Leader of the Luddites”, 1812 (public domain)
- Wikimedia Commons “Frame-breakers” engravings (public domain)
- Captain Swing threatening letter — UK National Archives education pages
- R.U.R. 1921 production photographs — Wikimedia Commons
- 1930s cartoons — Library of Congress, Chronicling America
- Still in copyright (internal use only): 1928 NYT page, 1961 Time cover, 1978 BBC Horizon still
