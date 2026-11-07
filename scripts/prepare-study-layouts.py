"""Prepare study content for the shared site chrome; originals remain in *.html."""
from pathlib import Path
from html import escape
from html.parser import HTMLParser

VOID = {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}
SVG_ATTRS = {x.lower():x for x in ['viewBox','preserveAspectRatio','gradientUnits','gradientTransform','patternUnits','clipPathUnits','maskUnits','maskContentUnits']}
class Node:
    def __init__(self, tag='', attrs=(), children=None):
        self.tag,self.attrs,self.children=tag,dict(attrs),children or []
class Document(HTMLParser):
    def __init__(self,text):
        super().__init__(convert_charrefs=True);self.root=Node();self.stack=[self.root];self.feed(text)
    def handle_starttag(self,tag,attrs):
        n=Node(tag,attrs);self.stack[-1].children.append(n)
        if tag not in VOID:self.stack.append(n)
    def handle_startendtag(self,tag,attrs):
        self.handle_starttag(tag,attrs)
        if tag not in VOID:self.handle_endtag(tag)
    def handle_endtag(self,tag):
        for i in range(len(self.stack)-1,0,-1):
            if self.stack[i].tag==tag:self.stack=self.stack[:i];break
    def handle_data(self,data):self.stack[-1].children.append(data)
def walk(n):
    if isinstance(n,Node):
        yield n
        for c in n.children:yield from walk(c)
def serialize(n):
    if isinstance(n,str):return escape(n,quote=False)
    attrs=''.join(f' {SVG_ATTRS.get(k,k)}="{escape(v or "",quote=True)}"' for k,v in n.attrs.items())
    content=''.join(serialize(c) for c in n.children)
    return f'<{n.tag}{attrs}>'+content+(f'</{n.tag}>' if n.tag not in VOID else '') if n.tag else content
def find(n,name):return next(x for x in walk(n) if x.attrs.get('data-framer-name')==name)
def text_nodes(n):return [x for x in walk(n) if x.tag=='p']
def plain_copy(n):
    # Keep inline emphasis, while letting the translated paragraph size itself.
    def clean(x):
        if isinstance(x,str):return x
        return Node(x.tag if x.tag in ['p','span','strong','em','br'] else 'span',[],[clean(c) for c in x.children])
    return clean(n)
for slug in ['porsanto','hesabdari','goldtravel','coursera']:
    doc=Document(Path(f'src/case-studies/{slug}.html').read_text())
    main=doc.root.children[0];canvas=main.children[0]
    # Source navigation, breadcrumb and footer variants are replaced by the shared shell.
    canvas.children=[c for i,c in enumerate(canvas.children) if isinstance(c,Node) and i>=2 and 'ssr-variant' not in c.attrs.get('class','')]
    canvas.attrs['data-study-canvas']=''
    canvas.attrs['dir']='rtl' if slug!='coursera' else 'ltr'
    if slug=='porsanto':
        story=find(canvas,'Story Part')
        scenes=[]
        for i,child in enumerate(story.children[:2]):
            art=child.children[0]
            # The laptop label belongs to the drawing.
            copies=[plain_copy(p) for p in text_nodes(child) if p not in text_nodes(art)]
            art.attrs['class']+=' story-character'
            scenes.append(Node('article',[('class','story-scene')],[Node('div',[('class','story-copy')],copies),Node('div',[('class','story-art')],[art])]))
        story.attrs={'class':'story-scroll','data-story-scroll':'','tabindex':'0','aria-label':'__STORY_LABEL__'}
        story.children=[Node('div',[('class','story-stage')],[Node('div',[('class','story-rail')],scenes),Node('div',[('class','story-controls')],[Node('button',[('type','button'),('data-story-prev',''),('aria-label','__PREV_LABEL__')],['←']),Node('span',[('class','story-count'),('aria-live','polite')],['1 / 2']),Node('button',[('type','button'),('data-story-next',''),('aria-label','__NEXT_LABEL__')],['→'])])])]
        allocation=next(x for x in walk(canvas) if 'framer-1sq12w7' in x.attrs.get('class',''))
        allocation_copy=[plain_copy(p) for p in text_nodes(allocation)]
        screenshot=next(x for x in walk(allocation) if x.tag=='img')
        screenshot.attrs={k:v for k,v in screenshot.attrs.items() if k not in ['style','class']}
        allocation.attrs['class']+=' allocation-section'
        allocation.children=[Node('div',[('class','allocation-copy')],allocation_copy),Node('figure',[('class','allocation-image')],[screenshot])]
        persons=find(canvas,'Persons')
        quotes=[]
        for child in persons.children:
            ps=text_nodes(child)
            if not ps:continue
            avatar=next(x for x in walk(child) if x.attrs.get('data-framer-name','').startswith('Frame 20873271'))
            avatar.attrs={'class':'quote-avatar'}
            quotes.append(Node('figure',[('class','research-quote')],[avatar,Node('blockquote',[],[plain_copy(ps[0])])]))
        persons.attrs={'class':'research-quotes'};persons.children=quotes
    Path(f'src/case-studies/{slug}.body.html').write_text(serialize(doc.root))
