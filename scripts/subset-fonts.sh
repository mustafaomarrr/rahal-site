#!/bin/sh
# Rebuilds the served Graphik Arabic files in public/fonts from the full fonts in assets/fonts-full.
# Keeps Arabic and Kurdish letters (Arabic, Arabic Supplement, Arabic Extended-A), basic Latin and Latin-1
# (accented place names), common punctuation, arrows and currency signs. Presentation-form code points are
# dropped from the character map; Arabic shaping still works because the layout tables keep every joined form.
# Needs fontTools (pip install fonttools brotli).
set -e
U="U+0000-00FF,U+0131,U+011E-011F,U+0130,U+015E-015F,U+0152-0153,U+0600-06FF,U+0750-077F,U+08A0-08FF,U+200C-206F,U+20AC,U+20B9,U+2190-2193,U+2212,U+2248,U+25CC"
for w in Regular Medium Bold; do
  pyftsubset "assets/fonts-full/GraphikArabic-$w.woff2" --unicodes="$U" --layout-features='*' \
    --flavor=woff2 --output-file="public/fonts/GraphikArabic-$w.woff2"
done
