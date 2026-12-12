"""Refresh the static Open Graph previews using the actual project layouts."""
import os
from playwright.sync_api import sync_playwright
from browser import root, variants, stories, Quiet, ThreadingHTTPServer, Thread, partial

styles = """
  .selector,.pages,.toggle,#menu,.back,.study-body,.study-head .links,.study-head .lead,.next,footer,
  .gallery-title,.reel,.controls,.rail-links,.legend .btn,.hello .links,.book-title .btn,.ridge .btn{display:none!important}
  .hello,.desk-intro,.ridge .wrap {min-height:630px; padding-block:0}
  .book-title p {margin-bottom:0}
  .mast {display:none}
  .case .mast {position:absolute; display:block; top:25px; width:100%}
  .study {padding:0}
  .study-head {height:630px; padding-block:100px 0}
  .study-head h1 {font-size:76px}
  .study-head .kind {font-size:22px}
  .ridge-bottom {position:absolute; right:40px; bottom:35px}
  .galerie .mast {display:block}
  .galerie .gallery {padding:40px 0}
  .galerie .legend p {font-size:20px}
  .galerie .avatar {width:160px;height:160px}
  .galerie .mast-in {justify-content:center}
  .galerie .art {min-height:380px}
"""
if __name__ == '__main__':
    out = root / 'assets/img'
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=root / "_site"))
    Thread(target=server.serve_forever, daemon=True).start()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
        page = browser.new_page(viewport={'width':1200,'height':630},reduced_motion="reduce")
        for path, key in zip((*variants,*stories[1:]), ['podpis','hrebeny','zapisnik','galerie','kudy','ctu','nebe','atlas']):
            print(key,flush=True)
            page.goto(f'http://127.0.0.1:{server.server_port}/{path}')
            page.add_style_tag(content=styles)
            page.evaluate("document.fonts.ready")
            page.evaluate("async ()=>{await Promise.all([...document.images].filter(el=>el.getBoundingClientRect().width).map(el=>{el.loading='eager';return el.decode()}))}")
            page.screenshot(path=out / (key+'-share.jpg'),quality=87)
        browser.close()
    server.shutdown()
