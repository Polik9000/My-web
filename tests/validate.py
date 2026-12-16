"""Validate all generated pages without third-party packages."""
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import os
import struct
from urllib.parse import urlparse
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1] / '_site'
SITE = os.getenv('SITE_URL', 'https://tobiasotta.cz').rstrip('/') + '/'
LOCALES = {'cs': 'cs_CZ', 'en': 'en_GB'}


def check_image(image):
    data = image.read_bytes()
    assert data.startswith(b'\xff\xd8') and data.endswith(b'\xff\xd9'), image
    # In a baseline or progressive JPEG, SOF holds the actual image dimensions.
    start = re.search(rb'\xff[\xc0\xc2]..\x08', data, re.S)
    assert start and struct.unpack_from('>HH', data, start.end()) == (630, 1200), image



class Check(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.ids = set()
        self.references = []
        self.seen = {}
        self.metadata = {}
        self.canonical = None
        self.alternates = {}
        self.switch = None
        self.icon = None
        self.lang = 'en' if path.relative_to(ROOT).parts[0] == 'en' else 'cs'
        self.schema = False

    def handle_starttag(self, tag, attrs):
        self.seen[tag] = self.seen.get(tag, 0) + 1
        a = dict(attrs)
        if 'id' in a:
            assert a['id'] not in self.ids, (self.path, a['id'])
            self.ids.add(a['id'])
        if tag == 'img':
            assert all(k in a for k in ('alt','width','height','src')), a
        if tag == 'html':
            assert a.get('lang') == self.lang
        if tag == 'meta':
            self.metadata[a.get('property', a.get('name'))] = a.get('content')
        if a.get('rel') == 'canonical':
            self.canonical = a['href']
        if a.get('rel') == 'alternate':
            assert a['hreflang'] not in self.alternates
            self.alternates[a['hreflang']] = a['href']
        if tag == 'a' and 'hreflang' in a:
            self.switch = (a['hreflang'], a['href'])
        if a.get('rel') == 'icon':
            self.icon = a['href']
        if tag == 'script' and a.get('type') == 'application/ld+json':
            self.schema = True
        for key in ('href','src','srcset'):
            if key in a:
                self.references.append(a[key])
        for attribute in ['aria-controls', 'aria-labelledby', 'for']:
            for target in a.get(attribute,'').split():
                self.references.append('#' + target)

    def handle_endtag(self, tag):
        if tag == 'script':
            self.schema = False

    def handle_data(self, data):
        if self.schema:
            profile = json.loads(data)
            assert profile['inLanguage'] == self.lang and profile['url'] == self.canonical
            assert profile['mainEntity']['name'] == 'Tobiáš Otta'
            assert profile['mainEntity']['image'] == SITE + 'assets/img/tobias.webp'


previews = set()
pages = {}
redirects = {}
for path in ROOT.rglob('*.html'):
    check = Check(path)
    check.feed(path.read_text(encoding="utf-8"))
    check.close()
    if path.relative_to(ROOT).parts[0] == 'hrebeny':
        assert check.metadata.get('robots') == 'noindex,follow'
        redirects[path] = check
        continue
    assert all(check.seen.get(k) == 1 for k in ('h1', 'title', 'main', 'footer')), path
    assert {'main', 'top', 'kontakt', 'menu'} <= check.ids
    assert 'choices' not in check.ids
    assert 'robots' not in check.metadata
    assert check.canonical.startswith('https://') and check.canonical == check.metadata['og:url']
    assert all(check.metadata.get(k) for k in ('description','og:image','og:url','og:title','og:description','twitter:card'))
    language = check.lang
    other = 'en' if language == 'cs' else 'cs'
    route = path.relative_to(ROOT).as_posix().removesuffix('index.html')
    slug = route.removeprefix('en/')
    assert check.canonical == SITE + route
    assert check.alternates == {'cs': SITE+slug, 'en': SITE+'en/'+slug, 'x-default': SITE+slug}
    target_lang, href = check.switch
    assert target_lang == other
    assert (path.parent / href).resolve() == (ROOT / ('en/' if other == 'en' else '') / slug).resolve()
    assert (path.parent / check.icon).resolve() == ROOT / 'assets/favicon.svg'
    tags = check.metadata
    assert tags['og:locale'] == LOCALES[language] and tags['og:locale:alternate'] == LOCALES[other]
    assert tags['og:description'] == tags['description'] == tags['twitter:description']
    assert tags['twitter:card'] == 'summary_large_image' and tags['twitter:title'] == tags['og:title']
    assert tags['og:image:alt'] == tags['twitter:image:alt'] == tags['og:title']
    assert (tags['og:image:width'], tags['og:image:height']) == ('1200', '630')
    image = tags['og:image']
    assert image.startswith(SITE+'assets/img/') and image == tags['twitter:image']
    assert image.endswith('-en-share.jpg') == (language == 'en')
    preview = ROOT / image.removeprefix(SITE)
    check_image(preview)
    previews.add(preview)
    pages[path] = check

old = {'index.html','kudy-jsem-mel-bezet/index.html','ctu-ve-meste/index.html',
       'nebe-peklo-raj/index.html','world-through-their-eyes/index.html'}
current = old | {'collatz/index.html','integer-complexity-lab/index.html'}
assert {p.relative_to(ROOT).as_posix() for p in pages} == current | {'en/' + p for p in current}
assert {p.relative_to(ROOT).as_posix() for p in redirects} == {'hrebeny/' + p for p in old}
for path, page in redirects.items():
    destination = ROOT / path.relative_to(ROOT / 'hrebeny')
    assert page.canonical == pages[destination].canonical
    assert page.seen.get('a') == 1 and len(page.references) == 2
    assert (path.parent / page.references[-1] / 'index.html').resolve() == destination
assert {p.name for p in (ROOT / 'assets').glob('*.css')} == {'hrebeny.css'}
assert len(previews) == 14 and previews == set((ROOT / 'assets/img').glob('*-share.jpg'))
for path, page in pages.items():
    for ref in page.references:
        url = urlparse(ref)
        if url.scheme:
            assert url.scheme == 'https' or ref == 'mailto:tobiasotta@seznam.cz', ref
            continue
        assert not url.netloc and not url.path.startswith('/'), ref
        target = (path.parent / url.path).resolve() if url.path else path
        if target.is_dir():
            target /= 'index.html'
        assert target.is_relative_to(ROOT) and target.is_file(), (path, ref)
        if url.fragment:
            assert url.fragment in pages[target].ids, (path, ref)
for css in ROOT.rglob('*.css'):
    for match in re.findall(r'url\("([^"]+)"\)', css.read_text()):
        assert (css.parent / match).is_file(), match
for svg in ROOT.rglob('*.svg'):
    ET.parse(svg)
records = ET.parse(ROOT / 'sitemap.xml').getroot()
index = {p.canonical: p.alternates for p in pages.values()}
assert len(records) == len(index)
for record in records:
    url = record.findtext('{*}loc')
    languages = {a.attrib['hreflang']: a.attrib['href'] for a in record.findall('{http://www.w3.org/1999/xhtml}link')}
    assert languages == index.pop(url), url
assert not index
print(f'{len(pages)} pages, {len(redirects)} redirects, {len(previews)} previews, internal links, assets, SVG, sitemap, languages and metadata OK')
