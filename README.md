# Machine Panic — Two Centuries of the Same Headline

A 25-slide deck tracing media panic about machines replacing humans from 1589 to the
2026 AI labour data, in date order. Dark microfilm-archive design.

## Files

| File | What it is |
|---|---|
| `machine-panic.pptx` | The deck — editable PowerPoint, fonts are stock Office (Bookman Old Style / Courier New) |
| `machine-panic.pdf` | PDF export of the same deck |
| `build_deck.js` | Generator script (`npm install pptxgenjs && node build_deck.js` rebuilds the .pptx) |
| `fetch_plates.py` | Downloads and processes the historical plates into `assets/` (needs Pillow) |
| `assets/bg_grain.jpg` | Generated film-grain background texture (own work, embedded in the deck) |
| `assets/plate_*.jpg` | Historical plates, all public domain or CC0 — see **Images** below |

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

## Images

19 of the 25 slides carry a plate: 14 images, and 5 typographic plates where nothing
could be licensed. Every image is captioned on its slide with source, author where one
is named, and licence.

### Image plates

| Slide | Plate | Source | Licence |
|---|---|---|---|
| 1589 | The stocking frame, front and end elevations | Wikimedia Commons, `Lee's knitting frame.jpg` | CC0 |
| 1675 | Inside a Spitalfields silk weaver's shop | Wellcome Collection via Commons | CC BY 4.0 |
| 1811 | “The Leader of the Luddites”, etching, Walker & Knight, May 1812 | Wikimedia Commons, `Luddite.jpg` | public domain |
| 1821 | David Ricardo, engraved by W. Holl | Library of Congress via Commons | public domain |
| 1830 | “An Original Portrait of Captain Swing”, 1830 | British Museum via Commons | public domain |
| 1831 | Threatening letter signed “Swing” | Wikimedia Commons, `Swingletter.jpg` | public domain |
| 1921 | R.U.R. on stage, 1921 | Wikimedia Commons, `Capek play.jpg` | public domain |
| 1928 | Boris Bilinski poster for *Metropolis*, 1927 | Wikimedia Commons | public domain |
| 1930 | Keynes caricature by Bagaría, *El Sol*, 11 June 1930 | Wikimedia Commons | public domain |
| 1932 | “Labor-Displacing Machines Create Great Social Problems, Green Says” — front page, *The Butler County Press* (Hamilton, Ohio), 10 June 1932 | Library of Congress, Chronicling America | public domain |
| 1964 | Lyndon B. Johnson, official White House portrait, 1964 | White House photograph | public domain |
| 2023 | WGA picket sign: “A.I.'s not taking your dumb notes!” | David James Henry via Commons | CC BY-SA 4.0 |
| 2025 | Dario Amodei, 2023 | UK Prime Minister's Office via Commons | CC BY 2.0 |
| 2026 | Geoffrey Hinton, Nobel Lectures, 2024 | Jay Dixit via Commons | CC BY-SA 4.0 |

### Typographic plates

Where the artefact is still in copyright, the plate is the **title of the actual work**,
set in the deck's own type: 1961 *Time* “The Automation Jobless”, 1978 BBC *Horizon*
“Now the Chips Are Down”, 1995 Rifkin *The End of Work*, 2013 Frey & Osborne *The Future
of Employment*, 2026 Bank of America. These are deliberately **not** dressed up as
facsimiles of pages nobody is allowed to reproduce — they read as quotations, because
that is what they are.

### Treatments

Both are applied by `fetch_plates.py` and baked into `assets/`:

- **Plate** — prints, posters, photographs. Positive, desaturated toward the deck's
  muted palette.
- **Microfilm** — line art, handwriting, newsprint. Inverted, white on black. This is
  what the archive aesthetic is quoting, and it is what makes the 1932 headline and the
  1930 Keynes caricature legible on a dark slide.

### Licence obligations

The historical set is public domain or CC0 and carries no obligations. **The modern set
does.** The CC BY and CC BY-SA plates (1675, 2023, 2025, 2026) require attribution,
which is on the slide, and require that modifications be indicated — the colour
adjustment is declared in each caption. If you republish the deck itself under a licence,
note that the two CC BY-SA 4.0 photographs carry a share-alike condition; swapping them
for the public-domain alternatives in `assets/` avoids the question entirely.

Material still in copyright is **linked, not reproduced**: the 1928 NYT page
(TimesMachine), the 1961 *Time* cover, the 1978 BBC *Horizon* still. The 1928 slide
carries the 1927 *Metropolis* poster instead, captioned so it cannot be mistaken for
the NYT page.

Six slides have no plate by design: the title and closing frames, the three chart slides
(2016, 2026 labour data, 2026 sentiment), and 1812, which keeps its full-width
“DEATH PENALTY” treatment.

`assets/plate_1830_burning.jpg` (Paul Hardy, “Mob burning a farm in Kent, 1830”, public
domain) is downloaded but unused — a spare if a slide needs it.
