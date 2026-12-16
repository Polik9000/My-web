"""Optional browser regression suite. Run after building. See README."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
stories = ("", "kudy-jsem-mel-bezet/", "ctu-ve-meste/", "nebe-peklo-raj/", "world-through-their-eyes/",
           "collatz/", "integer-complexity-lab/")
editions = ("", "en/")
widths = (1440,1280,1200,1199,1024,971,970,900,861,860,768,681,680,641,640,601,600,430,390,360,320)
errors = []


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


def visit(page, route, width, height=800):
    page.set_viewport_size(dict(width=width, height=height))
    page.goto(base + route, wait_until="load")
    page.evaluate("document.fonts.ready")


def check_layout(page, route, width, scripts=True):
    page.set_viewport_size(dict(width=width, height=800))
    page.evaluate("document.fonts.ready")
    # Let the responsive navigation settle after changing the media query.
    if scripts:
        page.wait_for_function("document.querySelector('.toggle').hidden === (innerWidth > 860)")
    overflow = page.evaluate("""() => {
      const bad = Array.from(document.querySelectorAll('p,h1,h2,h3,.mast-in,.languages,.bounds,.events,.math,.links,.mail,#menu,.plot,summary,.races a'))
        .filter(el => el.clientWidth && el.scrollWidth > el.clientWidth + 2)
        .map(el => [el.className || el.localName, el.scrollWidth - el.clientWidth]);
      if(document.documentElement.scrollWidth>innerWidth) bad.push(['document',document.documentElement.scrollWidth-innerWidth]);
      const brand = document.querySelector('.brand').getBoundingClientRect();
      const nav = document.querySelector(innerWidth <= 860 ? '.toggle' : '#menu').getBoundingClientRect();
      if (nav.width && brand.right > nav.left && nav.top < brand.bottom)
        bad.push(['menu overlaps name', brand.right - nav.left]);
      const lang = document.querySelector('.languages').getBoundingClientRect();
      if (brand.right > lang.left || (nav.width && lang.right > nav.left && nav.top < lang.bottom))
        bad.push(['language overlaps navigation']);
      return bad;
    }""")
    if overflow:
        errors.append((route, width, overflow))


def check_axe(page, route, width):
    page.add_script_tag(path=os.environ['AXE_JS'])
    findings = page.evaluate("""async () => {
      const report = await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}});
      return report.violations.map(v => [v.id,v.nodes.slice(0,4).map(n=> [n.target,n.failureSummary])])
    }""")
    if findings:
        errors.append((route, width, findings))


def exercise(page, prefix):
    visit(page, prefix, 390, 844)
    page.locator(".toggle").click()
    assert page.locator("#menu").is_visible()
    page.keyboard.press("Escape")
    assert page.locator("#menu").is_hidden()
    page.locator(".toggle").click()
    page.locator('#menu a[href="#sport"]').click()
    assert page.url.endswith("#sport")
    assert page.locator("#menu").is_hidden()
    assert page.locator('.sport').bounding_box()['y'] < 100
    page.locator('.languages a').click()
    page.wait_for_url(base + ('' if prefix else 'en/') + '#sport')
    visit(page, prefix, 1280)
    for n, steps, word in [(1,0,'kroků'),(2,1,'krok'),(6,8,'kroků'),(27,111,'kroků'),(9999,91,'kroků'),(4,2,'kroky')]:
        unit = ('step' if steps == 1 else 'steps') if prefix else word
        result = f'{steps} {unit}'
        page.fill('#seed',str(n))
        page.locator('#sequence button').click()
        text = page.locator("output").inner_text()
        assert result in text, text
        if n == 27:
            assert ('9,232' if prefix else '9\u00a0232') in text
        assert len(page.locator('.sequence-detail p').text_content().split(' → ')) == steps+1
    page.fill('#seed','0')
    assert not page.locator('#seed').evaluate('el=>el.validity.valid')
    for item in page.locator(".other summary").all():
        item.click()
        assert item.locator('..').get_attribute('open') is not None
        item.click()
    visit(page, prefix, 360)
    for project in stories[1:]:
        assert page.locator(f'main a[href="{project}"]').first.is_visible()
    assert page.locator('.ridge img').get_attribute('src').endswith('beskydy.webp')
    assert page.locator('img[src$="tobias.webp"]').count() == 1
    portrait = page.locator('#o-mne img')
    assert portrait.get_attribute('src').endswith('tobias.webp')
    portrait.scroll_into_view_if_needed()
    portrait.evaluate('img => img.decode()')
    assert portrait.evaluate('img => img.naturalWidth === 720 && img.naturalHeight === 1282')
    frame = page.locator('#o-mne figure').bounding_box()
    assert frame['width'] > 0 and abs(frame['width'] - frame['height']) < 1
    page.locator('.story a').first.click()
    page.wait_for_url(base + prefix + stories[1])
    page.locator('.next').click()
    page.wait_for_url(base + prefix + stories[2])
    page.locator('.brand').click()
    page.wait_for_url(base + prefix)
    page.locator('.brand').click()
    page.wait_for_url(base + prefix + '#top')


def redirects(page, scripts=True):
    for path in stories[:5]:
        suffix = '?via=link#kontakt' if scripts else ''
        page.goto(base + 'hrebeny/' + path + suffix, wait_until='commit')
        page.wait_for_url(base + path + suffix)
        assert page.locator('#kontakt').is_visible()


if __name__ == '__main__':
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=root / "_site"))
    Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
        print("Chromium",browser.version, flush=True)
        page = browser.new_page(reduced_motion="reduce")
        page.set_default_timeout(8000)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('response', lambda r: errors.append((r.status,r.url)) if r.status >= 400 else None)
        for prefix in editions:
            for story in stories:
                path = prefix + story
                visit(page, path, 1440)
                assert page.locator('.brand').text_content() == 'Tobiáš Otta'
                assert page.locator('.brand > *, #choices').count() == 0
                assert page.locator('html').get_attribute('lang') == ('en' if prefix else 'cs')
                assert page.evaluate('''() => ['800 32px barlow-condensed', '400 16px dm-sans'].every(font =>
                    document.fonts.check(font,'Příliš žluťoučký kůň úpěl ďábelské ódy. Ř Č Š Ď Ť Ň Ě Ů Ž'))''')
                page.evaluate('''async () => Promise.all(Array.from(document.images, img=>{
                    img.loading='eager'
                    return img.decode()
                }))''')
                if story == 'world-through-their-eyes/':
                    assert page.locator('.study-head .btn').get_attribute('href') == 'https://polik9000.github.io/World-through-their-eyes/'
                if story == 'integer-complexity-lab/':
                    assert page.locator('tbody tr').count() == 8
                for w in widths:
                    check_layout(page, path, w)
                    if os.getenv('AXE_JS') and w in [1440,390]:
                        check_axe(page, path, w)
                page.locator('.languages a').click()
                page.wait_for_url(base + ('' if prefix else 'en/') + story)
                print(path or '/', 'checked', len(errors), 'errors', flush=True)
            exercise(page, prefix)
        redirects(page)
        print("Interactions done",flush=True)
        page.close()
        page = browser.new_page(java_script_enabled=False)
        page.set_default_timeout(6000)
        for prefix in editions:
            for story in stories:
                path = prefix + story
                visit(page, path, 360)
                assert page.locator('#menu').is_visible()
                assert page.locator('h1').is_visible()
                if not story:
                    for project in stories[1:]:
                        assert page.locator(f'main a[href="{project}"]').first.is_visible()
                    assert page.locator('output').is_visible()
                check_layout(page, path, 360, scripts=False)
                page.locator('.languages a').click()
                page.wait_for_url(base + ('' if prefix else 'en/') + story)
        redirects(page, scripts=False)
        print("No-script tests done",flush=True)
        browser.close()
    server.shutdown()
    for entry in errors:
        print(entry)
    assert not errors, len(errors)
    print("All layouts, actions and fallback checks passed.")
