"""Render project markdown subset as static HTML (stdlib only; maintainer tool)."""
from pathlib import Path
import html, re
ROOT=Path(__file__).resolve().parents[1]/'docs'
def inline(s):
    s=html.escape(s)
    s=re.sub(r'\[([^\]]+)\]\((https?://[^\s)]+|[\w./-]+)\)',r'<a href="\2">\1</a>',s)
    s=re.sub(r'\*\*([^*]+)\*\*',r'<strong>\1</strong>',s)
    s=re.sub(r'(?<!\*)\*([^*]+)\*(?!\*)',r'<em>\1</em>',s)
    s=re.sub(r'`([^`]+)`',r'<code>\1</code>',s)
    return s
def render(src,dest):
    lines=src.read_text().splitlines(); out=[];i=0
    while i<len(lines):
        l=lines[i]
        if not l.strip():i+=1;continue
        if l.startswith('```'):
            i+=1;chunk=[]
            while i<len(lines) and not lines[i].startswith('```'):chunk.append(lines[i]);i+=1
            out.append('<pre><code>'+html.escape('\n'.join(chunk))+'</code></pre>');i+=1;continue
        if l.startswith('|'):
            rows=[]
            while i<len(lines) and lines[i].startswith('|'):
                cells=[x.strip() for x in lines[i].strip('|').split('|')]
                if not all(re.fullmatch(r'[:\- ]+',c) for c in cells):rows.append(cells)
                i+=1
            out.append('<table>'+''.join('<tr>'+''.join('<'+('th' if j==0 else 'td')+'>'+inline(c)+'</'+('th' if j==0 else 'td')+'>' for c in row)+'</tr>' for j,row in enumerate(rows))+'</table>');continue
        m=re.match(r'^(#{1,6}) (.*)',l)
        if m:
            n=len(m[1]);out.append(f'<h{n}>'+inline(m[2])+f'</h{n}>');i+=1;continue
        if re.match(r'^(- |\d+\. )',l):
            ordered=bool(re.match(r'^\d+\. ',l));tag='ol' if ordered else 'ul';items=[]
            pattern=r'^\d+\. ' if ordered else r'^- '
            while i<len(lines) and re.match(pattern,lines[i]):items.append('<li>'+inline(re.sub(pattern,'',lines[i]))+'</li>');i+=1
            out.append('<'+tag+'>'+''.join(items)+'</'+tag+'>');continue
        p=[l];i+=1
        while i<len(lines) and lines[i].strip() and not re.match(r'^(#|\||- |\d+\. |```)',lines[i]):p.append(lines[i]);i+=1
        out.append('<p>'+inline(' '.join(p))+'</p>')
    title=html.escape(lines[0].lstrip('# '))
    dest.write_text('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+' | HAOT Explorer</title><link rel="stylesheet" href="style.css"></head><body><header class="nav"><a class="brand" href="index.html">◈ HAOT EXPLORER</a><nav><a href="index.html#analyzer">Analyzer</a><a href="index.html#research">Research library</a><a href="'+src.name+'">Markdown source</a></nav></header><main class="doc">'+'\n'.join(out)+'</main><footer>HAOT Explorer · Experimental research</footer></body></html>\n')
for s,d in [('research-baseline','research'),('methodology','methodology'),('codebook','codebook'),('handbook','handbook')]:render(ROOT/(s+'.md'),ROOT/(d+'.html'))
