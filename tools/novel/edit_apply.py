"""dump.pyで出したtxtを直したあと、HTMLへ反映する（行の追加・削除・書きかえ・並べかえOK）。
使い方: python3 tools/novel/edit_apply.py novel_xxx.html /tmp/work_xxx/
挿絵・figure・chnavはそのまま残る。失敗したら何も書き込まずに止まる。"""
import re,difflib,sys
p,W=sys.argv[1],sys.argv[2]
h=open(p,encoding='utf8').read()
P=re.compile(r'<p style="margin:0 0 1em;line-height:2">(.*?)</p>',re.S); T='<p style="margin:0 0 1em;line-height:2">%s</p>'
for s in re.findall(r'<section aria-labelledby="(\w+)">',h):
    m=re.search(r'(<section aria-labelledby="%s">.*?<article[^>]*>)(.*?)(</article>)'%s,h,re.S)
    if not m: continue
    inner=m.group(2); ms=list(P.finditer(inner)); orig=[x.group(1) for x in ms]
    new=[l for l in open(W+s+'.txt',encoding='utf8').read().split('\n') if l.strip()]
    if orig==new: continue
    gaps=[inner[:ms[0].start()]]+[inner[ms[k].end():(ms[k+1].start() if k+1<len(ms) else len(inner))] for k in range(len(ms))]
    out=gaps[0]
    for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,orig,new,autojunk=False).get_opcodes():
        if op=='equal':
            for k in range(i1,i2): out+=T%orig[k]+gaps[k+1]
        elif op=='replace' and i2-i1==j2-j1:
            for k in range(i1,i2): out+=T%new[j1+k-i1]+gaps[k+1]
        else:
            for k in range(i1,i2): assert gaps[k+1].strip()=='',('段落の間に挿絵などがある',s,k)
            out+=''.join(T%x for x in new[j1:j2])
    assert P.findall(out)==new,s
    h=h[:m.start(2)]+out+h[m.end(2):]; print(s,len(orig),'->',len(new))
open(p,'w',encoding='utf8').write(h); print('APPLIED')
