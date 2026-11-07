"""Preserve the owner's Framer case-study layouts as standalone local HTML/CSS.

Inputs are downloaded public HTML in source/framer/. Run only when intentionally
refreshing a study; the generated files are editable, tracked project sources.
"""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from html import escape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen
import json
import re

ROOT = Path(__file__).resolve().parent.parent
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'}

class Node:
    def __init__(self, tag='', attrs=()):
        self.tag, self.attrs, self.children = tag, dict(attrs), []

class Document(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=True)
        self.root = Node()
        self.stack = [self.root]
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs)
        self.stack[-1].children.append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        for index in range(len(self.stack) - 1, 0, -1):
            if self.stack[index].tag == tag:
                self.stack = self.stack[:index]
                break

    def handle_data(self, data):
        self.stack[-1].children.append(data)

def walk(node):
    if isinstance(node, Node):
        yield node
        for child in node.children:
            yield from walk(child)

assets = {}
def local_asset(url):
    url = url.strip('"\' ')
    if not url.startswith('https://'):
        return url
    if urlparse(url).hostname not in {'framerusercontent.com', 'fonts.gstatic.com'}:
        raise ValueError('Unexpected asset host: ' + url)
    suffix = Path(urlparse(url).path).suffix or '.bin'
    name = sha256(url.encode()).hexdigest()[:18] + suffix
    assets[url] = name
    return '__ROOT__assets/cases/' + name

def rewrite_css(css):
    # Embedded SVG data URLs contain parentheses and must remain byte-for-byte intact.
    return re.sub(r'url\((["\']?)(https://[^"\')\s]+)\1\)', lambda match: 'url("' + local_asset(match[2]) + '")', css)

def local_link(href, slug):
    if not href or href.startswith('#'):
        return href
    if href.startswith('instagram://'):
        return 'https://www.instagram.com/rbuixd/'
    if 'mail.google.com/mail/' in href or href.startswith('mailto:'):
        return 'mailto:negin171378@gmail.com'
    if '1oruNAgNQ88s7lg57a6Zjx3sD5x2a9RQV' in href:
        return '__ROOT__assets/negin-rajabi-cv.pdf'
    resolved = urljoin('https://neginrajabi.framer.website/work/' + slug, href)
    parsed = urlparse(resolved)
    if parsed.hostname in {'neginrajabi.framer.website', 'neginrajabi.com'}:
        path = parsed.path.rstrip('/')
        if path in ('', '/work'):
            return '__ROOT____LANG__/' + ('#work' if path else '')
        if path.startswith('/work/'):
            return '__ROOT____LANG__' + path + '/' + ('#' + parsed.fragment if parsed.fragment else '')
        if path == '/blog':
            return 'https://neginrajabi.framer.website/blog'
    return href

out = ROOT / 'src/case-studies'
out.mkdir(parents=True, exist_ok=True)
report = {}
for slug in ['porsanto', 'hesabdari', 'goldtravel', 'coursera']:
    document = Document((ROOT / f'source/framer/{slug}.html').read_text())
    nodes = list(walk(document.root))
    main = next(node for node in nodes if node.attrs.get('id') == 'main')
    styles = [''.join(c for c in node.children if isinstance(c, str)) for node in nodes if node.tag == 'style']
    text_nodes = {}
    images = set()
    def serialize(node, artwork=False):
        if isinstance(node, str):
            if artwork:
                return escape(node)
            if not node.strip():
                return node
            key = sha256(node.strip().encode()).hexdigest()[:16]
            text_nodes[key] = node.strip()
            leading = node[:len(node)-len(node.lstrip())]
            trailing = node[len(node.rstrip()):]
            return escape(leading) + '__TEXT_' + key + '__' + escape(trailing)
        if node.tag in {'script', 'style', 'noscript'} or node.attrs.get('id') == '__framer-badge-container':
            return ''
        attrs = {key: value for key, value in node.attrs.items() if not key.startswith('on') and not key.startswith('data-framer-hydrate')}
        if attrs.get('id') == 'main':
            attrs['role'] = 'main'
        if 'data-framer-appear-id' in attrs:
            attrs['style'] = re.sub(r'(?:opacity|transform|filter)\s*:[^;]+;?', '', attrs.get('style', '')) + ';opacity:1;transform:none;filter:none'
        for key in ('src', 'poster'):
            if key in attrs and attrs[key] and attrs[key].startswith('https://framerusercontent.com/'):
                images.add(attrs[key])
                attrs[key] = local_asset(attrs[key])
        attrs.pop('srcset', None)
        if 'style' in attrs:
            attrs['style'] = rewrite_css(attrs['style'])
        if node.tag == 'a':
            attrs['href'] = local_link(attrs.get('href', ''), slug)
            if attrs.get('target') == '_blank':
                attrs['rel'] = 'noopener noreferrer'
        if node.tag == 'img':
            attrs['loading'] = 'lazy'
        rendered_attrs = ''.join(' ' + key + ('' if value is None else '="' + escape(value, quote=True) + '"') for key, value in attrs.items())
        return '<' + node.tag + rendered_attrs + '>' + ('' if node.tag in VOID else ''.join(serialize(child, artwork or node.tag == 'svg') for child in node.children) + '</' + node.tag + '>')
    markup = serialize(main)
    main_ids = {node.attrs.get('id') for node in walk(main)}
    definitions = [node for node in nodes if node.tag == 'svg' and node.attrs.get('id', '').startswith('svg') and node.attrs.get('id') not in main_ids]
    markup += '<div aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">' + ''.join(serialize(node, artwork=True) for node in definitions) + '</div>'
    css = rewrite_css('\n'.join(styles))
    (out / f'{slug}.html').write_text(markup)
    (out / f'{slug}.css').write_text(css)
    (out / f'{slug}.text.json').write_text(json.dumps(text_nodes, ensure_ascii=False, indent=2) + '\n')
    report[slug] = {'uniqueTextNodes': len(text_nodes), 'images': len(images), 'svgDefinitions': len(definitions), 'markupBytes': len(markup.encode()), 'cssBytes': len(css.encode())}

asset_dir = ROOT / 'public/assets/cases'
asset_dir.mkdir(parents=True, exist_ok=True)
def download(item):
    url, name = item
    target = asset_dir / name
    if target.exists() and target.stat().st_size:
        return
    request = Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urlopen(request, timeout=45) as response:
        target.write_bytes(response.read())

with ThreadPoolExecutor(max_workers=8) as pool:
    list(pool.map(download, assets.items()))
report['localAssets'] = len(assets)
(out / 'migration-report.json').write_text(json.dumps(report, indent=2) + '\n')
print(json.dumps(report, indent=2))
