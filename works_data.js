/* 作品データ(1か所管理)。creators.html の「作品一覧」が読む。games系は games.html から生成 */
/* 【作品を 足すとき】 下の一覧の 最後に 1行 足すだけ(カンマで つなぐ)。
   g:ジャンル(GAME/MUSIC/ILLUSTRATION/DESIGN/PUBLICATION/WEB) n:作品名 th:サムネ画像(なければ 省略) d:ひとこと説明
   st:状態(例:公開中・更新中／制作中／試作版) tg:ならべる ことば(配列) l:あそぶ・みる リンク ym:載せた時期 tl:使用ツール od:作った順番
   同じ作品名を 2回 入れない。サムネは 元の 縦横比のまま 表示される。 */
window.BON_WORKS=[{"g":"GAME","n":"BON UTOPIA","th":"th_work_g00.webp","d":"ボンちゃんのパチンコシミュレーター。夢も、希望も、大当たりも！","st":"公開中・更新中","tg":["パチンコ","スマホ・PC","じっくり(30分〜)","セーブあり"],"l":"https://bon-creations.github.io/pachi/","rl":"games.html","ym":"2026年11月","tl":"Claude・ChatGPT(原案)・Suno AI(BGM)・GitHub Pages","od":"第10作目 / 全26作品中"},
{"g":"GAME","n":"BON CARD CLUB","th":"th_work_cardclub.webp","d":"世界の テーブルゲームを、ボンたちと あそべる ゲーム! いまは すこしだけど、これから ふえていくよ。","st":"公開中・更新中","tg":["テーブルゲーム","トランプ","スマホ・PC"],"l":"https://bon-creations.github.io/trump/","rl":"games.html","ym":"2026年12月","tl":"Claude・GitHub Pages","od":"第23作目 / 全26作品中"},
{"g":"GAME","n":"にゃんこガーディアン","th":"th_work_g01.webp","d":"UFOが ネコを さらいにくる! ビームを はね返して、玉に とじこめられた ネコを たすけよう。","st":"公開中・開発完了","tg":["アクション","スマホ・PC","すぐ遊べる(10分ぐらい)"],"l":"https://bon-creations.github.io/nyanko/","rl":"games.html","tl":"Claude・ChatGPT(原案)・Suno AI(BGM)・GitHub Pages","od":"第4作目 / 全26作品中"},
{"g":"GAME","n":"ボンちゃんの 寝違え大騒動","th":"th_work_g02.webp","d":"まわる 鍼を いいところで とめて、ツボを ねらおう! 首、腰、足、目と頭。ボンちゃんの お悩みを ぜんぶ ほぐして あげてくれ。","st":"公開中・開発完了","tg":["タイミング","スマホ・PC","すぐ遊べる(10分ぐらい)"],"l":"https://bon-creations.github.io/hari/","rl":"games.html","tl":"Claude・ChatGPT(原案)・Suno AI(BGM)・GitHub Pages","od":"第5作目 / 全26作品中"},
{"g":"GAME","n":"ボン・ビンゴ","th":"g_bingo.webp","th":"","d":"ボンたちと たのしむ ビンゴゲーム! ビンゴカードを あけて、ライバルと ビンゴの はやさを きそおう。アイテムや キャラの スキルも つかえるのだ。(よこ向きの 画面が あそびやすいよ)","st":"公開中・更新中","tg":["ビンゴ","スマホ・PC","すぐ遊べる(10分ぐらい)","セーブあり"],"l":"https://bon-creations.github.io/bingo/","rl":"games.html","ym":"2026年11月","tl":"Claude・ChatGPT(原案)・Suno AI(BGM)・GitHub Pages","od":"第17作目 / 全26作品中"},
{"g":"GAME","n":"ボン・パズル","th":"puzzle_thumb.jpg","th":"","d":"ボンちゃんと そろえる 3マッチパズル。世界の国々を、その くにの おんがくと いっしょに すすもう。ぜんぶで 120ステージ! つなげると COMBON!","st":"公開中・更新中","tg":["パズル","スマホ・PC","じっくり(30分〜)","セーブあり"],"l":"https://bon-creations.github.io/puzzle/","rl":"games.html","tl":"Claude・ChatGPT(原案)・Suno AI(BGM)・GitHub Pages","od":"第6作目 / 全26作品中"},
{"g":"GAME","n":"ボンボンライフ！","th":"th_work_g05.webp","d":"ボン・パズルの色とりどりなボンたちを見守るシミュレーションゲームだぞ。島の管理人になって、7人のボンのお世話をしよう。100日でエンディング!","st":"公開中・更新中","tg":["育成","スマホ・PC","じっくり(30分〜)","セーブあり"],"l":"https://bon-creations.github.io/life/","rl":"games.html","tl":"Claude・ChatGPT(原案)・Suno AI(BGM)・GitHub Pages","od":"第8作目 / 全26作品中"},
{"g":"GAME","n":"ボン♥こい","th":"th_work_g06.webp","d":"ボンちゃん達と恋愛シミュレーション？　名前を決めて、7人のボンちゃんの中から こいの お相手をえらびます。むずかしさは ★1〜★5。ぜんぶ ギャグ全開だ。","st":"公開中・更新中","tg":["恋愛","スマホ・PC","すぐ遊べる(10分ぐらい)","セーブあり"],"l":"https://bon-creations.github.io/love/","rl":"games.html","tl":"Claude・ChatGPT(原案)・Suno AI(BGM)・GitHub Pages","od":"第9作目 / 全26作品中"},
{"g":"GAME","n":"BON FARM","th":"g_farm2.webp","d":"ボンたちが農家になって、農場を育てる経営ゲーム。畑や動物のお世話、お客さんの注文にこたえて、農場を大きくしていこう。","st":"試作版","tg":["農場経営","ブラウザ","アプリ(PWA)"],"l":"https://bon-creations.github.io/farm/","rl":"games.html","ym":"2026年11月","tl":"Claude・ChatGPT(原案)・Suno AI(BGM)・GitHub Pages","od":"第18作目 / 全26作品中"},
{"g":"GAME","n":"ボン生ゲーム","th":"g_seigame.webp","d":"自分だけのボンちゃんで、生まれてから人生を歩む すごろく風ゲーム。舞台は「いろどり町」。ずかんの7人も登場して、案内役はにじボン。","st":"試作版","tg":["人生ゲーム","ブラウザ"],"l":"https://bon-creations.github.io/bonsei/","rl":"games.html","ym":"2026年11月","tl":"Claude・ChatGPT(原案)・Suno AI(BGM)・GitHub Pages","od":"第14作目 / 全26作品中"},
{"g":"GAME","n":"弾幕のメガリス","th":"danmaku_title.webp","th":"","d":"メガリスシリーズの 弾幕シューティング。体験版を 公開中である。ボスたたかいだけの「BON SPECIAL」では、7人のボンが スペシャルゲストとして とうじょうするぞ。","st":"公開中(体験版)・更新中","tg":["体験版","二次創作","弾幕シューティング","ブラウザ"],"l":"https://bon-creations.github.io/sf2stg/","rl":"games.html","ym":"2026年11月","tl":"Claude・ChatGPT(原案)・Suno AI(BGM)・GitHub Pages","od":"第1作目 / 全26作品中"},
{"g":"GAME","n":"戦略のメガリス","th":"senryaku_title.webp","th":"","d":"『弾幕のメガリス』の続編。ブラウザで遊ぶ ターン制の シミュレーションRPGだぞ。体験版を 公開中だ。","st":"公開中(体験版)","tg":["体験版","二次創作","続編","シミュレーションRPG"],"l":"https://bon-creations.github.io/tact/","rl":"games.html","ym":"2026年11月","tl":"Claude・ChatGPT(原案)・Suno AI(BGM)・GitHub Pages","od":"第22作目 / 全26作品中"},
{"g":"GAME","n":"盤上のメガリス","th":"banjo_title.webp","th":"","d":"メガリスシリーズの 番外編。チェスが テーマ。ストーリーモードと フリープレイで あそべるぞ。ミカの ヒントつき。『弾幕のメガリス』と おなじで、ボンたちが ゲスト出演して います。","st":"公開中・更新中","tg":["二次創作","番外編","チェス","スマホ優先"],"l":"https://bon-creations.github.io/chess/","rl":"games.html","ym":"2026年11月","tl":"Claude・ChatGPT(原案)・Suno AI(BGM)・GitHub Pages","od":"第20作目 / 全26作品中"},
{"g":"MUSIC","n":"UTOPIA SPIN!!!","th":"","d":"ボンたちの オリジナル曲。約3分15秒のPVがあるぞ。","st":"公開中","tg":["Suno AI"],"l":"music.html#t2","rl":"music.html","tl":"Suno AI","od":"第11作目 / 全26作品中"},
{"g":"MUSIC","n":"野望に溺れて","th":"music_yabou.webp","d":"ゲームの序盤に立ちはだかる敵を思い描いて生まれた曲。","st":"公開中","tg":["Suno AI"],"l":"music.html#t6","rl":"music.html","tl":"Suno AI","od":"第2作目 / 全26作品中"},
{"g":"MUSIC","n":"砕けぬための闘争","th":"","d":"ゲームの中盤に立ちはだかる敵を思い描いて生まれた曲。","st":"公開中","tg":["Suno AI"],"l":"music.html#t7","rl":"music.html","tl":"Suno AI","od":"第3作目 / 全26作品中"},
{"g":"ILLUSTRATION","n":"ボンたちのイラスト・壁紙","th":"th_creators_hug.webp","d":"ボンたちのイラスト、壁紙、アイコン、カレンダー。","st":"公開中","tg":[],"l":"gallery.html","rl":"wallpaper.html","tl":"Meta AI・Canva・Claude","od":"第13作目 / 全26作品中"},
{"g":"DESIGN","n":"BON CREATIONSのロゴ","th":"","d":"ボンたち7人が勢ぞろいしているロゴ。肉球をあしらった丸いリースのロゴもあるのだ。","st":"公開中","tg":[],"l":"gallery.html","rl":"gallery.html","ym":"2026年11月","od":"第15作目 / 全26作品中"},
{"g":"PUBLICATION","n":"LINEスタンプ(3セット)","th":"","d":"おこボン ぷんぷん・ひょえボン ひょえひょえ・日常スタンプ。","st":"公開中","tg":["LINE STORE"],"l":"stamp.html","rl":"stamp.html","tl":"Meta AI","od":"第12作目 / 全26作品中"},
{"g":"PUBLICATION","n":"ひょえボンの小説","th":"th_ill_w10.webp","d":"ひょえボンがほやほやのころから、ひとつずつできることをふやしていくおはなし。","st":"公開中・連載中","tg":["小説"],"l":"novels.html","rl":"novels.html","ym":"2026年11月","od":"第16作目 / 全26作品中"},
{"g":"PUBLICATION","n":"ぷにの いちにち","th":"","d":"ぷに目線で描いた、ひょえボンとすごす1日のミニ話。","st":"公開中","tg":["ミニ話"],"l":"novel_puni.html","rl":"novels.html","ym":"2026年11月","od":"第19作目 / 全26作品中"},
{"g":"WEB","n":"ボンちゃんの小さな博物館","th":"","d":"ボンたちのゲーム・音楽・小説・世界観をまとめた、このサイト。","st":"公開中・更新中","tg":[],"l":"index.html","rl":"koushin.html","tl":"Claude・GitHub Pages","od":"第7作目 / 全26作品中"},
{"g":"WEB","n":"ボンの おへや","th":"","d":"ボンたちの生活をのぞいて、お世話やふれあいができる部屋。","st":"公開中・更新中","tg":[],"l":"oheya.html","rl":"oheya.html","ym":"2026年11月","tl":"Claude・GitHub Pages","od":"第21作目 / 全26作品中"},
{"g":"PUBLICATION","n":"ボンたちの絵本","th":"","d":"ほやほや期の小説を、ボンが話す形で絵本にしたもの。1話から5話まで、ひとつづきで読める。","st":"公開中・連載中","tg":["絵本"],"l":"ehon.html","rl":"ehon.html","ym":"2026年12月","tl":"Claude","od":"第25作目 / 全26作品中"},
{"g":"WEB","n":"ぼんちゃんねる","th":"","d":"ボンたちが書き込む、みる専用の掲示板サイト。","st":"公開中","tg":["掲示板"],"l":"https://bon-creations.github.io/bon-bbs/","rl":"https://bon-creations.github.io/bon-bbs/","ym":"2026年12月","tl":"Claude・GitHub Pages","od":"第26作目 / 全26作品中"},{"g":"DESIGN","n":"BON HOME COLLECTION","d":"アプリアイコン24種類と、ボンぬいのアイコン・壁紙をまとめたホーム画面用コレクション。","st":"公開中・更新中","tg":["アプリアイコン","壁紙","スマホ"],"l":"wallpaper.html#app-icons","rl":"wallpaper.html","ym":"2026年12月"}];
window.BON_WIPX={"BON FARM":{goal:"ボンたちと 農場を 育てる。のんびり 経営を たのしめる ように する。"},"戦略のメガリス":{goal:"7人の ボンを、仲間として 率いて 戦う たのしさを とどける。",log:"体験版を 公開中。BGM鑑賞と 作者コメントを つけた。",rel:"『弾幕のメガリス』の 続編"},"ボン生ゲーム":{goal:"自分だけの ボンで、人生の ながれを 体験して もらう。",rel:'<a href="zukan.html">ずかん</a>の 7人が 登場'}};
window.BON_LOG=[
{d:"2026-12-11",p:"Bonpedia",did:"記事の重複や小項目の乱立を見直し、主記事へ説明をまとめた。",issue:"関連項目の案内が古い箇所や、ユーモアが不足している見出しが残っていた。",done:"記事同士の役割を整理し、本文のユーモアと相互リンクを整えた。"},
{d:"2026-12-11",p:"博物館",did:"画像を軽量化し、トップページや各展示の読み込みを見直した。",issue:"画像ファイルの容量が大きく、表示に時間がかかる場合があった。",done:"見た目を保ちながら画像を最適化し、ページを軽くした。"},
{d:"2026-12-11",p:"BON HOME COLLECTION",did:"ボンたちの刺繍ワッペン風アプリアイコンを24種類そろえ、使い方の案内を整えた。",issue:"スマートフォンのホーム画面へ設定する手順が分かりにくかった。",done:"iPhone・Androidそれぞれの設定案内を用意した。"},
{d:"2026-12-11",p:"博物館",did:"公式SNSの案内を整理し、アイコンから各アカウントへ移動できるようにした。",issue:"SNSへの入口が分散していた。",done:"X・Instagram・YouTubeへのリンクを分かりやすくまとめた。"},
{d:"2026-12-11",p:"BON CREATIONS",did:"公式LINEアカウントを開設し、告知や作品紹介に使える窓口を用意した。",issue:"作品のお知らせを届ける場所を増やしたかった。",done:"公式LINEを公開し、博物館からも案内できるようにした。"}
].concat([
{d:"2026-11-24",p:"戦略のメガリス",did:"体験版の BGM鑑賞を つくり、7曲ぶんの 作者コメントを つけた。",issue:"体験版の ボリュームが たりない。",done:"ステージ・敵・成長を ふやして、体験版は ここまでに することに した。"},
{d:"2026-11-23",p:"戦略のメガリス",did:"体験版を ゲームの ページで 公開した。",issue:"",done:"「あそぶ」ボタンから あそべるように なった。"},
{d:"2026-11-24",p:"博物館",did:"「ボンの おへや」に ごはん・ぷにごっこ・おもいでを 1つに まとめた。",issue:"",done:"おへやを 入口に して、ひょえボンの セリフも 場面に 合わせて そろえた。"},
{d:"2026-11-24",p:"博物館",did:"ぷに目線の ミニ話「ぷにの いちにち」を 12章で 公開した。",issue:"",done:"ぷにごっこと 相互リンクに した。"},
{d:"2026-11-24",p:"博物館",did:"つくった ひとの 制作実績に、ジャンルで しぼりこめる 作品一覧を 足した。",issue:"作品の 制作時期と 使用ツールの 情報が まだ たりない。",done:"作品一覧と 制作中の 展示室を つくった。"}
]);
