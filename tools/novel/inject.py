import re,sys
p=sys.argv[1];W=sys.argv[2]
h=open(p,encoding='utf-8').read()
P=re.compile(r'<p style="margin:0 0 1em;line-height:2">(.*?)</p>',re.S)
def rebuild(art,f):
    items=[];pos=0
    for m in P.finditer(art):
        if m.start()>pos: items.append(('o',art[pos:m.start()]))
        items.append(('t',m.group(1))); pos=m.end()
    if pos<len(art): items.append(('o',art[pos:]))
    new=[l for l in open(f,encoding='utf-8').read().split('\n') if l.strip() and not l.startswith('<img')]
    pre={};pend=''
    for k,v in items:
        if k=='o': pend+=v
        else: pre.setdefault(v,[]).append(pend); pend=''
    out='';used={}
    for l in new:
        if l in pre and used.get(l,0)<len(pre[l]):
            out+=pre[l][used.get(l,0)]; used[l]=used.get(l,0)+1
        out+='<p style="margin:0 0 1em;line-height:2">%s</p>'%l
    assert all(used.get(k,0)==len(v) for k,v in pre.items())
    return out+pend
for s in re.findall(r'<section aria-labelledby="(\w+)">',h):
    f=W+('atogaki.txt' if not re.match(r'n\d+$',s) else 'ch%02d.txt'%int(s[1:]))
    pat=re.compile(r'(<section aria-labelledby="%s">.*?<article[^>]*>)(.*?)(</article>)'%s,re.S)
    h=pat.sub(lambda m:m.group(1)+rebuild(m.group(2),f)+m.group(3),h,count=1)
open(p,'w',encoding='utf-8').write(h)
