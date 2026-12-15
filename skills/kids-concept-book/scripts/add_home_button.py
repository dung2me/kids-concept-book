"""Add the way back to the playground picker to a book playground's pages (home-screen web app only).

Shelf page (index.html, no "📚 책 고르기" link): "🚪 책장 나가기" at the top.
Book page (has the a[href="./"] "📚 책 고르기" link): "🏝️ 놀이터로" cloned from that link, right after it.
Shown only when the page runs as a home-screen web app (iPhone: Safari > Add to Home Screen), which has no back
button. A normal browser tab has its own; the Android app injects the same buttons itself (MainActivity NAV_JS),
and both use id="pgHome" so they never double up.
Idempotent: a page with v2 is left alone, a v1 block (shelf only, 2026-12-01) is replaced.
The same snippet is in the kids-concept-book skill templates (template-index.html, template-book.html).

Usage: py -3.13 -I -X utf8 scripts/add_home_button.py <page.html> [...]
"""
import re
import sys
from pathlib import Path

MARK = '<!-- playground-home v2 -->'
V1 = re.compile(r'<!-- playground-home v1 -->\s*<script>.*?</script>\s*', re.S)
SNIPPET = MARK + '''
<script>
(function () {
  var app = window.navigator.standalone === true ||
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  if (!app || document.getElementById('pgHome')) return;
  var b = document.querySelector('a[href="./"]'), a;
  if (b) { a = b.cloneNode(false); a.style.marginLeft = '8px'; }
  else {
    a = document.createElement('a');
    a.style.cssText = 'display:inline-block;align-self:flex-start;margin:0 0 14px;padding:8px 18px;' +
      'border-radius:999px;background:#fff;color:#23324a;text-decoration:none;font-size:18px;' +
      'box-shadow:0 4px 0 rgba(0,0,0,.1)';
  }
  a.id = 'pgHome';
  a.href = 'https://dung2me.github.io/playground/';
  a.textContent = b ? '\U0001F3DD\uFE0F 놀이터로' : '\U0001F6AA 책장 나가기';
  a.setAttribute('aria-label', '놀이터 고르기로 돌아가기');
  if (b) b.parentNode.insertBefore(a, b.nextSibling);
  else document.body.insertBefore(a, document.body.firstChild);
})();
</script>
'''


def add(page: Path) -> str:
    html = page.read_text(encoding='utf-8')
    if MARK in html:
        return 'skip (already has v2)'
    html, n = V1.subn('', html)
    i = html.lower().rfind('</body>')
    if i < 0:
        raise SystemExit('no </body> in %s' % page)
    page.write_text(html[:i] + SNIPPET + html[i:], encoding='utf-8', newline='')
    return 'replaced v1' if n else 'added'


if __name__ == '__main__':
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    for arg in sys.argv[1:]:
        print('%s: %s' % (arg, add(Path(arg))))
