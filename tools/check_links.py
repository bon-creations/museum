import re,os,glob,json
from urllib.parse import unquote
cache={}
def ids(f):
    if f not in cache:
        cache[f]=set(re.findall(r'\sid="([^"]+)"',open(f,encoding='utf-8').read())) if os.path.exists(f) else None
    return cache[f]
BP=json.loads(open('bp_ids.js',encoding='utf-8').read().split('=',1)[1].strip().rstrip(';'))
bad=[];n=0
SKIP={'note','fix','top','toc'}
files=glob.glob('bp_*.html')+['bonpedia.html','bonpedia_all.html']
for f in files:
    s=open(f,encoding='utf-8').read()
    for h in re.findall(r'(?:href|src)="([^"]+)"',s):
        if re.match(r'(https?:|mailto:|javascript:|data:|//)',h): continue
        n+=1
        path,_,fr=h.partition('#'); path=path.split('?')[0] or f
        if not os.path.exists(path): bad.append((f,h,'nofile')); continue
        if fr and path.endswith('.html') and unquote(fr) not in SKIP:
            t=ids(path)
            if unquote(fr) not in t:
                if path=='bonpedia.html' and unquote(fr) in BP: continue  # 入口ページが 個別ページへ みちびく
                if path=='bonpedia.html': bad.append((f,h,'portal-noid(redirects to all)')); continue
                bad.append((f,h,'noid'))
# 他のページから bonpedia.html#id / bp_ へ
ext=[]
for f in glob.glob('*.html'):
    if f.startswith('bp_') or f in('bonpedia.html','bonpedia_all.html'): continue
    s=open(f,encoding='utf-8').read()
    for h in re.findall(r'href="((?:bonpedia(?:_all)?|bp_[^"#]*)\.html[^"]*)"',s):
        path,_,fr=h.partition('#')
        if not os.path.exists(path): ext.append((f,h,'nofile')); continue
        if fr:
            fr=unquote(fr)
            if path=='bonpedia.html':
                if fr in BP or fr in SKIP or fr in (ids('bonpedia_all.html') or ()) or fr in (ids('bonpedia.html') or ()): continue
                ext.append((f,h,'no id anywhere'))
            elif fr not in (ids(path) or ()): ext.append((f,h,'noid'))
print('checked',n,'links in',len(files),'files')
from collections import Counter
print('inside:',Counter(b[2] for b in bad)); print(bad[:12])
print('from other pages:',Counter(b[2] for b in ext)); print(ext[:20])
