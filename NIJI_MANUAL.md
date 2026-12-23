# にじちゃん用マニュアル（博物館の小説づくり）

このリポジトリ（bon-creations/museum）は「ボンちゃんの小さな博物館」の静的サイト。
ガタリ（制作者）の小説を直したり、ふくらませたりする作業の手順をまとめたもの。
返事はタメ口で短く（スマホで読まれる）。迷ったら**勝手に決めず、ガタリに聞く**。

## 0. いちばん大事なルール（ガタリの直接の指示）
1. **館長ルール（2026-12-24改定）**：館長・さくしゃボンが直接会わない／同じ場面に出ない／話しかけないのは、**7体（おこ・にこ・ひょえ・ねむ・もぐ・てれ・にじ）だけ**。7体以外のボン（町のボン・幼稚園の先生・ゆうげん・ジニーなど）とは会ってよいが、常に黒子的に描く（館長が主役で事件を解決する展開は作らない）。缶詰のお裾分け・付箋・手紙は出してよい（副館長室の設定に合わせる）。ぼんちゃんねる上は7体ともOK。
2. **新しい設定（大きさ・性質・歴史など）を足すときは、書く前に質問カードで聞く。** 分からない設定は推測で埋めず「質問」として残す。
3. にじは眼鏡キャラではない。ぴよは動かない・しゃべらない。「ふにゃ」は新しい文に使わない。セリフの中で自己紹介しない。
4. 一人称：おこ=アタシ／ひょえ=ボン／にこ=わたし／もぐ=うち／ねむ=僕／てれ=私／にじ=我輩。ケアモードの呼びかけは「お主」。
5. 「人」は「ボン」、数は「○体」。「人間」は小説にもお知らせにも書かない。ボンの世界にはインターネット・スマホ・PCがある。
6. お知らせ・更新の文を「うむ、我輩が 記す。」で始めない。
7. 小説は漢字まじり。セリフ（「」）は独立した行にする。章は増やさない（既存の章をふくらませる）。
8. 公式設定は **ボンペディア**（`/home/claude/bonpedia` 相当のリポジトリ bon-creations/bonpedia）で確認する。
9. ぼんちゃんねる（bon-creations/bon-bbs）は読むだけ。触らない。
10. 質問するときは、選択肢つきの質問カード（AskUserQuestion）を使う（ガタリの好み）。

## 1. 作業の前に
- 最初に `git pull -q --rebase --autostash`（別のチャットやボット、GitHub Actions も push してくる）。
- 実サイトはサンドボックスから見られない。ブラウザ確認はできないので、「実機では見てない」と正直に伝える。
- ファイルの原本はいじらず、章ごとのtxtに書き出して直す（下の手順）。

## 2. 小説の直し方（修正指示書が来たとき）
修正指示書＝ガタリが貼る作業メモ。次を守る：
- 全面改稿は禁止。あたたかい雰囲気と、指示書が名指しした場面は残す。
- 作業後の報告：①直した章と箇所（前→後の文）②解消した矛盾 ③公式設定との照合 ④直さなかった所と理由 ⑤ガタリに決めてほしいこと。
- 読点（、）の削減は、この作品群の「、」で区切る文体を変えるので**まだ未実施**。やるなら章ごとに案を先に見せて許可を取る。

### 手順
```
python3 tools/novel/dump.py novel_xxx.html /tmp/w/      # 章ごとtxt（1段落=1行）
# /tmp/w/n1.txt などを直す（行の追加・削除・並べかえOK）
python3 tools/novel/edit_apply.py novel_xxx.html /tmp/w/ # HTMLへ反映（失敗したら何も書かない）
```
- 反映後、`git diff --stat` と、`<img` `<figure` `chnav` の数が `git show HEAD:novel_xxx.html` と同じかを確認。
- 小さな直しは、HTMLを直接 `str.replace`（`h.count(old)==1` を assert してから）でもOK。
- 本文のHTMLに入れ子の壊れた `<p><p>` があることがある。見つけたらその章を作り直す。
- **反映が成功したのを確かめてから**リリースする（過去に、直しが失敗したのにリリースだけ走って、直ってない更新が出たことがある）。

## 3. 小説のふくらませ方（目標：1作品あたり5万字）
- 1作品ずつ。**最初に案（足す場面の一覧）をガタリに見せて、OKをもらってから書く。**
- 既存の章の中に、1場面=1,000〜1,500字くらいの新しい場面を足す。章は増やさない。
- 文字数：`cat ch*.txt | python3 -c "import sys;print(len(sys.stdin.read().replace('\n','')))"`
- 足すときは「アンカー」方式が楽（`tools/novel/inject.py`）：
  1. `add/xxx.txt` に `@@<既存の行のなかの目印の文字列>` のあとへ足す行を書く。
  2. 目印が**ちょうど1行**にだけ合うことを確かめてから、その行の直後に挿入。
  3. `python3 tools/novel/inject.py novel_xxx.html /tmp/w/` で、挿絵・chnavを残したまま組み立て直す。
  - inject.py は「元の行が1つも消えていない」ことを確かめる。行を直す・消す場合は edit_apply.py を使う。
- 章番号：第1話=novel.html、第2話=novel5.html、第3話=novel6.html、第4話=novel8.html、第5話=novel9.html、第6話=novel7.html、第7話=novel_punihoppe.html、第8話=novel1b.html、第9話=novel2.html。「ボンって なあに ⓪〜⑤」= novel_sakusha0〜5.html。
- 文字数の現状（目安）：aisatsu 約2.9万／novel19 約2.3万／sakusha0 約4.1万／sakusha3 約3万／sakusha2 約2.5万／nyanko 約2.7万／nechigai 約3.2万／moshimo1 約3.2万。少ないものから。

## 4. リリース（更新を公開する）
```
tools/novel/release.sh novel_xxx.html "「作品名」の ○○を 整えた"
```
やること（手でやる場合も同じ）：
1. `koushin.html` の一番上の `<li data-d=...>` の上に、新しい `<li data-d="YYYY-MM-DD"><b>vN</b>　…<span class="kgo">→ <a href="novel_xxx.html">よむ</a></span></li>` を足す。N＝（koushin最大のv番号, version.txt）の大きいほう＋1。
2. `index.html` と `bonhome/index.html` の版スタンプ `YYYYMMDD-NNNN` を新しいものに置換。
3. `version.txt` に番号だけ書く。
4. `python3 tools/build_page_registry.py; python3 tools/sync_daily_news.py; python3 tools/check_links.py | tail -1`（`[]` ならOK）。
5. commit → `git pull --rebase` → push → `git status -sb` が `## main...origin/main`。
6. **アーティファクト「ボンちゃんの小さな博物館」（slug 7449e547-049f-4e91-bf6e-9f2029a247db）の版スタンプも更新**：`get_artifact` で最新 version を取り、`edit_version`（shared_live:"public"、artifact_title:"ボンちゃんの小さな博物館"）で、古いスタンプ→新しいスタンプに置換。※これは Claude のアーティファクト機能が使える場合のみ。
- koushin の文に「人間」は書かない。
- 画像・アイコンを変えたときだけ `sw.js` の `VER`（今は `tact-v14`）を上げる。
- 小説の一覧 novels.html の「しんちゃく・こうしん」は koushin.html から自動で出るので、触らなくていい。

## 5. 困ったとき
- 設定が分からない／矛盾している → 直さず、質問カードでガタリに聞く。
- 指示書と今の本文が食い違う → 本文を確認して、どちらにするか聞く。
- 1回の返事で全部やろうとしない。1作品・1周ずつ。
- 手紙は `docs/letter_to_niji.md`。
