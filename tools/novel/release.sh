#!/bin/bash
# リリース手順を一発で。使い方: tools/novel/release.sh novel_xxx.html "更新のひとこと"
# 先に作品の修正が成功していること。失敗したまま実行しない。
set -e
cd "$(git rev-parse --show-toplevel)"
git pull -q --rebase --autostash
M=$(grep -o '<b>v[0-9]*</b>' koushin.html | grep -o '[0-9]*' | sort -n | tail -1); C=$(cat version.txt)
V=$(( (M>C?M:C)+1 )); D=$(date +%Y%m%d); DD=$(date +%Y-%m-%d)
python3 - "$V" "$DD" "$1" "$2" <<'P'
import re,sys
V,DD,f,t=sys.argv[1:5]; k=open('koushin.html',encoding='utf-8').read()
M=max(map(int,re.findall(r'<b>v(\d+)</b>',k))); i=k.index('<b>v%d</b>'%M); j=k.rfind('<li data-d="',0,i)
e='<li data-d="%s"><b>v%s</b>　%s<span class="kgo">→ <a href="%s">よむ</a></span></li>\n'%(DD,V,t,f)
open('koushin.html','w',encoding='utf-8').write(k[:j]+e+k[j:])
P
sed -i "s/2026[0-9]\{4\}-[0-9]\{4\}/$D-$V/g" index.html bonhome/index.html games.html bon-central.html nanabon.html
echo $V > version.txt
python3 tools/build_page_registry.py >/dev/null; python3 tools/sync_daily_news.py >/dev/null
python3 tools/check_links.py | tail -1
git add -A; git commit -qm "v$V $2" -m "Co-Authored-By: Claude <noreply@anthropic.com>"
git pull -q --rebase --autostash; git push -q; git fetch -q; git status -sb | head -2
echo "リリース v$V 完了"
