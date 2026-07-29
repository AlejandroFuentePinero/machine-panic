#!/usr/bin/env python3
"""Download and process the deck's historical plates into assets/.

Every source is public domain or CC0. Run with `python3 fetch_plates.py`
(needs Pillow); build_deck.js reads the results out of assets/.

Two treatments:
  plate     - prints, posters, photographs. Kept positive, desaturated toward
              the deck's muted palette.
  microfilm - line art, handwriting, newsprint. Inverted, so they read as
              microfilm negatives and stay legible on a dark slide.
"""
import io
import os
import subprocess
import time
import urllib.parse

from PIL import Image, ImageEnhance, ImageOps

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets')
UA = 'machine-panic-deck/1.0 (slide research)'

COMMONS = 'https://commons.wikimedia.org/wiki/Special:FilePath/'

# The 1932 front page, cropped to the headline block via the Library of Congress
# IIIF service. Region is percent-of-page: x, y, width, height.
LOC_1932 = (
    'https://tile.loc.gov/image-services/iiif/'
    'service:ndnp:ohi:batch_ohi_buttercup_ver01:data:sn83045012:00340580515'
    ':1932061001:0415/pct:31.3,34.6,38.2,11.6/full/0/default.jpg'
)

# (url, output name, treatment, desaturation)
SOURCES = [
    (COMMONS + urllib.parse.quote("Lee's knitting frame.jpg") + '?width=1500',
     'plate_1589_stocking_frame.jpg', 'microfilm', 0),
    (COMMONS + 'Luddite.jpg?width=1500',
     'plate_1812_luddite.jpg', 'plate', 0.45),
    (COMMONS + urllib.parse.quote('An Original Portrait of Captain Swing (BM 1997,0928.30).jpg') + '?width=1500',
     'plate_1830_captain_swing.jpg', 'plate', 0.45),
    (COMMONS + 'Swingletter.jpg?width=1500',
     'plate_1830_swing_letter.jpg', 'microfilm', 0),
    (COMMONS + urllib.parse.quote('Paul Hardy - Mob burning a farm in Kent, 1830.jpg') + '?width=1500',
     'plate_1830_burning.jpg', 'plate', 0.45),
    (COMMONS + urllib.parse.quote('Capek play.jpg') + '?width=1500',
     'plate_1921_rur.jpg', 'plate', 0.15),
    (COMMONS + urllib.parse.quote('Boris Bilinski (1900-1948) Plakat für den Film Metropolis (1).jpg') + '?width=1500',
     'plate_1927_metropolis.jpg', 'plate', 0.30),
    (LOC_1932, 'plate_1932_headline.jpg', 'microfilm', 0),

    # Modern era. These are CC BY / CC BY-SA rather than public domain, so the
    # slide caption carries the photographer and the licence, and the colour
    # adjustment below counts as the change the licence asks us to declare.
    (COMMONS + urllib.parse.quote("In a Spitalfields silk weaver's shop two contrasting apprent Wellcome V0049196.jpg") + '?width=1400',
     'plate_1675_spitalfields.jpg', 'plate', 0.45),
    (COMMONS + urllib.parse.quote('D. Ricardo - engraved by W. Holl. LCCN90708977.jpg') + '?width=1400',
     'plate_1821_ricardo.jpg', 'plate', 0.45),
    (COMMONS + urllib.parse.quote('1930-06-11, El Sol, página 8 (cropped) Mr. Keynes, Bagaría.jpg') + '?width=1400',
     'plate_1930_keynes.jpg', 'microfilm', 0),
    (COMMONS + urllib.parse.quote('Lyndon B. Johnson 1964 Official White House Portrait (black and white).jpg') + '?width=1400',
     'plate_1964_lbj.jpg', 'plate', 0.25),
    (COMMONS + urllib.parse.quote('AI Protest Sign 2023 WGA Strike.jpg') + '?width=1400',
     'plate_2023_wga.jpg', 'plate', 0.35),
    (COMMONS + urllib.parse.quote('Dario Amodei in 2023.jpg') + '?width=1400',
     'plate_2025_amodei.jpg', 'plate', 0.45),
    (COMMONS + urllib.parse.quote('Geoffrey Hinton at the 2024 Nobel Lectures.jpg') + '?width=1400',
     'plate_2026_hinton.jpg', 'plate', 0.45),
]


def fetch(url):
    # curl rather than urllib: python.org builds on macOS often ship without a
    # CA bundle, and both hosts redirect and occasionally drop a connection.
    # Commons answers a fast burst with a rate-limit message in place of the
    # JPEG, which surfaces as UnidentifiedImageError — so back off and retry.
    for attempt in range(4):
        out = subprocess.run(
            ['curl', '-sSL', '--http1.1', '--retry', '4', '--retry-all-errors',
             '-m', '240', '-A', UA, url],
            check=True, stdout=subprocess.PIPE,
        ).stdout
        try:
            return Image.open(io.BytesIO(out)).convert('RGB')
        except Exception:
            if attempt == 3:
                raise RuntimeError(f'not an image after 4 tries: {url}\n{out[:200]!r}')
            time.sleep(10 * (attempt + 1))


def fit(im, maxdim=1500):
    w, h = im.size
    s = min(1.0, maxdim / max(w, h))
    return im if s == 1.0 else im.resize((round(w * s), round(h * s)), Image.LANCZOS)


def main():
    os.makedirs(OUT, exist_ok=True)
    for i, (url, name, mode, desat) in enumerate(SOURCES):
        if i:
            time.sleep(2)  # Commons rate-limits a fast burst and returns text, not JPEG
        im = fit(fetch(url))
        if mode == 'microfilm':
            im = ImageOps.invert(ImageOps.autocontrast(im.convert('L'), cutoff=1))
            im = ImageEnhance.Contrast(im).enhance(1.12).convert('RGB')
        else:
            im = ImageEnhance.Color(im).enhance(1 - desat)
            im = ImageEnhance.Contrast(im).enhance(1.08)
        im.save(os.path.join(OUT, name), 'JPEG', quality=88, optimize=True)
        print(f'{mode:9} {name} {im.size[0]}x{im.size[1]}')


if __name__ == '__main__':
    main()
