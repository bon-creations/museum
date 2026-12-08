#!/usr/bin/env python3
"""ボンペディアの「情報ボックス」を作る。ページの中にすでに書いてある文だけを、そのまま ならべる。
 ・7人のボン: 「名前：…／色：…／…」の きほん の 行
 ・国のページ: 国名・モデル・首都・あいさつ(ページの文から そのまま ぬく)
使い方: python3 tools/build_infobox.py   (サイトのフォルダで実行。なんども 実行して よい)"""
import re,glob,html
def strip(h): return html.unescape(re.sub(r'<[^>]+>','',h)).strip()
def box(title,rows):
    r=''.join('<tr><th scope="row">%s</th><td>%s</td></tr>'%(html.escape(k),html.escape(v)) for k,v in rows)
    return '<aside class="bpw-info" aria-label="情報ボックス"><div class="bpw-info-t">%s</div><table>%s</table></aside>'%(html.escape(title),r)
OPEN='<div class="wp-article">'
n=0
for f in sorted(glob.glob('bp_*.html')):
    s=open(f,encoding='utf8').read()
    s2=re.sub(r'<aside class="bpw-info".*?</aside>','',s,flags=re.S)
    m=re.search(r'<p[^>]*>(名前：.*?)</p>',s2,re.S)
    h1=re.search(r'<h1>(.*?)</h1>',s2); b=None
    if m and f.startswith(('bp_g7-','bp_w8-')):
        parts=[strip(x) for x in re.split(r'／',m.group(1))]
        rows=[tuple(p.split('：',1)) for p in parts if '：' in p]
        b=box(rows[0][1] if rows else strip(h1.group(1)),rows[1:] if rows and rows[0][0]=='名前' else rows)
    elif f.startswith('bp_g22-') and not f.endswith('gyoji.html') and h1:
        t=strip(h1.group(1)); mm=None
        txt=strip(re.sub(r'<[^>]+>','|',s2.split(OPEN,1)[1].split('<nav class="wp-pn"')[0]))
        cap=re.search(r'首都は「([^」]+)」',txt); gr=re.search(r'あいさつは「([^」]+)」',txt)
        md=re.search(re.escape(t)+r'は、(.+?)がモデルの国だ',txt)
        if md and cap and gr:
            b=box(t,[('モデル',md.group(1)),('首都',cap.group(1)),('あいさつ',gr.group(1))])
    if b and OPEN in s2:
        s2=s2.replace(OPEN,OPEN+b,1); n+=1
    if s2!=s: open(f,'w',encoding='utf8').write(s2)
print(n,'ページに 情報ボックス')
