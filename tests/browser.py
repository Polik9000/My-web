"""Optional browser regression suite. Run after building. See README."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
variants = ("", "hrebeny/", "zapisnik/", "galerie/")
stories = ("", "kudy-jsem-mel-bezet/", "ctu-ve-meste/", "nebe-peklo-raj/", "world-through-their-eyes/")
errors = []


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


def visit(page, route, width, height=800):
    page.set_viewport_size(dict(width=width, height=height))
    page.goto(base + route, wait_until="load")
    page.evaluate("document.fonts.ready")


def check_layout(page, route, width):
    page.set_viewport_size(dict(width=width, height=800))
    page.evaluate("document.fonts.ready")
    # Let the responsive navigation settle after changing the media query.
    if page.locator('.selector.enabled').count():
        page.wait_for_function("document.querySelector('.toggle').hidden === (innerWidth > 860)")
    overflow = page.evaluate("""() => {
      const bad = Array.from(document.querySelectorAll('p,h1,h2,h3,.mast-in,.events,.selector-toggle,.legend,.math,.links,.mail,#menu,.plot,summary,.reel,.races a'))
        .filter(el => el.clientWidth && el.scrollWidth > el.clientWidth + 2)
        .map(el => [el.className || el.localName, el.scrollWidth - el.clientWidth]);
      if(document.documentElement.scrollWidth>innerWidth) bad.push(['document',document.documentElement.scrollWidth-innerWidth]);
      const brand = document.querySelector('.brand').getBoundingClientRect();
      const picker = document.querySelector('.selector-toggle').getBoundingClientRect();
      if (picker.width && brand.right > picker.left && picker.top < brand.bottom && picker.bottom > brand.top)
        bad.push(['switcher overlaps name', brand.right - picker.left]);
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


def exercise(page, route, index):
    visit(page, route, 390, 844)
    page.locator(".selector-toggle").click()
    assert page.locator("#choices").is_visible()
    box = page.locator('#choices').bounding_box()
    assert box['x'] >= 0 and box['x']+box['width'] <= 390
    page.keyboard.press('Escape')
    assert page.locator("#choices").is_hidden()
    page.locator(".toggle").click()
    assert page.locator("#menu").is_visible()
    page.keyboard.press("Escape")
    assert page.locator("#menu").is_hidden()
    page.locator(".toggle").click()
    page.locator('#menu a[href="#sport"]').click()
    assert page.url.endswith("#sport")
    assert page.locator("#menu").is_hidden()
    assert page.locator('.sport').bounding_box()['y'] < 100
    if page.locator("#choices").is_hidden():
        page.locator('.selector-toggle').click()
    page.locator('#choices a').nth((index+1) % 4).click()
    page.wait_for_url(base + variants[(index+1) % 4] + '#sport')
    visit(page, route, 1280)
    for n, result in [(1, '0 kroků'), (2,'1 krok'), (6,'8 kroků'), (27,'111 kroků'),(9999,'91 kroků')]:
        page.fill('#seed',str(n))
        page.locator('#sequence button').click()
        text = page.locator("output").inner_text()
        assert result in text, text
    page.fill('#seed','0')
    assert not page.locator('#seed').evaluate('el=>el.validity.valid')
    for item in page.locator(".other summary").all():
        item.click()
        assert item.locator('..').get_attribute('open') is not None
        item.click()
    visit(page, route + stories[1], 390)
    if page.locator("#choices").is_hidden():
        page.locator('.selector-toggle').click()
    page.locator("#choices a").nth((index+1) % 4).click()
    page.wait_for_url(base + variants[(index+1) % 4] + stories[1])
    page.locator('.next').click()
    page.wait_for_url(base + variants[(index+1) % 4] + stories[2])
    if route == "zapisnik/":
        visit(page, route, 360)
        assert page.locator(".print").is_visible()
        assert page.locator(".fold").is_hidden()
        assert page.locator(".paper:visible").count() == 4
        page.locator(".paper.kudy").click()
        page.wait_for_url(base + route + stories[1])
    if route == "galerie/":
        visit(page, route, 390, 844)
        assert page.locator(".reel").is_hidden() and page.locator(".controls").is_hidden()
        assert page.locator(".slide:visible .poster").count() == 4
        # A poster and its caption must both open the same story, including
        # those that would be hidden by the desktop slideshow.
        for key, story in [("ctu", 2), ("kudy", 1), ("atlas", 4), ("nebe", 3)]:
            target = ".legend" if story % 2 else ".art"
            page.locator(f"#slide-{key} {target}").click()
            page.wait_for_url(base + route + stories[story])
            page.go_back()
            assert page.locator(".slide:visible").count() == 4
        page.set_viewport_size(dict(width=1280, height=800))
        page.locator(".reel").wait_for()
        assert page.locator(".slide:visible").count() == 1
        page.locator('[data-step="-1"]').click()
        assert page.locator('#slide-nebe').is_visible()
        page.keyboard.press('ArrowRight')
        assert page.locator('#slide-ctu').is_visible()
        page.locator('.reel button').nth(1).click()
        page.locator('.slide:visible .btn').click()
        page.wait_for_url(base + route + stories[1])
        page.go_back()
        assert page.locator('#slide-kudy').is_visible()
        page.set_viewport_size(dict(width=860, height=820))
        page.locator(".reel").wait_for(state="hidden")
        assert page.locator(".slide:visible").count() == 4
        page.set_viewport_size(dict(width=861, height=820))
        page.locator(".reel").wait_for()
        assert page.locator('#slide-kudy').is_visible()


if __name__ == '__main__':
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=root / "_site"))
    Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
        print("Chromium",browser.version, flush=True)
        page = browser.new_page(reduced_motion="reduce")
        page.set_default_timeout(4000)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('response', lambda r: errors.append((r.status,r.url)) if r.status >= 400 else None)
        for i, variant in enumerate(variants):
            for case in stories:
                path = variant + case
                visit(page, path, 1440)
                for w in [1440,1280,1151,1024,900,861,860,768,701,700,680,601,600,430,390,360,320]:
                    check_layout(page, path, w)
                    if os.getenv('AXE_JS') and w in [1440,390]:
                        check_axe(page, path, w)
            print(variant or 'root', 'layout done', len(errors), flush=True)
            exercise(page, variant, i)
        print("Interactions done",flush=True)
        page.close()
        page = browser.new_page(java_script_enabled=False)
        for variant in variants:
            visit(page, variant, 360)
            for path in stories[1:]:
                assert any(a.is_visible() for a in page.locator(f'a[href="{path}"]').all())
            assert page.locator('#menu').is_visible()
            check_layout(page, variant, 360)
        print("No-script tests done",flush=True)
        browser.close()
    server.shutdown()
    for entry in errors:
        print(entry)
    assert not errors, len(errors)
    print("All layouts, actions and fallback checks passed.")
