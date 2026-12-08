# tools（制作の補助ツール）

## check_links.py — ボンペディアのリンクチェック

ボンペディアのページ（bp_*.html、bonpedia.html、bonpedia_all.html）の中のリンクを調べて、
存在しないファイルや、存在しない #アンカー を一覧にします。ファイルは書き換えません。

使い方（サイトのファイルがあるフォルダで実行）:

    python3 tools/check_links.py

見かた:
- `inside:` … ボンペディアの中のリンクの問題。`Counter()` と `[]` なら問題なし。
- `from other pages:` … 博物館のほかのページから、ボンペディアへのリンクの問題。同じく `[]` なら問題なし。

## リリースのときの手順（ボンペディアの更新）

1. 作業の前に、GitHub の最新を取り込む。
2. 直したいファイルを変える。検索まわりも同じ内容にそろえる。
   - `bp_index.js`（[ファイル, 題名, カテゴリ, 説明]）と `bp_text.js` は、同じ順番の配列。同じ位置に入れる。
   - `search_index.js`（BM_INDEX）、`bp_ids.js`、`bp_map.js`、`bonpedia_all.html` も、新しいページを足したときは更新する。
   - 目次は `bonpedia_pg.js` と `bonpedia.html` にある。
3. `koushin.html` に、新しい版の行を足す。件数も1つ増やす。
4. `version.txt` と、`index.html` の site-version（例: 20261209-1202）を新しい版にする。
5. `python3 tools/check_links.py` を実行して、問題がないか確かめる。
6. バックアップ類（.bak、.pre_）は GitHub に入れない。
