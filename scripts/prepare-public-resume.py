"""Redact the private contact row and replace it with public contact links.

Usage: python prepare-public-resume.py INPUT.pdf OUTPUT.pdf
Requires PyMuPDF. The source is never changed. Inspect rendered pages after use.
"""
import re
import sys
from pathlib import Path

import pymupdf as fitz

source, destination = map(Path, sys.argv[1:3])
if source.resolve() == destination.resolve():
    raise ValueError('Keep the private source separate from the public output.')
doc = fitz.open(source)
phone = re.compile(r'\+91[\s\d-]{10,}')
first = doc[0]
rows = [line for block in first.get_text('dict')['blocks'] if 'lines' in block for line in block['lines']]
contact = next(line for line in rows if phone.search(''.join(span['text'] for span in line['spans'])))
box = fitz.Rect(contact['bbox'])
# Remove the entire original contact row from the content stream, not a visual cover.
first.add_redact_annot(box + (-1, -1, 1, 1), fill=(1, 1, 1))
first.apply_redactions()
parts = [
    ('kuldipkumarsah112@gmail.com', 'mailto:kuldipkumarsah112@gmail.com'),
    ('linkedin.com/in/kuldip-kumar-sah', 'https://linkedin.com/in/kuldip-kumar-sah'),
    ('github.com/kuldip11', 'https://github.com/kuldip11'),
    ('Portfolio', ''),
]
# Preserve the source's portfolio destination rather than guessing its host.
original = fitz.open(source)
for link in original[0].get_links():
    if link.get('uri') and link['from'].x0 > 470 and link['from'].y0 < 90:
        parts[-1] = ('Portfolio', link['uri'])
original.close()
if not parts[-1][1]:
    raise ValueError('Portfolio link not found in source resume.')
font, size = 'helv', 8.6
separator = '  |  '
text = separator.join(label for label, _ in parts)
width = fitz.get_text_length(text, fontname=font, fontsize=size)
x = (first.rect.width - width) / 2
y = box.y1 - 1.5
first.insert_text((x, y), text, fontname=font, fontsize=size, color=(0, 0, 0))
for label, uri in parts:
    label_width = fitz.get_text_length(label, fontname=font, fontsize=size)
    first.insert_link({'kind': fitz.LINK_URI, 'from': fitz.Rect(x, y - size, x + label_width, y + 2), 'uri': uri})
    x += label_width + fitz.get_text_length(separator, fontname=font, fontsize=size)
for page in doc:
    for link in page.get_links():
        if link.get('uri', '').startswith('tel:'):
            page.delete_link(link)
    if phone.search(page.get_text()):
        raise ValueError('Phone number remains in public PDF.')
doc.set_metadata({key: re.sub(phone, '', value or '') for key, value in doc.metadata.items()})
# A full rewrite removes redacted strings from previous revisions and unused objects.
doc.save(destination, garbage=4, deflate=True, clean=True)
doc.close()
with fitz.open(destination) as reviewed:
    assert not any(phone.search(page.get_text()) for page in reviewed)
    for index, page in enumerate(reviewed):
        page.get_pixmap(matrix=fitz.Matrix(1.3, 1.3)).save(f'/tmp/portfolio-resume-page-{index + 1}.png')
print('Prepared phone-free public resume and page previews.')
