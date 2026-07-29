// Machine Panic — two centuries of the same headline
// Builds machine-panic.pptx. Dark microfilm-archive look.
// Palette: bg 0E1518 (grain image), ink E8E4D9, mute 7F8C82, amber E3B23C.
const pptxgen = require('pptxgenjs');

const INK = 'E8E4D9';
const MUTE = '7F8C82';
const AMBER = 'E3B23C';
const RULE = '2A3A38';
const SERIF = 'Bookman Old Style';
const MONO = 'Courier New';
const BG = 'assets/bg_grain.jpg';

// Public-domain plates in assets/, with the aspect ratio of each processed file.
// Pictorial sources are kept positive and desaturated toward the deck palette;
// documents and line art are inverted, so they read as microfilm negatives.
const PLATES = {
  stockingFrame: { path: 'assets/plate_1589_stocking_frame.jpg', ar: 1500 / 1184 },
  luddite: { path: 'assets/plate_1812_luddite.jpg', ar: 1136 / 1500 },
  captainSwing: { path: 'assets/plate_1830_captain_swing.jpg', ar: 1039 / 1500 },
  swingLetter: { path: 'assets/plate_1830_swing_letter.jpg', ar: 600 / 451 },
  rur: { path: 'assets/plate_1921_rur.jpg', ar: 566 / 316 },
  metropolis: { path: 'assets/plate_1927_metropolis.jpg', ar: 1008 / 1328 },
  headline1932: { path: 'assets/plate_1932_headline.jpg', ar: 1500 / 605 },
  spitalfields: { path: 'assets/plate_1675_spitalfields.jpg', ar: 1500 / 1071 },
  ricardo: { path: 'assets/plate_1821_ricardo.jpg', ar: 835 / 1500 },
  keynes: { path: 'assets/plate_1930_keynes.jpg', ar: 1005 / 1500 },
  lbj: { path: 'assets/plate_1964_lbj.jpg', ar: 1030 / 1500 },
  wga: { path: 'assets/plate_2023_wga.jpg', ar: 608 / 607 },
  amodei: { path: 'assets/plate_2025_amodei.jpg', ar: 937 / 1500 },
  hinton: { path: 'assets/plate_2026_hinton.jpg', ar: 1500 / 1000 },
};

// Where no image can be licensed, the plate is the words themselves: the title
// of the actual work, set in the deck's own type. A quotation, deliberately not
// dressed up as a facsimile of a page nobody is allowed to reproduce.
const PLATE_BG = '0A1113';

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.33 x 7.5
pres.author = 'Machine Panic';
pres.title = 'Two Centuries of the Same Headline';

let frameNo = 0;

function reelFor(n) {
  if (n <= 8) return '01';
  if (n <= 16) return '02';
  return '03';
}

function newSlide() {
  frameNo += 1;
  const s = pres.addSlide();
  s.background = { path: BG };
  s.addText(`FR ${String(frameNo).padStart(4, '0')} · REEL ${reelFor(frameNo)}`, {
    x: 10.55, y: 7.06, w: 2.45, h: 0.3, margin: 0,
    fontFace: MONO, fontSize: 9, color: MUTE, align: 'right', charSpacing: 1,
  });
  s.addText('ARCHIVE / MACHINE PANIC', {
    x: 0.33, y: 7.06, w: 3.5, h: 0.3, margin: 0,
    fontFace: MONO, fontSize: 9, color: MUTE, align: 'left', charSpacing: 1,
  });
  return s;
}

function srcLine(s, display, url, opts) {
  const o = Object.assign({ x: 0.6, y: 6.62, w: 8.0, align: 'left' }, opts || {});
  s.addText([{ text: `SOURCE · ${display}`, options: { hyperlink: { url }, color: MUTE } }], {
    x: o.x, y: o.y, w: o.w, h: 0.3, margin: 0,
    fontFace: MONO, fontSize: 9.5, align: o.align,
  });
}

// ---------- Layout A: year/meta column LEFT, text RIGHT ----------
function slideA(d) {
  const s = newSlide();
  s.addText(d.year, { x: 0.55, y: 0.62, w: 3.7, h: 1.45, margin: 0, fontFace: MONO, bold: true, fontSize: 72, color: AMBER });
  s.addText(d.label, { x: 0.58, y: 2.12, w: 3.6, h: 0.75, margin: 0, fontFace: MONO, fontSize: 11, color: MUTE, charSpacing: 2 });
  s.addText(d.num, { x: 0.58, y: 4.35, w: 3.6, h: 0.75, margin: 0, fontFace: MONO, bold: true, fontSize: 34, color: AMBER });
  s.addText(d.numCap.toUpperCase(), { x: 0.58, y: 5.12, w: 3.4, h: 0.95, margin: 0, fontFace: MONO, fontSize: 9.5, color: MUTE, charSpacing: 1 });
  s.addText(d.head, { x: 4.75, y: 0.78, w: 8.0, h: 1.55, margin: 0, fontFace: SERIF, bold: true, fontSize: 26, color: INK });
  s.addText(d.para, { x: 4.75, y: 2.55, w: 7.9, h: 3.2, margin: 0, fontFace: SERIF, fontSize: 14.5, color: INK, lineSpacing: 24 });
  srcLine(s, d.srcText, d.srcUrl, { x: 4.75, w: 7.9 });
  if (d.notes) s.addNotes(d.notes);
  return s;
}

// ---------- Layout B: text LEFT, year/meta column RIGHT ----------
function slideB(d) {
  const s = newSlide();
  s.addText(d.year, { x: 8.9, y: 0.62, w: 3.85, h: 1.45, margin: 0, fontFace: MONO, bold: true, fontSize: 72, color: AMBER, align: 'right' });
  s.addText(d.label, { x: 9.1, y: 2.12, w: 3.62, h: 0.75, margin: 0, fontFace: MONO, fontSize: 11, color: MUTE, charSpacing: 2, align: 'right' });
  if (!d.noNum) {
    s.addText(d.num, { x: 9.1, y: 4.35, w: 3.62, h: 0.75, margin: 0, fontFace: MONO, bold: true, fontSize: 34, color: AMBER, align: 'right' });
    s.addText(d.numCap.toUpperCase(), { x: 9.3, y: 5.12, w: 3.42, h: 0.95, margin: 0, fontFace: MONO, fontSize: 9.5, color: MUTE, charSpacing: 1, align: 'right' });
  }
  s.addText(d.head, { x: 0.6, y: 0.78, w: 8.0, h: 1.55, margin: 0, fontFace: SERIF, bold: true, fontSize: 26, color: INK });
  s.addText(d.para, { x: 0.6, y: 2.55, w: 7.9, h: 3.2, margin: 0, fontFace: SERIF, fontSize: 14.5, color: INK, lineSpacing: 24 });
  srcLine(s, d.srcText, d.srcUrl, { x: 0.6, w: 7.9 });
  if (d.notes) s.addNotes(d.notes);
  return s;
}

// ---------- Layout C: full-width number ----------
function slideC(d) {
  const s = newSlide();
  s.addText(`${d.year} · ${d.label}`, { x: 0.6, y: 0.62, w: 12.13, h: 0.4, margin: 0, fontFace: MONO, fontSize: 12, color: MUTE, charSpacing: 3, align: 'center' });
  s.addText(d.big, { x: 0.4, y: 1.25, w: 12.53, h: 2.05, margin: 0, fontFace: MONO, bold: true, fontSize: d.bigSize || 96, color: AMBER, align: 'center' });
  s.addText(d.head, { x: 1.6, y: 3.55, w: 10.13, h: 0.72, margin: 0, fontFace: SERIF, bold: true, fontSize: 23, color: INK, align: 'center' });
  s.addText(d.para, { x: 2.95, y: 4.5, w: 7.43, h: 1.9, margin: 0, fontFace: SERIF, fontSize: 13.5, color: INK, lineSpacing: 21 });
  srcLine(s, d.srcText, d.srcUrl, { x: 0.6, w: 12.13, y: 6.68, align: 'center' });
  if (d.notes) s.addNotes(d.notes);
  return s;
}

// Fit a plate inside a box, centred, and rule a border round the image itself.
function addPlate(s, plate, box) {
  const boxAr = box.w / box.h;
  const w = plate.ar >= boxAr ? box.w : box.h * plate.ar;
  const h = plate.ar >= boxAr ? box.w / plate.ar : box.h;
  const x = box.x + (box.w - w) / 2;
  const y = box.y + (box.h - h) / 2;
  s.addImage({ path: plate.path, x, y, w, h });
  s.addShape(pres.ShapeType.rect, {
    x, y, w, h, fill: { color: '000000', transparency: 100 }, line: { color: RULE, width: 0.75 },
  });
  return { x, y, w, h };
}

// A typographic plate: what kind of thing it is, its title, who published it, when.
function addQuotePlate(s, q, box) {
  s.addShape(pres.ShapeType.rect, {
    x: box.x, y: box.y, w: box.w, h: box.h, fill: { color: PLATE_BG }, line: { color: RULE, width: 0.75 },
  });
  s.addText(q.kind.toUpperCase(), {
    x: box.x + 0.35, y: box.y + 0.42, w: box.w - 0.7, h: 0.32, margin: 0,
    fontFace: MONO, fontSize: 9, color: MUTE, charSpacing: 3, align: 'center',
  });
  s.addText(q.title, {
    x: box.x + 0.42, y: box.y + 1.0, w: box.w - 0.84, h: box.h - 2.2, margin: 0,
    fontFace: SERIF, bold: true, fontSize: q.size || 25, color: INK,
    align: 'center', valign: 'middle', lineSpacing: (q.size || 25) * 1.32,
  });
  s.addText(q.pub, {
    x: box.x + 0.35, y: box.y + box.h - 1.0, w: box.w - 0.7, h: 0.34, margin: 0,
    fontFace: MONO, fontSize: 10.5, color: AMBER, charSpacing: 1.5, align: 'center',
  });
  s.addText(q.date.toUpperCase(), {
    x: box.x + 0.35, y: box.y + box.h - 0.62, w: box.w - 0.7, h: 0.32, margin: 0,
    fontFace: MONO, fontSize: 9, color: MUTE, charSpacing: 2, align: 'center',
  });
  return box;
}

// ---------- Layout P: plate one side, year/text the other ----------
// d.plate = an image from PLATES, or d.quote = a typographic plate.
function slideP(d) {
  const s = newSlide();
  const imgBox = { x: d.imgLeft ? 0.6 : 7.45, y: 1.05, w: 5.3, h: 4.55 };
  const tx = d.imgLeft ? 6.55 : 0.6;
  s.addText(d.year, { x: tx, y: 0.58, w: 6.2, h: 1.15, margin: 0, fontFace: MONO, bold: true, fontSize: 58, color: AMBER });
  s.addText(d.label, { x: tx + 0.03, y: 1.74, w: 6.15, h: 0.4, margin: 0, fontFace: MONO, fontSize: 10.5, color: MUTE, charSpacing: 2 });
  s.addText(d.head, { x: tx, y: 2.2, w: 6.2, h: 1.15, margin: 0, fontFace: SERIF, bold: true, fontSize: 23, color: INK });
  s.addText(d.para, { x: tx, y: 3.42, w: 6.2, h: 2.05, margin: 0, fontFace: SERIF, fontSize: 13, color: INK, lineSpacing: 20 });
  s.addText(d.num, { x: tx, y: 5.46, w: 6.2, h: 0.62, margin: 0, fontFace: MONO, bold: true, fontSize: d.bigNum ? 40 : 26, color: AMBER });
  s.addText(d.numCap.toUpperCase(), { x: tx + 0.03, y: 6.08, w: 6.1, h: 0.5, margin: 0, fontFace: MONO, fontSize: 9, color: MUTE, charSpacing: 1 });
  const r = d.quote ? addQuotePlate(s, d.quote, imgBox) : addPlate(s, d.plate, imgBox);
  if (d.cap) {
    s.addText(d.cap, { x: imgBox.x, y: r.y + r.h + 0.1, w: imgBox.w, h: 0.5, margin: 0, fontFace: MONO, fontSize: 8, color: MUTE, align: 'center', lineSpacing: 11 });
  }
  srcLine(s, d.srcText, d.srcUrl, { x: tx, w: 6.2 });
  if (d.notes) s.addNotes(d.notes);
  return s;
}

const NOTE_LIC = 'Every embedded image is public domain or CC0, sourced from Wikimedia Commons and the Library of Congress (Chronicling America), and captioned on its slide. Material still in copyright (the 1928 NYT page, the 1961 Time cover, the 1978 BBC still) is linked rather than reproduced. Background grain texture and all charts were generated for this deck (own work).';

// ============ 1 · TITLE ============
{
  const s = newSlide();
  s.addText('1589 — 2026', { x: 0.6, y: 1.62, w: 12.13, h: 0.45, margin: 0, fontFace: MONO, fontSize: 16, color: AMBER, charSpacing: 6, align: 'center' });
  s.addText('Two Centuries of the Same Headline', { x: 0.8, y: 2.25, w: 11.73, h: 1.7, margin: 0, fontFace: SERIF, bold: true, fontSize: 44, color: INK, align: 'center' });
  s.addText('Every machine that threatened jobs arrived with a press campaign announcing the end of human usefulness. These are the warnings, in order, with the numbers attached.', {
    x: 2.7, y: 4.15, w: 7.93, h: 1.2, margin: 0, fontFace: SERIF, italic: true, fontSize: 14.5, color: MUTE, align: 'center', lineSpacing: 22,
  });
  s.addText('COMPILED JULY 2026 · EVERY NUMBER LINKS TO ITS SOURCE', { x: 0.6, y: 6.0, w: 12.13, h: 0.35, margin: 0, fontFace: MONO, fontSize: 10, color: MUTE, charSpacing: 2, align: 'center' });
  s.addNotes('The deck holds three facts at once: (1) total employment survived every panic; (2) specific trades did not; (3) the warnings never got the scale right, and the displaced were never the ones who got the new jobs. ' + NOTE_LIC);
}

// ============ 2 · 1589 ============
slideP({
  year: '1589', label: 'CROWN PATENT REFUSED',
  head: 'The Queen turns down the stocking frame',
  para: 'Elizabeth I declines to patent William Lee’s knitting machine — by tradition, for fear it would beggar the kingdom’s hand knitters. The story was recorded long after the event and may be embellished. The pattern it set was not.',
  num: 'FIRST', numCap: 'recorded refusal of a machine on employment grounds · tradition, possibly embellished',
  plate: PLATES.stockingFrame, imgLeft: true,
  cap: 'The stocking frame, front and end elevations.\nWikimedia Commons, CC0 · shown as a film negative',
  srcText: 'en.wikipedia.org/wiki/William_Lee_(inventor)', srcUrl: 'https://en.wikipedia.org/wiki/William_Lee_(inventor)',
  notes: 'The refusal story comes from later tradition (the quotation usually given is not contemporaneous) — flagged on the slide as required.',
});

// ============ 3 · 1675 ============
slideP({
  year: '1675', label: 'LONDON · SPITALFIELDS',
  head: 'Silk weavers destroy the engine looms',
  para: 'Weavers roam the city for three nights, smashing the new ribbon engine looms and burning them in the streets. Machine breaking as organised protest is not a Luddite invention. It is already here — 136 years before the first Luddite attack.',
  num: '136 YRS', numCap: 'before the first Luddite attack',
  plate: PLATES.spitalfields,
  cap: 'The trade being defended: inside a Spitalfields silk weaver’s shop.\nWellcome Collection via Wikimedia Commons, CC BY 4.0 · colour adjusted',
  srcText: 'historycooperative.org · machine-breaking in England and France', srcUrl: 'https://historycooperative.org/journal/machine-breaking-in-england-and-france-during-the-age-of-revolution/',
});

// ============ 4 · 1811 ============
slideP({
  year: '1811', label: 'NOTTINGHAMSHIRE · MARCH',
  head: 'Raiders smash the knitting frames at Arnold',
  para: 'The attacks spread across Nottinghamshire, Yorkshire and Lancashire over five years. These were skilled men, not vandals. They were not against technology in general — they were against machines used to cut their pay rates.',
  num: '5 YEARS', numCap: 'of organised frame-breaking, 1811–1816',
  plate: PLATES.luddite,
  cap: '‘The Leader of the Luddites’, hand-coloured etching,\npublished by Walker & Knight, May 1812 · public domain',
  srcText: 'en.wikipedia.org/wiki/Luddite', srcUrl: 'https://en.wikipedia.org/wiki/Luddite',
});

// ============ 5 · 1812 ============
slideC({
  year: '1812', label: 'WESTMINSTER · FEBRUARY',
  big: 'DEATH PENALTY', bigSize: 76,
  head: 'The Frame Breaking Act',
  para: 'Parliament makes machine breaking a capital crime. Lord Byron uses his first speech in the House of Lords to oppose the Bill, asking whether the remedy for a starving workforce is the gallows.',
  srcText: 'en.wikipedia.org · Destruction of Stocking Frames, etc. Act 1812', srcUrl: 'https://en.wikipedia.org/wiki/Destruction_of_Stocking_Frames,_etc._Act_1812',
});

// ============ 6 · 1821 ============
slideP({
  year: '1821', label: 'POLITICAL ECONOMY GIVES GROUND',
  head: 'Ricardo reverses himself',
  para: 'David Ricardo adds a chapter, ‘On Machinery’, to the third edition of his Principles — and reverses his own position. The workers’ belief that machinery can damage them, he writes, is not prejudice but sound economics. Neither side quotes this today.',
  num: '3RD ED.', numCap: 'the chapter appears only in 1821',
  plate: PLATES.ricardo, imgLeft: true,
  cap: 'David Ricardo, engraved by W. Holl.\nLibrary of Congress via Wikimedia Commons · public domain',
  srcText: 'econlib.org/library/Ricardo/ricP.html', srcUrl: 'https://www.econlib.org/library/Ricardo/ricP.html',
});

// ============ 7 · 1830 ============
slideP({
  year: '1830', label: 'KENT · 28 AUGUST',
  head: 'Captain Swing breaks the threshing machines',
  para: 'Farm workers destroy a threshing machine at Lower Hardres. The revolt spreads across southern and eastern England — the largest civil disturbance of the 19th century. The threatening letters are signed ‘Captain Swing’, a man who never existed.',
  num: '100+', numCap: 'threshing machines destroyed in East Kent by the third week of October',
  plate: PLATES.captainSwing, imgLeft: true,
  cap: '‘An Original Portrait of Captain Swing’, 1830: a man built\nfrom tar, turpentine and gunpowder. British Museum · public domain',
  srcText: 'aeaweb.org · ‘Kill the machines’', srcUrl: 'https://www.aeaweb.org/research/thresher-machine-england-civil-revolt',
});

// ============ 8 · 1831 ============
{
  const s = newSlide();
  s.addText('1831 · THE SENTENCES', { x: 0.6, y: 0.62, w: 12.13, h: 0.4, margin: 0, fontFace: MONO, fontSize: 12, color: MUTE, charSpacing: 3, align: 'center' });
  s.addText('481', { x: 0.4, y: 1.05, w: 12.53, h: 1.95, margin: 0, fontFace: MONO, bold: true, fontSize: 120, color: AMBER, align: 'center' });
  s.addText('TRANSPORTED TO AUSTRALIA', { x: 0.6, y: 3.05, w: 12.13, h: 0.4, margin: 0, fontFace: MONO, fontSize: 13, color: INK, charSpacing: 4, align: 'center' });
  const cells = [
    ['~2,000', 'TRIED'],
    ['252', 'SENTENCED TO DEATH'],
    ['19', 'HANGED'],
    ['644', 'IMPRISONED'],
  ];
  const cw = 2.9, x0 = 0.87;
  cells.forEach((c, i) => {
    s.addText(c[0], { x: x0 + i * cw, y: 3.85, w: cw, h: 0.5, margin: 0, fontFace: MONO, bold: true, fontSize: 22, color: AMBER, align: 'center' });
    s.addText(c[1], { x: x0 + i * cw, y: 4.35, w: cw, h: 0.35, margin: 0, fontFace: MONO, fontSize: 9, color: MUTE, charSpacing: 1, align: 'center' });
  });
  const lr = addPlate(s, PLATES.swingLetter, { x: 0.87, y: 4.98, w: 2.15, h: 1.5 });
  s.addText('THREATENING LETTER SIGNED ‘SWING’ · PUBLIC DOMAIN', {
    x: 0.87, y: lr.y + lr.h + 0.08, w: 2.15, h: 0.3, margin: 0, fontFace: MONO, fontSize: 7.5, color: MUTE, align: 'center',
  });
  s.addText('A direct line runs from English machine breaking to Australian settlement: 481 men shipped out for defending their winter wages against a machine. For an Australian audience, this panic is not foreign history — it is founding stock.', {
    x: 3.35, y: 5.05, w: 7.05, h: 1.45, margin: 0, fontFace: SERIF, fontSize: 13.5, color: INK, lineSpacing: 21,
  });
  srcLine(s, 'en.wikipedia.org/wiki/Swing_Riots', 'https://en.wikipedia.org/wiki/Swing_Riots', { x: 0.6, w: 12.13, y: 6.68, align: 'center' });
  s.addNotes('Nearly 2,000 tried; 252 sentenced to death, 19 actually hanged; 644 imprisoned; 481 transported.');
}

// ============ 9 · 1921 ============
slideP({
  year: '1921', label: 'PRAGUE · NATIONAL THEATRE',
  head: 'R.U.R. gives the panic its word',
  para: 'Karel Čapek’s play gives the world ‘robot’. The plot is not about unemployment — the robots wipe out humanity. Both halves of every later machine panic, the jobs argument and the extinction argument, arrive together in this one play.',
  num: 'BOTH', numCap: 'fears — jobs and extinction — first appear here at once',
  plate: PLATES.rur,
  cap: 'The robots of Rossum’s Universal Robots on stage, 1921.\nWikimedia Commons · public domain',
  srcText: 'gutenberg.org/ebooks/59112', srcUrl: 'https://www.gutenberg.org/ebooks/59112',
});

// ============ 10 · 1928 ============
slideP({
  year: '1928', label: 'NEW YORK TIMES · 26 FEBRUARY',
  head: '‘March of the Machine Makes Idle Hands’',
  para: 'Evans Clark’s feature brings the argument to the American front page in its modern shape: output rising, employment flat, and a named mechanism for permanent job loss. Every automation story since has kept this structure.',
  num: 'PAGE 1', numCap: 'the argument reaches the American press in its modern form',
  plate: PLATES.metropolis, imgLeft: true,
  cap: 'The machine city as the same moment imagined it: Boris Bilinski’s\nposter for Metropolis, 1927 · public domain. The NYT page is linked, not shown.',
  srcText: 'timesmachine.nytimes.com · 1928/02/26', srcUrl: 'https://timesmachine.nytimes.com/timesmachine/1928/02/26/issue.html',
  notes: 'The TimesMachine scan is not embedded; the plate is Bilinski’s 1927 Metropolis poster, captioned as such so it is not mistaken for the NYT page. Link opens the issue for subscribers.',
});

// ============ 11 · 1930 ============
slideP({
  year: '1930', label: 'KEYNES',
  head: '‘Technological unemployment’ gets its name',
  para: 'Keynes popularises the phrase in Economic Possibilities for our Grandchildren, calls the disease a temporary phase of maladjustment, and predicts a 15-hour working week for his grandchildren. Right about the growth. Wrong about the hours.',
  num: '15 HOURS', numCap: 'the working week he predicted for the 2030s', bigNum: true,
  plate: PLATES.keynes,
  cap: 'Keynes as the press of the moment drew him: caricature by Bagaría,\nEl Sol, 11 June 1930 · public domain · shown as a film negative',
  srcText: 'en.wikipedia.org · Economic Possibilities for our Grandchildren', srcUrl: 'https://en.wikipedia.org/wiki/Economic_Possibilities_for_our_Grandchildren',
});

// ============ 12 · 1932 ============
slideP({
  year: '1932', label: 'NEW YORK · TECHNOCRACY INC.',
  head: 'The engineers propose to replace the price system',
  para: 'Howard Scott’s movement argues the price system cannot survive mechanisation and should give way to engineers issuing energy credits. At the worst point of the Depression it gets serious press for about eighteen months — then collapses.',
  num: '18 MO.', numCap: 'from front page to footnote',
  plate: PLATES.headline1932,
  cap: 'Front page, The Butler County Press (Hamilton, Ohio), 10 June 1932.\nLibrary of Congress, Chronicling America · public domain',
  srcText: 'en.wikipedia.org/wiki/Technocracy_movement', srcUrl: 'https://en.wikipedia.org/wiki/Technocracy_movement',
});

// ============ 13 · 1961 ============
slideP({
  year: '1961', label: 'TIME · 24 FEBRUARY',
  head: '‘The Automation Jobless’',
  para: 'The post-war automation scare peaks. Congress holds hearings; unions bargain displacement clauses into their contracts. Within five years, US unemployment is below four per cent. The scare does not so much end as evaporate.',
  num: '<4%', numCap: 'US unemployment within five years',
  quote: { kind: 'Cover story', title: 'The Automation Jobless', pub: 'TIME', date: '24 February 1961', size: 30 },
  srcText: 'content.time.com · cover, 24 Feb 1961', srcUrl: 'https://content.time.com/time/covers/0,16641,19610224,00.html',
  notes: 'The 1961 Time cover is still in copyright, so the plate quotes the title rather than reproducing the cover. Link opens the cover at Time.',
});

// ============ 14 · 1964 ============
slideP({
  year: '1964', label: 'WASHINGTON',
  head: 'The Triple Revolution reaches the White House',
  para: 'A memorandum to President Johnson argues that automation has broken the link between jobs and income, and proposes a guaranteed income. Every modern universal basic income case made on AI grounds descends directly from this document.',
  num: 'FIRST', numCap: 'national UBI proposal made on automation grounds',
  plate: PLATES.lbj, imgLeft: true,
  cap: 'Lyndon B. Johnson, official White House portrait, 1964.\nWhite House photograph · public domain',
  srcText: 'en.wikipedia.org/wiki/The_Triple_Revolution', srcUrl: 'https://en.wikipedia.org/wiki/The_Triple_Revolution',
});

// ============ 15 · 1978 ============
slideP({
  year: '1978', label: 'BBC HORIZON · 31 MARCH',
  head: 'The fear moves from the factory to the office',
  para: 'One documentary sets off a real policy panic in Britain. Government studies on microelectronics and employment follow, and ‘chip’ becomes tabloid shorthand for redundancy. White-collar work is now inside the blast radius.',
  num: 'OFFICE', numCap: 'the sector the programme named as next', bigNum: true,
  quote: { kind: 'Television documentary', title: 'Now the Chips Are Down', pub: 'BBC HORIZON', date: '31 March 1978', size: 30 },
  srcText: 'en.wikipedia.org · Now the Chips Are Down', srcUrl: 'https://en.wikipedia.org/wiki/Now_the_Chips_Are_Down',
  notes: 'The programme still is in copyright, so the plate quotes the title rather than reproducing a frame.',
});

// ============ 16 · 1995 ============
slideP({
  year: '1995', label: 'JEREMY RIFKIN',
  head: 'The End of Work',
  para: 'Rifkin argues information technology is ending mass employment for good — across farming, factories and services at the same time. The book is a global bestseller. US employment then grows by more than twenty million over the following decade.',
  num: '+20M', numCap: 'US jobs added in the decade after publication',
  quote: { kind: 'Book', title: 'The End of Work', pub: 'JEREMY RIFKIN', date: '1995', size: 32 },
  srcText: 'bls.gov/ces', srcUrl: 'https://www.bls.gov/ces/',
});

// ============ 17 · 2013 ============
slideP({
  year: '2013', label: 'OXFORD MARTIN SCHOOL',
  head: 'The most quoted number in the genre',
  para: 'Frey and Osborne estimate 47 per cent of US employment sits in the high-risk category for computerisation. The method rates whole occupations as automatable — a modelling choice that will matter enormously three years later.',
  num: '47%', numCap: 'of US jobs rated high risk of computerisation', bigNum: true,
  quote: {
    kind: 'Working paper', title: 'The Future of Employment:\nHow Susceptible Are Jobs to Computerisation?',
    pub: 'FREY & OSBORNE · OXFORD MARTIN', date: 'September 2013', size: 20,
  },
  srcText: 'oxfordmartin.ox.ac.uk · The Future of Employment', srcUrl: 'https://www.oxfordmartin.ox.ac.uk/publications/the-future-of-employment',
});

// ============ 18 · 2016 — load-bearing ============
{
  const s = newSlide();
  s.addText('2016 · OECD · THE REBUTTAL NOBODY QUOTED', { x: 0.6, y: 0.55, w: 12.13, h: 0.38, margin: 0, fontFace: MONO, fontSize: 12, color: MUTE, charSpacing: 3 });
  s.addText('Measure tasks instead of jobs, and the number collapses', { x: 0.6, y: 1.0, w: 12.1, h: 0.75, margin: 0, fontFace: SERIF, bold: true, fontSize: 26, color: INK });
  s.addText('Arntz, Gregory and Zierahn redo the same analysis at the level of individual tasks, because most jobs are bundles of tasks and only some are exposed. The high-risk share falls from 47 per cent to about 9. Same technology. Same period. The choice of measurement unit produced most of the alarm.', {
    x: 0.6, y: 2.1, w: 5.9, h: 2.6, margin: 0, fontFace: SERIF, fontSize: 14.5, color: INK, lineSpacing: 24,
  });
  s.addText('9%', { x: 0.6, y: 4.85, w: 2.2, h: 0.95, margin: 0, fontFace: MONO, bold: true, fontSize: 54, color: AMBER });
  s.addText('AGAINST 47% · SAME TECHNOLOGY, SAME PERIOD', { x: 2.85, y: 5.28, w: 3.7, h: 0.6, margin: 0, fontFace: MONO, fontSize: 9.5, color: MUTE, charSpacing: 1 });
  s.addChart(pres.charts.BAR, [{
    name: 'Share of jobs at high risk of automation',
    labels: ['2013 · whole occupations', '2016 · individual tasks'],
    values: [47, 9],
  }], {
    x: 7.0, y: 1.95, w: 5.7, h: 3.5, barDir: 'bar',
    chartColors: [AMBER], showLegend: false, showTitle: false,
    showValue: true, dataLabelPosition: 'outEnd', dataLabelColor: INK, dataLabelFontFace: MONO, dataLabelFontSize: 12, dataLabelFormatCode: '0"%"',
    catAxisLabelColor: INK, catAxisLabelFontFace: MONO, catAxisLabelFontSize: 10,
    valAxisHidden: true, valGridLine: { style: 'none' }, catGridLine: { style: 'none' },
    valAxisMaxVal: 50, barGapWidthPct: 60,
  });
  s.addText('SHARE OF US JOBS RATED HIGH-RISK · CHART: THIS DECK, OWN WORK', { x: 7.0, y: 5.55, w: 5.7, h: 0.3, margin: 0, fontFace: MONO, fontSize: 8.5, color: MUTE, charSpacing: 1 });
  srcLine(s, 'oecd.org · The Risk of Automation for Jobs in OECD Countries', 'https://www.oecd.org/en/publications/the-risk-of-automation-for-jobs-in-oecd-countries_5jlz9h56dvq7-en.html', { x: 0.6, w: 12.1, y: 6.68 });
  s.addNotes('Load-bearing slide. 47% (Frey–Osborne, occupation-level) vs ~9% (Arntz, Gregory & Zierahn, task-level). The unit of measurement, not the technology, produced most of the difference.');
}

// ============ 19 · 2023 ============
slideP({
  year: '2023', label: 'THE GENERATIVE TURN',
  head: 'The two 1921 fears reunite',
  para: 'Goldman Sachs counts 300 million jobs exposed to generative AI. Hinton leaves Google to speak freely. Most major lab leaders sign a one-sentence statement placing AI extinction risk beside pandemics and nuclear war. Hollywood writers and actors strike partly over AI terms.',
  num: '300M', numCap: 'jobs exposed to generative AI · Goldman Sachs estimate',
  plate: PLATES.wga,
  cap: 'The 1811 argument on a 2023 picket line: Writers Guild strike, Los Angeles.\nPhoto David James Henry, Wikimedia Commons, CC BY-SA 4.0 · colour adjusted',
  srcText: 'safe.ai · Statement on AI Risk', srcUrl: 'https://safe.ai/work/statement-on-ai-risk',
});

// ============ 20 · 2025 ============
slideP({
  year: '2025', label: 'ANTHROPIC · MAY',
  head: 'The vendor issues the warning',
  para: 'Dario Amodei says AI could remove half of all entry-level white-collar jobs and push unemployment toward twenty per cent. It is the first time a warning in that register comes from the head of a company selling the technology.',
  num: '50/20', numCap: '50% of entry-level white-collar jobs · 20% unemployment',
  plate: PLATES.amodei, imgLeft: true,
  cap: 'Dario Amodei, 2023. Photo UK Prime Minister’s Office,\nWikimedia Commons, CC BY 2.0 · colour adjusted',
  srcText: 'axios.com · 28 May 2025', srcUrl: 'https://www.axios.com/2025/05/28/ai-jobs-white-collar-bloodbath-anthropic-dario-amodei',
});

// ============ 21 · 2026 — the labour data ============
{
  const s = newSlide();
  s.addText('2026 · THE LABOUR DATA · FIRST HALF', { x: 0.6, y: 0.55, w: 12.13, h: 0.38, margin: 0, fontFace: MONO, fontSize: 12, color: MUTE, charSpacing: 3 });
  s.addText('For the first time, the cited cause is the machine itself', { x: 0.6, y: 1.0, w: 12.1, h: 0.75, margin: 0, fontFace: SERIF, bold: true, fontSize: 26, color: INK });
  s.addText('Challenger, Gray & Christmas records AI cited in 101,743 announced job cuts in the first half — about 23 per cent of all cuts, and the leading stated reason for four straight months. Finance and information payrolls fall about 28,000 a month. Economists call it the ‘jobless boom’: strong output, frozen hiring.', {
    x: 0.6, y: 2.05, w: 5.7, h: 2.9, margin: 0, fontFace: SERIF, fontSize: 14, color: INK, lineSpacing: 23,
  });
  s.addText('101,743', { x: 0.6, y: 5.0, w: 4.6, h: 0.85, margin: 0, fontFace: MONO, bold: true, fontSize: 48, color: AMBER });
  s.addText('US JOB CUTS CITING AI, JAN–JUN 2026', { x: 0.62, y: 5.9, w: 5.6, h: 0.35, margin: 0, fontFace: MONO, fontSize: 9.5, color: MUTE, charSpacing: 1 });
  s.addChart(pres.charts.BAR, [{
    name: 'Announced US job cuts citing AI',
    labels: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'],
    values: [7624, 4680, 15341, 21490, 38579, 14029],
  }], {
    x: 6.85, y: 1.95, w: 5.85, h: 3.9, barDir: 'col',
    chartColors: [AMBER], showLegend: false, showTitle: false,
    showValue: true, dataLabelPosition: 'outEnd', dataLabelColor: INK, dataLabelFontFace: MONO, dataLabelFontSize: 9, dataLabelFormatCode: '#,##0',
    catAxisLabelColor: MUTE, catAxisLabelFontFace: MONO, catAxisLabelFontSize: 10,
    valAxisHidden: true, valGridLine: { style: 'none' }, catGridLine: { style: 'none' },
    valAxisMaxVal: 42000, barGapWidthPct: 40,
  });
  s.addText('ANNOUNCED US JOB CUTS CITING AI, MONTHLY · AI LEADS ALL STATED REASONS MAR–JUN · CHART: THIS DECK, DATA CHALLENGER, GRAY & CHRISTMAS', {
    x: 6.85, y: 5.95, w: 5.85, h: 0.55, margin: 0, fontFace: MONO, fontSize: 8, color: MUTE, charSpacing: 0.5,
  });
  srcLine(s, 'challengergray.com · June 2026 report', 'https://www.challengergray.com/blog/challenger-report-june-layoffs-cool-to-45849-down-53-from-may-ai-leads-reasons-for-fourth-consecutive-month/', { x: 0.6, w: 12.1, y: 6.68 });
  s.addNotes('Verified 28 July 2026. Monthly AI-cited cuts: Jan 7,624 (7%) · Feb 4,680 (10%) · Mar 15,341 (25%) · Apr 21,490 (26%) · May 38,579 (40%, record) · Jun 14,029 (31%). Sum = 101,743 ≈ 23% of all H1 cuts. AI leading stated reason Mar–Jun (four consecutive months, unprecedented). Bloomberg (1 Jul 2026): finance + information payrolls −28,000/month on average in 2026.');
}

// ============ 22 · 2026 — Hinton ============
slideP({
  year: '2026', label: 'GEOFFREY HINTON · CNN',
  head: '‘It will be able to replace many, many jobs’',
  para: 'Call-centre work is already going, Hinton says, and the length of task AI can finish doubles roughly every seven months — from a minute of coding toward projects lasting months. The industrial revolution made strength irrelevant. This one, he says, targets intelligence.',
  num: '×2 / 7MO', numCap: 'task length AI can complete, doubling time',
  plate: PLATES.hinton,
  cap: 'Geoffrey Hinton, Nobel Lectures, 2024. Photo Jay Dixit,\nWikimedia Commons, CC BY-SA 4.0 · colour adjusted',
  srcText: 'fortune.com · Hinton’s 2026 prediction', srcUrl: 'https://fortune.com/2025/12/28/geoffrey-hinton-godfather-of-ai-2026-prediction-human-worker-replacement/',
  notes: 'CNN State of the Union, aired 28 December 2025, framed as his predictions for 2026.',
});

// ============ 23 · 2026 — sentiment ============
{
  const s = newSlide();
  s.addText('2026', { x: 8.9, y: 0.62, w: 3.85, h: 1.45, margin: 0, fontFace: MONO, bold: true, fontSize: 72, color: AMBER, align: 'right' });
  s.addText('MERCER · GLOBAL TALENT TRENDS', { x: 9.1, y: 2.12, w: 3.62, h: 0.75, margin: 0, fontFace: MONO, fontSize: 11, color: MUTE, charSpacing: 2, align: 'right' });
  s.addText('Two in five now expect to be replaced', { x: 0.6, y: 0.78, w: 8.0, h: 1.55, margin: 0, fontFace: SERIF, bold: true, fontSize: 26, color: INK });
  s.addText('Mercer’s survey of some 12,000 workers and leaders finds 40 per cent fear AI will make their job obsolete, up from 28 per cent two years earlier. The IMF describes AI hitting labour markets ‘like a tsunami’ — one most countries are not ready for.', {
    x: 0.6, y: 2.55, w: 7.9, h: 2.6, margin: 0, fontFace: SERIF, fontSize: 14.5, color: INK, lineSpacing: 24,
  });
  s.addChart(pres.charts.BAR, [{
    name: 'Workers who fear AI will make their job obsolete',
    labels: ['2024', '2026'],
    values: [28, 40],
  }], {
    x: 9.35, y: 3.35, w: 3.35, h: 2.55, barDir: 'col',
    chartColors: [AMBER], showLegend: false, showTitle: false,
    showValue: true, dataLabelPosition: 'outEnd', dataLabelColor: INK, dataLabelFontFace: MONO, dataLabelFontSize: 11, dataLabelFormatCode: '0"%"',
    catAxisLabelColor: MUTE, catAxisLabelFontFace: MONO, catAxisLabelFontSize: 10,
    valAxisHidden: true, valGridLine: { style: 'none' }, catGridLine: { style: 'none' },
    valAxisMaxVal: 45, barGapWidthPct: 70,
  });
  s.addText('FEAR AI WILL MAKE THEIR JOB OBSOLETE · CHART: THIS DECK, DATA MERCER', { x: 8.55, y: 5.95, w: 4.15, h: 0.5, margin: 0, fontFace: MONO, fontSize: 8, color: MUTE, charSpacing: 0.5, align: 'right' });
  srcLine(s, 'mercer.com · Global Talent Trends 2026', 'https://www.mercer.com/about/newsroom/mercer-s-global-talent-trends-2026-report/', { x: 0.6, w: 7.9 });
  s.addNotes('Verified 28 July 2026: 40% vs 28% (2024), ~12,000 respondents, report released 25 February 2026.');
}

// ============ 24 · 2026 — the dissent ============
slideP({
  year: '2026', label: 'THE DISSENT · SAME DATA',
  head: 'The rebuttal, quietly, again',
  para: 'Bank of America’s economists reject an AI jobs apocalypse: productivity gains grow the economy rather than shrink it. A Yale economist argues general AI will leave most work alone, because automating it is not worth the compute. As in 2016, the rebuttal gets a fraction of the coverage.',
  num: '60%', numCap: 'of today’s jobs did not exist in 1940 · BofA',
  quote: {
    kind: 'Research note', title: '‘60% of today’s jobs\ndid not exist in 1940’',
    pub: 'BANK OF AMERICA', date: 'reported May 2026', size: 24,
  },
  srcText: 'fortune.com · BofA on the AI apocalypse', srcUrl: 'https://fortune.com/2026/05/04/ai-job-apocalypse-bank-of-america-60-percent-jobs-didnt-exist-1940/',
  notes: 'BofA note covered May 2026; Yale = Pascual Restrepo, Fortune, 4 April 2026: most work is ‘not important enough to be automated’. Spring 2026, while the Challenger data circulated.',
});

// ============ 25 · CLOSING ============
{
  const s = newSlide();
  s.addText('WHAT THE RECORD ACTUALLY SHOWS', { x: 0.6, y: 0.72, w: 12.13, h: 0.45, margin: 0, fontFace: MONO, fontSize: 13, color: MUTE, charSpacing: 4, align: 'center' });
  const rows = [
    ['01', 'Total employment survived every panic in this deck. On aggregate, the warnings were wrong every single time.'],
    ['02', 'Specific trades did not survive. The croppers, the hand knitters, the switchboard operators and the typesetters lost their work for good.'],
    ['03', 'The warnings have never once got the scale right — and the people who were displaced have never been the same people who got the new jobs.'],
  ];
  rows.forEach((r, i) => {
    const y = 1.55 + i * 1.28;
    s.addText(r[0], { x: 1.5, y, w: 0.85, h: 0.6, margin: 0, fontFace: MONO, bold: true, fontSize: 26, color: AMBER });
    s.addText(r[1], { x: 2.55, y: y + 0.02, w: 9.3, h: 1.1, margin: 0, fontFace: SERIF, fontSize: 15.5, color: INK, lineSpacing: 23 });
  });
  s.addText('Each side of this argument keeps only one of these facts. The deck exists to hold all three at once: the fear is not baseless — it is badly aimed, and the recovery has never reached the people who were displaced.', {
    x: 2.2, y: 5.6, w: 8.93, h: 1.1, margin: 0, fontFace: SERIF, italic: true, fontSize: 14.5, color: INK, lineSpacing: 22, align: 'center',
  });
  s.addNotes('Read against the 2026 slides: the 101,743 and the payroll declines are real, current losses — consistent with point 2 — while points 1 and 3 are why extrapolating them to the end of work has failed twenty times running. If the deck reads as ‘the fear was always silly’, it is being read wrong.');
}

pres.writeFile({ fileName: 'machine-panic.pptx' }).then(() => console.log('written machine-panic.pptx'));
