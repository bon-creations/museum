"""小説HTMLを章ごとのtxtに書き出す（1段落=1行）。
使い方: python3 tools/novel/dump.py novel_xxx.html /tmp/work_xxx/
出力: n1.txt, n2.txt ... atogaki.txt （章idの名前）"""
import re,sys,os
h=open(sys.argv[1],encoding='utf8').read(); W=sys.argv[2]; os.makedirs(W,exist_ok=True)
P=re.compile(r'<p style="margin:0 0 1em;line-height:2">(.*?)</p>',re.S)
tot=0
for s in re.findall(r'<section aria-labelledby="(\w+)">',h):
    m=re.search(r'<section aria-labelledby="%s">(.*?)</section>'%s,h,re.S)
    ps=P.findall(m.group(1)); tot+=sum(map(len,ps))
    open(W+s+'.txt','w',encoding='utf8').write('\n'.join(ps)); print(s,len(ps),sum(map(len,ps)))
print('合計文字数(タグ込み)',tot)
