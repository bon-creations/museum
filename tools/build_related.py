#!/usr/bin/env python3
"""ボンペディアの「関連項目」データ(bp_rel.js)を作る。
記事の中のリンク(本文のリンク)と、そのページへのリンクだけから決める。新しい設定は作らない。
使い方: python3 tools/build_related.py   (サイトのフォルダで実行)"""
import re,json,collections,os
idx=open('bp_index.js',encoding='utf8').read()
T={m.group(1):m.group(2) for m in re.finditer(r'\["(bp_[^"]+\.html)","([^"]*)"',idx) if os.path.isfile(m.group(1))}
out=collections.defaultdict(collections.Counter)
for f in T:
    s=open(f,encoding='utf8').read()
    m=re.search(r'<div class="wp-article">(.*?)(?:<nav class="wp-pn"|<footer)',s,re.S) or re.search(r'<article.*?</article>',s,re.S)
    body=(m.group(1) if m.lastindex else m.group(0)) if m else ''
    for l in re.findall(r'href="(bp_[^"#]+\.html)',body):
        if l!=f and l in T: out[f][l]+=1
hub={f for f in T if len(out[f])>25}   # たくさんリンクする目次ページは、逆向きの関連には使わない
back=collections.defaultdict(collections.Counter)
for f,c in out.items():
    if f in hub: continue
    for l,n in c.items(): back[l][f]+=n
rel={}
for f in T:
    nav=set(re.findall(r'<a class="[pn]" href="([^"]+)"',open(f,encoding='utf8').read()))
    items=[l for l,_ in out[f].most_common()]
    items+=[l for l,_ in back[f].most_common() if l not in items]
    items=[l for l in items if l not in nav and l!=f][:8]
    if items: rel[f]=items
open('bp_rel.js','w',encoding='utf8').write('/* tools/build_related.py が つくる。関連項目のデータ */\nwindow.BP_REL='+json.dumps(rel,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(rel),'ページに関連項目')
