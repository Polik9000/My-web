"""Validate all generated pages without third-party packages."""
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.parse import urlparse
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1] / '_site'


class Check(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.ids = set()
        self.references = []
        self.seen = {}
        self.metadata = {}
        self.canonical = None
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
            assert a.get('lang') == 'cs'
        if tag == 'meta':
            self.metadata[a.get('property', a.get('name'))] = a.get('content')
        if a.get('rel') == 'canonical':
            self.canonical = a['href']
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
            json.loads(data)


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
    image = check.metadata['og:image']
    assert image.startswith('https://') and (ROOT / 'assets/img' / image.rsplit('/',1)[1]).is_file(), image
    pages[path] = check

expected = {'index.html','kudy-jsem-mel-bezet/index.html','ctu-ve-meste/index.html',
            'nebe-peklo-raj/index.html','world-through-their-eyes/index.html'}
assert {p.relative_to(ROOT).as_posix() for p in pages} == expected
assert {p.relative_to(ROOT).as_posix() for p in redirects} == {'hrebeny/' + p for p in expected}
for path, page in redirects.items():
    destination = ROOT / path.relative_to(ROOT / 'hrebeny')
    assert page.canonical == pages[destination].canonical
    assert page.seen.get('a') == 1 and len(page.references) == 2
    assert (path.parent / page.references[-1] / 'index.html').resolve() == destination
assert {p.name for p in (ROOT / 'assets').glob('*.css')} == {'hrebeny.css'}
assert len(list((ROOT / 'assets/img').glob('*-share.jpg'))) == 5
for path, page in pages.items():
    for ref in page.references:
        if ref == 'data:,':
            continue
        url = urlparse(ref)
        if url.scheme:
            assert url.scheme in ('https', 'mailto'), ref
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
urls = {elem.text for elem in ET.parse(ROOT / 'sitemap.xml').iterfind('.//{*}loc')}
assert len(urls) == 5 and urls == {p.canonical for p in pages.values()}
print(f'{len(pages)} pages, {len(redirects)} redirects, internal destinations, local assets, SVG, sitemap and metadata OK')
