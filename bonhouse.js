(function(){var s=document.createElement("style");s.textContent=".hmst .bh-furniture.bh-hs{background:none!important;border:0!important;box-shadow:none!important;font-size:0!important;padding:0;border-radius:10px!important;z-index:2;cursor:pointer}.hmst .bh-furniture.bh-hs:before,.hmst .bh-furniture.bh-hs:after{display:none!important;content:none!important}.hmst .bh-furniture.bh-hs.used{background:rgba(255,240,190,.34)!important;transform:none!important}";document.head.appendChild(s)})();
var BH_HS={"living":[["sofa","ソファ",31,34,56,28],["table","テーブル",36,57,25,18],["shelf","本だな",0,8,22,52]],"kitchen":[["counter","ながし台",34,44,26,16],["stove","コンロ",64,48,16,20],["cupboard","食器だな",88,6,12,62]],"dining":[["table","テーブル",18,40,45,38],["hutch","食器だな",0,8,20,52],["side","サイドボード",78,35,14,35]],"laundry":[["washer","せんたくき",3,44,30,42],["kago","せんたくかご",31,52,13,28],["sink","洗面台",67,35,28,30]],"pantry":[["cans","かんづめ",0,8,25,60],["jars","ガラスびん",28,22,40,32],["shelf","かご",84,10,15,70]]};
var BH_VOICE={"oko":{"bath.tub":"ふぅ…やっぱり おふろは さいこうね","bath.sink":"しっかり みがくわよ。ぴかぴかに なるまで ね","bath.kago":"ちゃんと ぬいだ ふくは かごに いれなさいよ","bath.duck":"ぷかぷか…べつに アタシが あそんでる わけじゃ ないわよ","genkan.shoes":"くつは ぴしっと そろえるわよ。きもちいいでしょ","genkan.umbrella":"くるくるっと…あら、いい まわり ぐあいね","genkan.rack":"かけたわよ。いつでも でられるわね","genkan.bag":"よし、リュック だいじょうぶ。いつでも いけるわよ","niwa.engawa":"ひなたぼっこも たまには わるくないわね","niwa.flower":"がんばって さきなさいよ。アタシも おうえんするわ","niwa.laundry":"ぱたぱた…よく かわきそうな てんきね","niwa.lantern":"ぼーっとしてた わけじゃ ないわよ。ちょっとだけよ","shosai.wdesk":"アタシが ものがたり？…まあ、ちょっと かいてみようかしら","shosai.bshelf":"ぶあつい ほんね…トレーニングの ほんは ないかしら","shosai.slamp":"しずかに よむのも…わるくないわね","shosai.zabuton":"ちょこんと…ふん、ちょうど いいわね","bedroom.bed":"ちょっとだけ よ。5ふんだけ ごろんと するわ","bedroom.desk":"おえかき、やってみるわ。ぐっと 力を いれて","bedroom.lamp":"ランプ、つけたわ。さ、ゆっくり すごしましょ","bedroom.shelf":"おきにいりの トロフィー…ふふん、いいでしょ","living.sofa":"ふぅ…ソファは さいこうね。ちょっとだけ すわるわ","living.table":"みんなで かこむ テーブルね。おちゃ、いれるわよ","living.shelf":"ほんだなね。たまには ほんも わるくないわ","kitchen.counter":"ながし台、ぴかぴかね。しあげは アタシに まかせて","kitchen.stove":"ことこと…いい におい。ちょっと あじみ しようかしら","kitchen.cupboard":"おさら、ぴしっと ならべるわよ","dining.table":"さあ、ごはんの じかんよ。ぜんいん そろったわね","dining.hutch":"おさら、きれいに ならんでるわね","dining.side":"かごの なか…あら、おやつ あるじゃない","laundry.washer":"ぐるぐる まわってるわね。みてると おちつくわ","laundry.kago":"かごが いっぱいね。まとめて はこぶわよ","laundry.sink":"てを あらうの、ちゃんとね。きれいに なったわ","pantry.cans":"かんづめが ずらり…ぼうさい、ばっちりね","pantry.jars":"びん、ぎっしりね。ジャム、ひとつ もらうわよ","pantry.shelf":"かごの なか…ちゃんと せいりしてあるじゃない","bedroom.piano":"ピアノ…アタシは ひかないけど、きくのは すきよ","bedroom.mirror":"ふん、かおが きまってるか チェックよ"},"niko":{"bath.tub":"ふんふん〜♪ おふろだと うたが じょうずに きこえるんだよ！","bath.sink":"しゃかしゃか〜♪ えがおも ぴかぴかに しなくちゃ！","bath.kago":"あれ？ わたしの リボン、どこだっけ〜","bath.duck":"あひるさん、いっしょに うたおう！ ぷかぷか〜♪","genkan.shoes":"くつ、ぴかぴか！ きょうも いっぱい あるくよ〜","genkan.umbrella":"くるくる〜！ かさで おどれちゃうよ♪","genkan.rack":"わたしの じゃけっと、いちばん めだつ ところに かけちゃお！","genkan.bag":"おでかけ リュック！ なにを いれようかな〜わくわく！","niwa.engawa":"おちゃ、おいしい〜♪ ここ、うたいたく なっちゃう","niwa.flower":"おはな、さいたら いっしょに うたおうね〜","niwa.laundry":"ぱたぱた〜♪ かぜが きもちいいね！","niwa.lantern":"とうろう…ぴかぴか、きれい〜…わたし、すき","shosai.wdesk":"うたの かしも かけちゃう かも♪","shosai.bshelf":"うたの ほん、ないかな〜","shosai.slamp":"しーっ…しずかに…わたし、できるもん","shosai.zabuton":"ざぶとん、ふかふか〜♪ ちょこん！","bedroom.bed":"ごろーん！ ふかふか〜♪","bedroom.desk":"おえかき〜♪ わたしの えがお、かこうっと！","bedroom.lamp":"ぽっ…あかり、ついた〜♪ きれい！","bedroom.shelf":"おきにいりの キラキラ、みつけた〜♪","living.sofa":"ふかふか〜♪ みんなで ならんで すわろうよ！","living.table":"テーブルで おしゃべり〜♪ なに はなそう？","living.shelf":"どれに しようかな〜 うたの ほん、あるかな？","kitchen.counter":"おりょうりの したく〜♪ わたし、おてつだい するよ！","kitchen.stove":"ぐつぐつ〜♪ おいしそう！ わたし、あじみ したい！","kitchen.cupboard":"おさら、きらきら〜♪ きょうは どれに しようかな","dining.table":"みんなで ごはん〜♪ いただきますは おおきな こえで！","dining.hutch":"わぁ、おさら、きらきら〜♪","dining.side":"かごの なか、なにかな〜？ のぞいちゃお！","laundry.washer":"ぐるぐる〜♪ わたし、ずっと みてられる！","laundry.kago":"よいしょ…って、おもい〜！ いっしょに もとう！","laundry.sink":"ざぶざぶ〜♪ つめたくて きもちいい！","pantry.cans":"かんづめ、いっぱい〜！ どれ あけよう？","pantry.jars":"ガラスびん、きらきら〜♪ きれい！","pantry.shelf":"かご、かわいい〜♪ なにが はいってるかな？","bedroom.piano":"ぽろん♪ わたしの うたに あわせて ひいてよ〜！","bedroom.mirror":"かがみ、ぴかぴか〜♪ リボン、まがってない？"},"hyoe":{"bath.tub":"ボン…ほかほか…ボン、とけちゃいそう…","bath.sink":"ボン…しゃかしゃか…ボン、じょうずに できた…？","bath.kago":"ボン…ふく、いっぱい…ボン、たためるかな…","bath.duck":"ボン…あひるさん…ボン、ともだち…ぷかぷか…","genkan.shoes":"ボン…くつ、そろった…ボン、えらい…？","genkan.umbrella":"ボン…くるくる…ボン、めが まわる…","genkan.rack":"ボン…じゃけっと、ぶらーん…ボン、とどかない…","genkan.bag":"ボン…リュック、おおきい…ボン、おでかけ…？","niwa.engawa":"ボン…ぽかぽか…おちゃ、あったかい…","niwa.flower":"ボン…おはなに おみず…ボン、おおきく なぁれ…","niwa.laundry":"ボン…ぱたぱた…ボン、てつだった…","niwa.lantern":"ボン…ぼんやり…ボン、きれい…","shosai.wdesk":"ボン…おはなし…ボン、えがいた…","shosai.bshelf":"ボン…ほん、おおきい…ボン、もてない…","shosai.slamp":"ボン…しずか…あかり、あったかい…","shosai.zabuton":"ボン…ちょこん…ボン、ここ、すき…","bedroom.bed":"ボン…ごろん…ふかふか…","bedroom.desk":"ボン…おえかき…ボン、じょうず…？","bedroom.lamp":"ボン…ぽっ…あったかい…","bedroom.shelf":"ボン…おきにいり…ボン、これ…","living.sofa":"ボン…ふかふか…ボン、すわれた…","living.table":"ボン…テーブル…おやつ、ある…？","living.shelf":"ボン…ほん…いっぱい…ボン、おおきい…","kitchen.counter":"ボン…ながし台…ボン、とどかない…","kitchen.stove":"ボン…いいにおい…ボン、ぺこぺこ…","kitchen.cupboard":"ボン…おさら…ボン、ひとつ…もつ…","dining.table":"ボン…ごはん…ボン、まってる…","dining.hutch":"ボン…おさら…きれい…ボン、さわらない…","dining.side":"ボン…かご…ボン、のぞく…","laundry.washer":"ボン…ぐるぐる…ボン、めが まわる…","laundry.kago":"ボン…かご…おおきい…ボン、はいれそう…","laundry.sink":"ボン…ざぶざぶ…ボン、てが ぴかぴか…","pantry.cans":"ボン…かんづめ…ボン、あけられない…","pantry.jars":"ボン…びん…きれい…ボン、ふた…あかない…","pantry.shelf":"ボン…かご…ボン、のぞく…","bedroom.piano":"ボン…ぽろん…ボン、たのしい…","bedroom.mirror":"ボン…かがみ…ボン、いる…"},"mogu":{"bath.tub":"あったかいなぁ〜 うち、ねちゃいそうだよ〜","bath.sink":"ごしごし〜 うち、ごはんの あとは ぜったい みがくよ〜","bath.kago":"あした あらうぶん、うちが まとめとくね〜","bath.duck":"ぷかぷか〜 おなべに いれたら…だめだよね〜","genkan.shoes":"みんなの くつも ならべとくね〜","genkan.umbrella":"あめの ひは かさを さして おかいものだね〜","genkan.rack":"エプロンも ここに かけとこうかな〜","genkan.bag":"おにぎり いれたよ〜 おでかけに ごはんは ひつようだよね〜","niwa.engawa":"おちゃと おにぎり…これが いちばんだよ〜","niwa.flower":"おおきく そだつと いいなぁ〜 うちの はたけにも わけてね〜","niwa.laundry":"おひさま ぽかぽか〜 ふかふかに なるよ〜","niwa.lantern":"ぼーっと するの…うち、すきだなぁ〜","shosai.wdesk":"ごはんの おはなしを かこうかな〜","shosai.bshelf":"りょうりの ほん、あるかな〜","shosai.slamp":"ふぅ〜…おなか すくけど、しずかで いいなぁ〜","shosai.zabuton":"ふかふかだなぁ〜 ちょっと ひとやすみ〜","bedroom.bed":"ごろんと…うち、すぐ ねちゃうよ〜","bedroom.desk":"おにぎりの え、かこうかな〜","bedroom.lamp":"ぽかぽか〜 ほっと するなぁ〜","bedroom.shelf":"おきにいりの レシピノート…あった〜","living.sofa":"ここ、うちの いつもの せきだよ〜","living.table":"おちゃうけ、ならべよっか〜","living.shelf":"りょうりの ほん…ここにも あったんだ〜","kitchen.counter":"うちの ばんだね〜 まかせてまかせて〜","kitchen.stove":"おなべ、ぐつぐつ〜 もうすぐ できるよ〜","kitchen.cupboard":"おさら、いっぱい…ごはん、いっぱい〜","dining.table":"きょうの ごはん、じしん あるよ〜 たべてね〜","dining.hutch":"とくべつな ひの おさらも あるんだ〜","dining.side":"ここに ナフキン いれてたんだ〜","laundry.washer":"せんたく、まかせて〜 ふわふわに なるよ〜","laundry.kago":"せんたくもの、あしたの ぶんも あるよ〜","laundry.sink":"てを あらって、ごはんの じゅんびだね〜","pantry.cans":"かんづめ、うちが かぞえとくね〜","pantry.jars":"ぴかぴかの びん…つけもの、いれようかな〜","pantry.shelf":"おいも、まだ あるね〜 きょうは ふかしいも〜","bedroom.piano":"ぽろん…うち、ドレミ ぐらいしか ひけないや〜","bedroom.mirror":"エプロン、ちゃんと むすべてるかな〜"},"nemu":{"bath.tub":"ふあ…あったかい…ここで ねても いいかな…","bath.sink":"ふあ…ねむい…でも みがかなきゃ…","bath.kago":"ふあ…ぼくの パジャマ、どこかな…","bath.duck":"ふあ…ぷかぷか…いっしょに ゆらゆら…","genkan.shoes":"ふあ…ぼくの くつ…かたほう どこだっけ…","genkan.umbrella":"ふあ…あめの おと、すき…ぼく、かさの なかで ねられそう","genkan.rack":"ふあ…ぼくの パーカー…かけた…っけ…","genkan.bag":"ふあ…まくらも いれて いい？","niwa.engawa":"ふあ…ぽかぽか…ぼく、ここで ひなたぼっこ する…","niwa.flower":"ふあ…おはなも ねむい…？ ぼく、みずを あげるね","niwa.laundry":"ふあ…おひさまの においの ふとん…すき…","niwa.lantern":"ふあ…ぼんやり…ゆめみたい…","shosai.wdesk":"ふあ…ゆめの はなしを かこう…かな…","shosai.bshelf":"ふあ…えほん、ないかな…ねるまえに よむの","shosai.slamp":"ふあ…あかり、やさしい…ねむく…","shosai.zabuton":"ふあ…ふかふか…ここで ねちゃおうかな…","bedroom.bed":"ふあ…おふとん…さいこう…ぼく、おやすみ…","bedroom.desk":"ふあ…おほしさまの え、かこう…","bedroom.lamp":"ふあ…あかり、やさしい…ねむく なる…","bedroom.shelf":"ふあ…おきにいりの オルゴール…","living.sofa":"ふあ…ソファ…ごろんと して いい…？","living.table":"ふあ…テーブルに ほっぺ…ひんやり…","living.shelf":"ふあ…えほん、さがそう…","kitchen.counter":"ふあ…おなべ…ぼく、あらう…","kitchen.stove":"ふあ…いいにおい…おなか、すいた…","kitchen.cupboard":"ふあ…おさら…われないように…そっと…","dining.table":"ふあ…ごはんの まえに…ちょっと ねても…","dining.hutch":"ふあ…ティーセット…きれい…","dining.side":"ふあ…かごの なか…ふかふか…","laundry.washer":"ふあ…ぐるぐる…ねむく…なる…","laundry.kago":"ふあ…かごに はいって…ねても…","laundry.sink":"ふあ…みず…つめたい…めが さめた…","pantry.cans":"ふあ…かんづめ…まくらには…ならない…か","pantry.jars":"ふあ…びんの なか…きらきら…ゆめみたい…","pantry.shelf":"ふあ…かご…ふかふか…","bedroom.piano":"ふあ…ピアノの おと…ねむく なる…","bedroom.mirror":"ふあ…ねぐせ…ついてる…"},"tere":{"bath.tub":"あ…あったかい…ことばが うかんで きます…","bath.sink":"はみがきの あいだに ことばを かんがえるの…すき、です","bath.kago":"あの…私の ハンカチ…ありました…","bath.duck":"あひるさん…あの…かわいい、ですね…","genkan.shoes":"あ…そろえると、きもちが…すっとします…","genkan.umbrella":"あの…あめの ひの さんぽ…すこし、すき、です","genkan.rack":"あ…じゃけっと、しわに ならないように…","genkan.bag":"あの…ノートと ペン…いれて…おきます","niwa.engawa":"あ…おちゃの ゆげが…ことばみたい、です","niwa.flower":"あの…おはなに…話しかけて、みます…","niwa.laundry":"あ…かぜに ゆれて…きれい、です","niwa.lantern":"あの…あかりを みてると…しずかな きもちに…","shosai.wdesk":"あの…私の ことばで…かいて みます…","shosai.bshelf":"あ…この ほん、すき、です…しおり、はさんで…","shosai.slamp":"あの…あかりの した…いちばん、おちつきます","shosai.zabuton":"あ…ちょこんと…ここ、おちつきます","bedroom.bed":"あ…ベッドで…ほんを…よみたい、です","bedroom.desk":"あの…えを かくの…はずかしい、ですけど…","bedroom.lamp":"あ…あかりが…あたたかい、です","bedroom.shelf":"あ…おきにいりの ことばの ノート…","living.sofa":"あの…すみっこに…ちょこんと…すわります","living.table":"あの…テーブルの うえの ほん…ひらいても…？","living.shelf":"あっ…この ほん…ずっと さがして…ました","kitchen.counter":"あの…おてつだい…します…","kitchen.stove":"あの…やけどに…気を つけて…","kitchen.cupboard":"あの…この ティーカップ…すき、です","dining.table":"あの…いただきます…の まえに…てを…あわせて…","dining.hutch":"あの…この おさら…かわいい…です","dining.side":"あの…かごの なかの…ナプキン…そろえます…","laundry.washer":"あの…おとが…ここちよい、です","laundry.kago":"あの…たたむの、てつだいます…","laundry.sink":"あの…ハンカチ…どこに…あった…","pantry.cans":"あの…ラベルを…そろえます…","pantry.jars":"あの…この びん…ならべかた…すてき、です","pantry.shelf":"あの…かごの ふた…しめて…おきます","bedroom.piano":"あの…ひとつだけ…ひいて…みます…","bedroom.mirror":"あの…ほっぺ…あかい、かも…"},"niji":{"bath.tub":"ふむ…湯加減、よろしい。我輩の 日課である","bath.sink":"ふむ、身だしなみは 副管理ボンの たしなみである","bath.kago":"ふむ…洗濯物の 管理も 我輩の しごとであるな","bath.duck":"ふむ…この あひる、観察の かいが ある","genkan.shoes":"ふむ…玄関の くつは、おうちの ようすを うつす 鏡である","genkan.umbrella":"ふむ…雨具は 常に 備えておくものである","genkan.rack":"ふむ…整理整頓は 基本である","genkan.bag":"ふむ…観察日誌も 持っていくとしよう","niwa.engawa":"ふむ…縁側の 一服は 格別である","niwa.flower":"ふむ…花だんの 手入れも 日課である","niwa.laundry":"ふむ…洗濯日和である","niwa.lantern":"ふむ…灯りを 眺め、世を おもう。よい ひとときである","shosai.wdesk":"ふむ…年代記の つづきを 記すとするか","shosai.bshelf":"ふむ…資料集に 加えたい 一冊である","shosai.slamp":"ふむ…静寂こそ 読書の 友である","shosai.zabuton":"ふむ…座して 一息つく。悪くない","bedroom.bed":"ふむ…休息も 務めの うちである","bedroom.desk":"ふむ…絵筆を とるのも 一興である","bedroom.lamp":"ふむ…ともしびの 下で 静かに 過ごす","bedroom.shelf":"ふむ…お気に入りの 年代記…開くとしよう","living.sofa":"ふむ…ここから みなの ようすを 観察できる","living.table":"ふむ…円卓会議といこうではないか","living.shelf":"ふむ…ここには 資料集に ない 一冊が あるな","kitchen.counter":"ふむ…台所は ボン界の 心臓部である","kitchen.stove":"ふむ…火加減が 肝要である","kitchen.cupboard":"ふむ…食器の 配置も 秩序の うちである","dining.table":"ふむ…食卓は 一日の 要である","dining.hutch":"ふむ…由緒ある 食器だな","dining.side":"ふむ…サイドボードの 中身は 把握しておこう","laundry.washer":"ふむ…洗濯機の 回転は 見ていて 飽きぬ","laundry.kago":"ふむ…洗濯物の 山も 日常の 風景である","laundry.sink":"ふむ…清潔は 基本中の 基本である","pantry.cans":"ふむ…備蓄は 副管理ボンの 管轄である","pantry.jars":"ふむ…保存食の びん詰めは 年季が はいっている","pantry.shelf":"ふむ…在庫の確認も 欠かせぬ","bedroom.piano":"ふむ…音色も 世の 記録の ひとつである","bedroom.mirror":"ふむ…身だしなみの 確認は 欠かさぬ"}};
/* bonhouse.js v2072(+食品庫・洗濯洗面所への移動を追加): 部屋ごとの家具・生活道具と、GitHub Actionsで毎日更新する家の出来事 */
(function(){
"use strict";
var BS=window.BonShare;if(!BS||!BS.R||!window.BonHome)return;
var R=BS.R,ids=R.map(function(x){return x.id}),N={oko:"おこ",niko:"にこ",hyoe:"ひょえ",mogu:"もぐ",nemu:"ねむ",tere:"てれ",niji:"にじ"};
var rooms=[{id:"living",name:"みんなの居間",members:["oko","niko","hyoe","nemu","tere","niji"]},{id:"kitchen",name:"台所",members:["mogu"]},{id:"dining",name:"ダイニング",members:["oko","niko","hyoe","mogu","nemu","tere","niji"]},{id:"laundry",name:"洗濯・洗面所",members:[]},{id:"pantry",name:"食品庫",members:["mogu"]},{id:"bath",name:"おふろ・洗面所",members:[]},{id:"genkan",name:"げんかん",members:[]},{id:"niwa",name:"にわ・縁側",members:[]},{id:"shosai",name:"書斎・本だな",members:[]},{id:"oko",name:"おこ個室",members:["oko"]},{id:"niko",name:"にこ個室",members:["niko"]},{id:"hyoe",name:"ひょえ個室",members:["hyoe"]},{id:"mogu",name:"もぐ個室",members:["mogu"]},{id:"nemu",name:"ねむ個室",members:["nemu"]},{id:"tere",name:"てれ個室",members:["tere"]},{id:"niji",name:"にじ個室",members:["niji"]}];
var ROOM_BG={living:"%E5%B1%85%E9%96%93.jpg",kitchen:"%E3%82%AD%E3%83%83%E3%83%81%E3%83%B3.jpg",dining:"%E3%82%BF%E3%82%99%E3%82%A4%E3%83%8B%E3%83%B3%E3%82%AF%E3%82%99.jpg",laundry:"%E6%B4%97%E6%BF%AF%E3%83%BB%E6%B4%97%E9%9D%A2%E6%89%80.jpg",pantry:"%E9%A3%9F%E5%93%81%E5%BA%AB.jpg",bath:"%E3%81%8A%E9%A2%A8%E5%91%82%E5%A0%B4.jpg",genkan:"%E7%8E%84%E9%96%A2.jpg",niwa:"%E5%BA%AD%E3%83%BB%E7%B8%81%E5%81%B4.jpg",shosai:"%E6%9B%B8%E6%96%8E%E3%83%BB%E6%9C%AC%E3%81%A0%E3%81%AA.jpg"};
var current="living",called=[],members=[],timer=null,autoTimer=null,dayEvent=null,eventLogged="",lastAutoDiary=0,autoBusy=false,collabTimers=[],collabSeq=0,lastCollab=0,activities={},activityTimers={};
function setActivity(id,value){activities[id]=value;if(activityTimers[id])clearTimeout(activityTimers[id]);activityTimers[id]=window.setTimeout(function(){delete activities[id];delete activityTimers[id];drawAvatars()},16000);drawAvatars();}
function activityFor(id){return activities[id]||(away(id)&&called.indexOf(id)<0?"おでかけ中":isPresent(id)?"ここにいるよ":"おうちにいるよ");}
function $(id){return document.getElementById(id)}
function el(tag,cls,txt){var n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n}
function byId(id){return R.filter(function(x){return x.id===id})[0]}
function babyOn(){try{return window.BonBaby&&BonBaby.saved()}catch(e){return false}}
function away(id){if(id==="hyoe"&&babyOn())return false;var day=BS.tod4()==="day";return (window.BonReno&&BonReno.away&&BonReno.away(id))||(day&&(id==="hyoe"||id==="niji"))}
function room(id){return rooms.filter(function(x){return x.id===id})[0]||rooms[0]}
function label(id){var r=byId(id);return r?r.nm:"ボン"}
function isPresent(id){return members.indexOf(id)>=0}
function drawCalls(){
 var box=$("bhCalls");if(!box)return;box.innerHTML="";box.appendChild(el("p","bh-call-cap","ボンを よぶ"));
 R.forEach(function(r){var b=el("button","bh-call"+(isPresent(r.id)?" here":""),isPresent(r.id)?"ここに いるよ":N[r.id]+"を よぶ");b.type="button";b.setAttribute("aria-label",label(r.id)+(isPresent(r.id)?"は この部屋に いる":"を この部屋に 呼び出す"));
  b.addEventListener("click",function(){if(isPresent(r.id))return;called.push(r.id);members.push(r.id);try{if(window.BonDiary)BonDiary.add(r.id,room(current).name+"に 呼ばれて やってきた",room(current).name)}catch(e){}
   var log=$("hmLog");if(log){var d=el("div","",label(r.id)+"を "+room(current).name+"に よんだ");log.appendChild(d);while(log.children.length>3)log.removeChild(log.firstChild)}layout()});box.appendChild(b)});
}
function furniture(){
 var stage=$("hmSt");if(!stage)return;
 stage.querySelectorAll(".bh-furniture").forEach(function(x){x.remove()});
 // 背景イラストに家具が描かれている部屋では、重ね置きの家具ボタンを作らない。
 var illustratedRooms={living:1,kitchen:1,dining:1,laundry:1,pantry:1,oko:1,niko:1,hyoe:1,mogu:1,nemu:1,tere:1,niji:1};
 var hsMode=!!illustratedRooms[current];if(hsMode&&(!BH_HS[current]||(current==="hyoe"&&babyOn())))return;
 var items=hsMode?BH_HS[current].map(function(h){return [h[0],h[1]]}):current==="living"?[["rug","ラグ"],["sofa","ソファ"],["table","テーブル"],["shelf","本だな"]]
 :current==="kitchen"?[["counter","ながし台"],["stove","コンロ"],["cupboard","食器だな"],["basket","かご"]]
 :current==="bath"?[["tub","ゆぶね"],["sink","洗面台"],["kago","せんたくかご"],["duck","あひるさん"]]
 :current==="genkan"?[["shoes","くつ"],["umbrella","かさ"],["rack","コートかけ"],["bag","おでかけ リュック"]]
 :current==="niwa"?[["engawa","縁側"],["flower","花だん"],["laundry","せんたくもの"],["lantern","とうろう"]]
 :current==="shosai"?[["wdesk","つくえ"],["bshelf","ほんだな"],["slamp","スタンドライト"],["zabuton","ざぶとん"]]
 :[["bed","ベッド"],["desk","つくえ"],["lamp","ランプ"],["shelf","たな"]];
 var actions={
 living:{rug:"ラグの上で ごろりと くつろいだ",sofa:"ソファに すわって ひとやすみした",table:"テーブルを かこんで おしゃべりした",shelf:"本だなから 本をえらんで よみはじめた"},
 kitchen:{counter:"台所で お料理のしたくをした",stove:"おなべを ことこと まぜた",cupboard:"食器を ならべて じゅんびした",basket:"かごから 食材をえらんだ"},
 bath:{tub:"ゆぶねに つかって ほかほか した",sink:"洗面台で はみがきを した",kago:"せんたくかごを のぞいて みた",duck:"あひるさんを ぷかぷか うかべて あそんだ"},
 genkan:{shoes:"くつを そろえて ならべた",umbrella:"かさを ひらいて くるくる まわした",rack:"コートかけに じゃけっとを かけた",bag:"おでかけの リュックを せおってみた"},
 niwa:{engawa:"縁側に すわって おちゃを のんだ",flower:"花だんに じょうろで みずを あげた",laundry:"せんたくものを ぱたぱた ほした",lantern:"とうろうを ながめて ぼーっと した"},
 shosai:{wdesk:"つくえで ものがたりを かきはじめた",bshelf:"ほんだなから ぶあつい ほんを ぬきだした",slamp:"スタンドライトの したで しずかに よんだ",zabuton:"ざぶとんに ちょこんと すわって ひとやすみした"},
 dining:{table:"テーブルに ついて おちゃを のんだ",hutch:"食器だなの おさらを ながめた",side:"サイドボードの かごを のぞいた"},
 laundry:{washer:"せんたくきの ふたを あけて のぞいた",kago:"せんたくかごを かかえて はこんだ",sink:"洗面台で てを あらった"},
 pantry:{cans:"かんづめを ならべて かぞえた",jars:"ガラスびんを ながめて えらんだ",shelf:"たなの かごを のぞいて みた"},
 bedroom:{bed:"ベッドで ごろんと ひとやすみした",desk:"つくえで おえかきを はじめた",lamp:"ランプを つけて すごした",shelf:"たなから お気に入りを とりだした",piano:"ピアノの けんばんを ぽろんと おした",mirror:"かがみで おしゃれを チェックした"}
};
items.forEach(function(x){
 var f=el("button","bh-furniture bh-"+x[0]+(hsMode?" bh-hs":""));f.type="button";if(hsMode){var hh=BH_HS[current].filter(function(q){return q[0]===x[0]})[0];f.style.cssText="position:absolute;left:"+hh[2]+"%;top:"+hh[3]+"%;width:"+hh[4]+"%;height:"+hh[5]+"%"}
 var action=(actions[current]||actions.bedroom)[x[0]]||x[1]+"を つかった";
 f.title=x[1]+"："+action;f.setAttribute("aria-label",f.title);
 f.addEventListener("click",function(){
  var actor=members.length?members[Math.floor(Math.random()*members.length)]:null;
  if(!actor){var note=$("bhRoomNote");if(note)note.textContent="まずは ボンを よんでみよう。";return}
  var note=$("bhRoomNote");if(note){note.textContent=label(actor)+"が "+action+"よ。";var vl=null;try{var bb=(window.BonBaby&&BonBaby.saved&&BonBaby.saved());vl=(actor==="hyoe"&&bb)?null:(BH_VOICE[actor]||{})[(/^(oko|niko|hyoe|mogu|nemu|tere|niji)$/.test(current)?"bedroom":current)+"."+x[0]]}catch(e){}if(vl)note.textContent+="　"+label(actor)+"「"+vl+"」"}
  var log=$("hmLog");if(log){var entry=el("div","",label(actor)+"が "+action);log.appendChild(entry);while(log.children.length>3)log.removeChild(log.firstChild)}
  try{if(window.BonDiary)BonDiary.add(actor,action,room(current).name)}catch(e){}
  var activity=x[0]==="tub"?"おふろ中":x[0]==="sink"?"はみがき中":x[0]==="engawa"?"ひなたぼっこ":x[0]==="flower"||x[0]==="laundry"?"おにわしごと":x[0]==="wdesk"||x[0]==="bshelf"||x[0]==="slamp"?"よみもの中":x[0]==="shoes"||x[0]==="bag"||x[0]==="umbrella"?"おでかけ前":x[0]==="bed"?"おひるね":x[0]==="desk"?"おえかき":x[0]==="stove"||x[0]==="counter"?"お料理":x[0]==="cupboard"||x[0]==="basket"?"お手伝い":x[0]==="table"?"おしゃべり":x[0]==="rug"||x[0]==="sofa"?"くつろぎ中":"あそび中";setActivity(actor,activity);
  f.classList.add("used");window.setTimeout(function(){f.classList.remove("used")},450);
 });
 stage.insertBefore(f,stage.querySelector(".dim"));
});
}
function syncRoomTabs(){var tabs=$("bhRooms");if(!tabs)return;tabs.querySelectorAll("button").forEach(function(b){var on=b.dataset.room===current;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false")});}
function drawAvatars(){var faces=$("bhFaces");if(!faces)return;faces.querySelectorAll(".bh-face").forEach(function(b){var id=b.dataset.bon,src=$("hmb-"+id);b.classList.toggle("active",current===id);b.classList.toggle("away",away(id)&&called.indexOf(id)<0);b.classList.toggle("present",isPresent(id));var status=b.querySelector(".bh-face-status");if(status)status.textContent=activityFor(id);var old=b.querySelector(".bh-avatar-face");if(src&&old){var fresh=src.cloneNode(true);fresh.removeAttribute("id");fresh.querySelectorAll("[id]").forEach(function(n){n.removeAttribute("id")});fresh.classList.add("bh-avatar-face");fresh.setAttribute("aria-hidden","true");fresh.style.cssText+=";position:relative!important;left:auto!important;top:auto!important;right:auto!important;bottom:auto!important;width:42px!important;height:42px!important;display:block!important;margin:0 auto!important;transform:none!important;pointer-events:none!important";b.replaceChild(fresh,old)}});}
function ensureCare(){
 if(!babyOn()||members.indexOf("hyoe")<0||members.length>1)return;
 var cand=ids.filter(function(x){return x!=="hyoe"&&!away(x)});if(!cand.length)cand=ids.filter(function(x){return x!=="hyoe"});
 var c=cand[Math.floor(Math.random()*cand.length)];if(!c)return;
 members.push(c);called.push(c);
 var log=$("hmLog");if(log){var d=el("div","","🍼 "+label(c)+"が ひょえボン(ほやほや)を みていてくれるよ");log.appendChild(d);while(log.children.length>3)log.removeChild(log.firstChild)}
}
function layout(){
 var stage=$("hmSt");if(!stage)return;
 ensureCare();
 ids.forEach(function(id){var b=$("hmb-"+id);if(!b)return;if(!window.BonHouseAutonomy)b.style.display=isPresent(id)?"block":"none";b.classList.toggle("away",away(id)&&called.indexOf(id)<0)});
 var illustratedRooms={living:1,kitchen:1,dining:1,laundry:1,pantry:1,bath:1,genkan:1,oko:1,niko:1,hyoe:1,mogu:1,nemu:1,tere:1,niji:1};
 var illustrated=!!illustratedRooms[current];
 var pos=members.length===1?[[44,76]]:members.length===2?[[36,76],[52,76]]:[[4,76],[18,76],[32,76],[46,76],[60,76],[74,76],[88,76]];
 members.forEach(function(id,i){var p=illustrated?(pos[i]||[44,76]):([[22,64],[50,62],[78,64],[18,91],[39,91],[61,91],[82,91]][i]||[50,90]),b=$("hmb-"+id);if(!b)return;b.style.width=illustrated?(id==="hyoe"&&babyOn()?"10%":"12%"):"18%";b.style.left=p[0]+"%";b.style.top=p[1]+"%"});
 stage.classList.remove("house-kitchen","house-dining","house-bedroom","house-living","house-bath","house-genkan","house-niwa","house-shosai","house-laundry","house-pantry");stage.classList.add(current==="kitchen"?"house-kitchen":current==="dining"?"house-dining":current==="living"?"house-living":/^(bath|genkan|niwa|shosai|laundry|pantry)$/.test(current)?"house-"+current:"house-bedroom");
 var roomImage=ROOM_BG[current]||"";stage.classList.toggle("room-image-active",!!roomImage);stage.style.backgroundImage=roomImage?'url("'+roomImage+'")':"";stage.style.backgroundSize=roomImage?"100% 100%":"";stage.style.backgroundPosition=roomImage?"center":"";stage.style.backgroundRepeat=roomImage?"no-repeat":"";
 var t=$("bhRoomName");if(t)t.textContent=room(current).name;
 var note=$("bhRoomNote");if(note){if(!members.length)note.textContent="いまは だれも いないみたい。ボンを よんでみよう。";else if(current==="kitchen")note.textContent=members.indexOf("mogu")>=0?"もぐボンが 台所に 立っているよ。":"台所は ひとやすみ中。";else if(current==="dining")note.textContent="ごはんの 時間になると、みんなが ここへ集まるよ。";else if(current==="living")note.textContent="居間では みんなが のんびり すごしているよ。";else if(current==="bath")note.textContent="ほかほか。おふろ・洗面所は ゆげで あったかいよ。";else if(current==="genkan")note.textContent="げんかん。でかける ボンも かえってくる ボンも、ここで ひとやすみ。";else if(current==="niwa")note.textContent="にわと縁側。ひなたぼっこに ぴったりだよ。";else if(current==="shosai")note.textContent="書斎。しずかに 本を よんだり、ものがたりを かいたり。";else if(current==="laundry")note.textContent="洗濯・洗面所。洗濯や身じたくを する場所だよ。";else if(current==="pantry")note.textContent="食品庫。もぐボンが 買ってきた食料を しまう場所だよ。";else note.textContent="この部屋の ボンは、いま 何をしているかな？"}
 furniture();drawCalls();drawAvatars();syncRoomTabs();
}
function choose(id){cancelCollaborative();autoBusy=false;current=id;called=[];var base=room(id).members.slice();if(id==="laundry"||id==="pantry"){try{var autoState=window.BonHouseAutonomy&&window.BonHouseAutonomy.getState();if(autoState&&autoState.residents)base=ids.filter(function(x){return autoState.residents[x]&&autoState.residents[x].room===id})}catch(e){}}
 if(id==="living"){if(away("hyoe"))base=base.filter(function(x){return x!=="hyoe"});if(away("niji"))base=base.filter(function(x){return x!=="niji"});if(Math.random()<.35)base.push("mogu")}
 else if(id==="bath"){var bp=ids.filter(function(x){return !away(x)});base=[];if(Math.random()<.7&&bp.length)base.push(bp[Math.floor(Math.random()*bp.length)])}
 else if(id==="genkan"){var gp=ids.filter(function(x){return !away(x)});base=[];if(Math.random()<.8&&gp.length)base.push(gp[Math.floor(Math.random()*gp.length)])}
 else if(id==="niwa"){var np=["niko","nemu","mogu","tere","niji","oko"].filter(function(x){return !away(x)});base=[];if(np.length)base.push(np[Math.floor(Math.random()*np.length)]);if(Math.random()<.4&&np.length>1)base.push(np[Math.floor(Math.random()*np.length)])}
 else if(id==="shosai"){var sp=["tere","hyoe","nemu","niji","oko"].filter(function(x){return !away(x)});base=[];if(sp.length)base.push(sp[Math.floor(Math.random()*sp.length)])}
 else if(id==="kitchen"){base=Math.random()<.88?["mogu"]:[];if(Math.random()<.28)base.push("niko")}
 else if(ids.indexOf(id)>=0)base=away(id)?[]:[id];
 members=base.filter(function(x,i,a){return a.indexOf(x)===i});try{localStorage.setItem("bm-house-room",current)}catch(e){}layout();
}
function cancelCollaborative(){
 collabSeq++;collabTimers.forEach(function(t){clearTimeout(t)});collabTimers=[];
}
function collabLog(textValue,who,where){
 var note=$("bhRoomNote");if(note)note.textContent=textValue;
 var log=$("hmLog");if(log){var entry=el("div","",textValue);log.appendChild(entry);while(log.children.length>3)log.removeChild(log.firstChild)}
 try{if(window.BonDiary&&who)BonDiary.add(who,textValue,where||room(current).name)}catch(e){}
}
function collabMove(id,x,y,mark){
 var b=$("hmb-"+id);if(!b)return;
 b.style.display="block";b.style.left=x+"%";b.style.top=y+"%";
 var bd=b.querySelector(".bd");if(bd){if(bd.dataset.collabOld===undefined)bd.dataset.collabOld=bd.textContent;bd.textContent=mark||"♪";bd.style.display=""}
}
function collabKitchen(){
 if(current!=="kitchen"||members.indexOf("mogu")<0||Date.now()-lastCollab<4*60000)return false;
 var eligible=["niko","oko","tere","hyoe","nemu","niji"].filter(function(id){return !away(id)||isPresent(id)});
 if(!eligible.length)return false;
 var helper=members.filter(function(id){return id!=="mogu"})[0];
 if(!helper){helper=eligible[Math.floor(Math.random()*eligible.length)];members.push(helper);called.push(helper);layout()}
 var peeker=null;
 if(Math.random()<.42){var peekers=["hyoe","tere","niko"].filter(function(id){return id!==helper&&(!away(id)||isPresent(id))});if(peekers.length){peeker=peekers[Math.floor(Math.random()*peekers.length)];if(!isPresent(peeker)){members.push(peeker);called.push(peeker);layout()}}}
 lastCollab=Date.now();autoBusy=true;cancelCollaborative();var token=collabSeq;
 collabMove("mogu",30,72,"♪");setActivity("mogu","お料理中");collabLog("もぐボンが 台所で 料理を はじめた。", "mogu","台所");
 function later(ms,fn){collabTimers.push(window.setTimeout(function(){if(token!==collabSeq||current!=="kitchen")return;fn()},ms))}
 later(2600,function(){
  collabMove(helper,55,67,"♪");setActivity(helper,"お手伝い中");
  collabLog(label(helper)+"が 台所へやってきて、食器や 料理の じゅんびを 手伝った。",helper,"台所");
  try{if(window.BonExtra&&window.BonExtra.rel)window.BonExtra.rel("mogu",helper,"いっしょに 食事の じゅんびを した")}catch(e){}
 });
 if(peeker)later(5100,function(){
  collabMove(peeker,83,58,"!");setActivity(peeker,"のぞき見中");
  collabLog(label(peeker)+"が 料理の いいにおいに さそわれて、台所を のぞきにきた。",peeker,"台所");
 });
 later(7900,function(){
  var group=["mogu",helper];if(peeker)group.push(peeker);
  group.forEach(function(id,i){collabMove(id,[25,48,76][i]||50, i===0?73: i===1?75:72,"♥");setActivity(id,"できたてを ならべている")});
  collabLog("料理が できあがった。もぐボンたちは、ダイニングへ運ぶ準備をしている。","mogu","台所");
  group.forEach(function(id){try{if(window.BonDiary)BonDiary.add(id,"みんなの ごはんを じゅんびした","台所")}catch(e){}});
 });
 later(11200,function(){
  members.forEach(function(id){var b=$("hmb-"+id),bd=b&&b.querySelector(".bd");if(bd&&bd.dataset.collabOld!==undefined){bd.textContent=bd.dataset.collabOld;delete bd.dataset.collabOld}});
  autoBusy=false;layout();collabTimers=[];
 });
 return true;
}
function animateHouseBon(id,b){
 if(!b||!b.animate)return;
 if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 var frames,duration=1450;
 if(id==="hyoe"){
  frames=[
   {transform:"translate(-2px,0) rotate(0deg) scale(1,1)"},
   {transform:"translate(-13px,-8px) rotate(-90deg) scale(1.04,.96)"},
   {transform:"translate(10px,0) rotate(-180deg) scale(.96,1.04)"},
   {transform:"translate(-8px,-7px) rotate(-270deg) scale(1.04,.96)"},
   {transform:"translate(2px,0) rotate(-360deg) scale(1,1)"}
  ];duration=1750;
 }else if(id==="oko"){
  frames=[{transform:"translateY(0) rotate(0) scale(1,1)"},{transform:"translate(-5px,-5px) rotate(-9deg) scale(1.03,.98)"},{transform:"translate(5px,0) rotate(7deg) scale(.98,1.03)"},{transform:"translateY(0) rotate(0) scale(1,1)"}];
 }else if(id==="niko"){
  frames=[{transform:"translateY(0) rotate(0) scale(1,1)"},{transform:"translateY(-12px) rotate(-5deg) scale(1.04,.97)"},{transform:"translateY(-3px) rotate(5deg) scale(.98,1.03)"},{transform:"translateY(0) rotate(0) scale(1,1)"}];
 }else if(id==="mogu"){
  frames=[{transform:"translateY(0) scale(1,1)"},{transform:"translateY(-7px) scale(1.08,.9)"},{transform:"translateY(0) scale(.94,1.08)"},{transform:"translateY(-3px) scale(1.03,.98)"},{transform:"translateY(0) scale(1,1)"}];
 }else if(id==="nemu"){
  frames=[{transform:"translateY(0) rotate(0) scale(1,1)"},{transform:"translateY(3px) rotate(-7deg) scale(1,.98)"},{transform:"translateY(-5px) rotate(5deg) scale(1.02,1)"},{transform:"translateY(0) rotate(0) scale(1,1)"}];duration=1900;
 }else if(id==="tere"){
  frames=[{transform:"translateX(0) rotate(0) scale(1,1)"},{transform:"translateX(-8px) rotate(-5deg) scale(.98,1.02)"},{transform:"translateX(7px) rotate(5deg) scale(1.03,.98)"},{transform:"translateX(0) rotate(0) scale(1,1)"}];
 }else{
  frames=[{transform:"translateY(0) rotate(0) scale(1,1)"},{transform:"translateY(-8px) rotate(3deg) scale(1.03,.98)"},{transform:"translateY(-2px) rotate(-3deg) scale(.98,1.02)"},{transform:"translateY(0) rotate(0) scale(1,1)"}];
 }
 try{b.getAnimations().forEach(function(a){a.cancel()})}catch(e){}
 b.style.transformOrigin="50% 88%";
 b.animate(frames,{duration:duration,easing:"cubic-bezier(.34,1.56,.64,1)",iterations:1});
}
function autonomousAct(){
 var sel=$("ohSel");
 if(document.hidden||!sel||sel.hidden||!members.length||autoBusy)return;
 if(Math.random()>.72)return;
 var actor=members[Math.floor(Math.random()*members.length)];
 if(away(actor)&&called.indexOf(actor)<0)return;
 var personal=current===actor?({
  oko:[["oko_pout","（ほっぺ、ぷくっ）",[50,72]],["oko_tidy","（つくえ、きちん）",[76,72]],["oko_peek","（窓の外、ちらり）",[25,54]]],
  niko:[["niko_praise","（鏡にむかって、にっこり）",[50,70]],["niko_flower","（お花、かざりつけ）",[76,72]],["niko_wave","（ぬいぐるみに、ふりふり）",[25,56]]],
  hyoe:[["hyoe_plush","（ぬいぐるみ、ぎゅ）",[50,72]],["hyoe_hide","（クッションのかげから、ちらり）",[76,72]],["hyoe_draw","（クレヨン、おえかき）",[25,56]],["hyoe_near","（みんなのそばに、ちょこん）",[38,74]],["hyoe_blocks","（つみき、ならべならべ）",[72,56]],["hyoe_snack","（おやつ、ひとくち）",[52,42]]],
  mogu:[["mogu_snack","（おやつ、もぐもぐ）",[50,72]],["mogu_stock","（おやつのたな、じーっ）",[76,72]],["mogu_rest","（おなか、ぽんぽん）",[25,56]]],
  nemu:[["nemu_nap","（ベッドで、すやすや）",[50,74]],["nemu_yawn","（ふわぁ、と あくび）",[76,72]],["nemu_pillow","（まくら、ぎゅ）",[25,56]]],
  tere:[["tere_peek","（カーテンのかげから、ちらり）",[50,72]],["tere_letter","（お手紙、かきかき）",[76,72]],["tere_flower","（お花に、お水）",[25,56]]],
  niji:[["niji_read","（本をひらいて、読書）",[50,72]],["niji_rainbow","（虹色の小石、じーっ）",[76,72]],["niji_note","（資料集、かきかき）",[25,56]]]
})[actor]:null;
 var choices=personal||(current==="living"?[
  ["sofa","ソファに すわって ひとやすみした",[18,68]],
  ["rug","ラグの上で ごろりと くつろいだ",[50,78]],
  ["table","テーブルの そばで のんびり おしゃべりした",[80,70]],
  ["shelf","本だなから 本をえらんで よみはじめた",[88,40]]
 ]:current==="kitchen"?[
  ["counter","ながし台で お料理のしたくを はじめた",[30,72]],
  ["stove","コンロの前で おなべを ことこと まぜている",[80,72]],
  ["cupboard","食器だなから おさらを とりだした",[25,40]],
  ["basket","かごの中の 食材を のぞいている",[82,42]]
 ]:[
  ["bed","ベッドに ちょこんと すわって ひとやすみした",[32,70]],
  ["desk","つくえで おえかきを はじめた",[80,72]],
  ["lamp","ランプの あかりの下で すごしている",[78,40]],
  ["shelf","たなから お気に入りを とりだした",[85,40]]
 ]);
 var pick=choices[Math.floor(Math.random()*choices.length)],b=$("hmb-"+actor),bd=b&&b.querySelector(".bd"),old=bd?bd.textContent:"";
 var activity=pick[0]==="bed"?"おひるね":pick[0]==="desk"?"おえかき":pick[0]==="counter"||pick[0]==="stove"?"お料理中":pick[0]==="cupboard"||pick[0]==="basket"?"お手伝い中":pick[0]==="sofa"||pick[0]==="rug"?"くつろぎ中":pick[0]==="table"?"おしゃべり中":"あそび中";var personalActivity={oko_pout:"ぷんぷん中",oko_tidy:"おかたづけ中",oko_peek:"窓辺で観察中",niko_praise:"自分をほめほめ中",niko_flower:"お花のおせわ中",niko_wave:"ごあいさつ中",hyoe_plush:"ぬいぐるみをぎゅっ",hyoe_hide:"みんなの様子を確認中",hyoe_draw:"おえかき中",hyoe_near:"みんなのそばで安心中",hyoe_blocks:"つみきあそび中",hyoe_snack:"おやつ休憩中",mogu_snack:"おやつをもぐもぐ",mogu_stock:"おやつを物色中",mogu_rest:"食後のひとやすみ",nemu_nap:"すやすや中",nemu_yawn:"ねむねむ中",nemu_pillow:"まくらと休憩中",tere_peek:"そっと様子見中",tere_letter:"お手紙中",tere_flower:"お花のおせわ中",niji_read:"読書中",niji_rainbow:"小石を観察中",niji_note:"資料をまとめ中"};if(personalActivity[pick[0]])activity=personalActivity[pick[0]];setActivity(actor,activity);
 autoBusy=true;
 if(b){b.style.left=pick[2][0]+"%";b.style.top=pick[2][1]+"%";animateHouseBon(actor,b);if(bd){var marks={oko_pout:"💢",oko_tidy:"✦",oko_peek:"!",niko_praise:"♥",niko_flower:"✿",niko_wave:"♥",hyoe_plush:"♡",hyoe_hide:"!",hyoe_draw:"✎",hyoe_near:"♡",hyoe_blocks:"▦",hyoe_snack:"♪",mogu_snack:"🍪",mogu_stock:"🍡",mogu_rest:"♪",nemu_nap:"Z",nemu_yawn:"Z",nemu_pillow:"♡",tere_peek:"…",tere_letter:"✉",tere_flower:"✿",niji_read:"📖",niji_rainbow:"🌈",niji_note:"✎"};bd.textContent=marks[pick[0]]||"♪";bd.style.display=""}}
 var note=$("bhRoomNote");if(note)note.textContent=label(actor)+"\n"+pick[1];
 var log=$("hmLog");if(log){var entry=el("div","",label(actor)+"が "+pick[1]);log.appendChild(entry);while(log.children.length>3)log.removeChild(log.firstChild)}
 if(Date.now()-lastAutoDiary>4*60000){
  lastAutoDiary=Date.now();
  try{if(window.BonDiary)BonDiary.add(actor,pick[1],room(current).name)}catch(e){}
 }
 window.setTimeout(function(){
  var live=$("hmb-"+actor);
  if(live){var pos=[[22,64],[50,62],[78,64],[18,91],[39,91],[61,91],[82,91]],idx=members.indexOf(actor),p=pos[idx]||[50,90];live.style.left=p[0]+"%";live.style.top=p[1]+"%";var badge=live.querySelector(".bd");if(badge)badge.textContent=old}
  autoBusy=false;
 },6500);
}
function scheduleAutonomous(){
 if(autoTimer)clearTimeout(autoTimer);
 autoTimer=window.setTimeout(function(){
  if(window.BonHouseAutonomy){ return; }
  var sel=$("ohSel");
  if(!document.hidden&&sel&&!sel.hidden&&current==="kitchen"&&Math.random()<.55&&collabKitchen()){
   /* 台所の共同調理イベントを優先 */
  }else{
   autonomousAct();
  }
  scheduleAutonomous();
 },26000+Math.random()*17000);
}
function renderDay(){
 var box=$("bhDay");if(!box)return;box.innerHTML="";
 if(!dayEvent){box.appendChild(el("b","","きょうの ボンたちのおうち"));box.appendChild(el("p","","きょうの 出来事を じゅんびしているよ。"));return}
 box.appendChild(el("b","","きょうの ボンたちのおうち・"+dayEvent.title));
 box.appendChild(el("p","bh-day-desc",dayEvent.action));
 if(dayEvent.line)box.appendChild(el("p","bh-day-line","「"+dayEvent.line+"」"));
 var who=(dayEvent.participants||[]).map(function(id){return N[id]||id}).join("・");
 if(who)box.appendChild(el("small","",who+" ／ "+dayEvent.room_name));
 try{var k=dayEvent.date+"|"+dayEvent.title;if(eventLogged!==k){eventLogged=k;if(localStorage.getItem("bm-house-day-log")!==k){localStorage.setItem("bm-house-day-log",k);if(window.BonDiary&&dayEvent.participants&&dayEvent.participants[0])BonDiary.add(dayEvent.participants[0],"ボンたちのおうちの きょうの出来事："+dayEvent.title+"。"+dayEvent.action,dayEvent.room_name)}}}catch(e){}
}
function loadDay(){fetch("bonhouse-day.json?v=1642",{cache:"no-store"}).then(function(r){if(!r.ok)throw Error("daily file");return r.json()}).then(function(x){var today=new Date().toLocaleDateString("sv-SE",{timeZone:"Asia/Tokyo"});if(x.date!==today)throw Error("date mismatch");dayEvent=x;renderDay()}).catch(function(){var today=new Date().toLocaleDateString("sv-SE",{timeZone:"Asia/Tokyo"});dayEvent={date:today,title:"いつもの くらし",room_name:"みんなの居間",participants:["mogu"],action:"もぐボンが 台所を ととのえ、みんなの ごはんの じゅんびを しているよ。",line:"みんなで たべると おいしいよ〜"};renderDay()})}
function enhance(){
 var box=$("hmBox"),stage=$("hmSt");if(!box||!stage||$("bhRooms"))return;
 var panel=el("section","bh-house"),head=el("div","bh-head");head.appendChild(el("h3","","ボンたちのおうち"));head.appendChild(el("p","","ひとつ屋根の下で、7人が それぞれの時間を すごしているよ。"));panel.appendChild(head);
 var faces=el("div","bh-faces");faces.id="bhFaces";faces.setAttribute("aria-label","ボンたちの顔。押すと個室へ移動するよ");
 R.forEach(function(r){var b=el("button","bh-face");b.type="button";b.dataset.bon=r.id;b.setAttribute("aria-label",r.nm+"の部屋へ");var src=$("hmb-"+r.id),face=src&&src.cloneNode(true);
  if(face){face.removeAttribute("id");face.querySelectorAll("[id]").forEach(function(n){n.removeAttribute("id")});face.classList.add("bh-avatar-face");face.setAttribute("aria-hidden","true");face.style.cssText+=";position:relative!important;left:auto!important;top:auto!important;right:auto!important;bottom:auto!important;width:42px!important;height:42px!important;display:block!important;margin:0 auto!important;transform:none!important;pointer-events:none!important";}
  else face=el("span","bh-face-fallback",r.nm.slice(0,1));
  b.appendChild(face);b.appendChild(el("span","bh-face-name",N[r.id]));b.appendChild(el("span","bh-face-status","おうち"));b.addEventListener("click",function(){var hb=$("hmb-"+r.id);if(hb){hb.click();return}choose(r.id);if(window.BonHouseAutonomy)window.BonHouseAutonomy.openBon(r.id);else syncRoomTabs()});faces.appendChild(b)
 });panel.appendChild(faces);
 var day=el("div","bh-day");day.id="bhDay";panel.appendChild(day);
 var title=el("h4","bh-room-name","みんなの居間");title.id="bhRoomName";panel.appendChild(title);
 var tabs=el("div","bh-rooms");tabs.id="bhRooms";tabs.setAttribute("role","group");tabs.setAttribute("aria-label","部屋を えらぶ");
 rooms.forEach(function(r){if(/^(oko|niko|hyoe|mogu|nemu|tere|niji)$/.test(r.id))return;var txt=r.id==="living"?"居間":r.id==="kitchen"?"台所":r.id==="dining"?"ダイニング":r.id==="laundry"?"洗濯・洗面所":r.id==="pantry"?"食品庫":r.id==="bath"?"おふろ":r.id==="genkan"?"げんかん":r.id==="niwa"?"にわ・縁側":r.id==="shosai"?"書斎":N[r.id]+"の部屋",b=el("button","bh-room",txt);b.type="button";b.dataset.room=r.id;b.addEventListener("click",function(){choose(r.id);tabs.querySelectorAll("button").forEach(function(x){var on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on?"true":"false")})});b.setAttribute("aria-pressed",r.id==="living"?"true":"false");if(r.id==="living")b.classList.add("on");tabs.appendChild(b)});
 panel.appendChild(tabs);var note=el("p","bh-room-note","");note.id="bhRoomNote";panel.appendChild(note);var calls=el("div","bh-calls");calls.id="bhCalls";panel.appendChild(calls);box.appendChild(panel);
 var style=el("style");style.textContent='.bh-face-status{display:block;max-width:100%;font-size:9px;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.82}.bh-faces{position:sticky;top:8px;z-index:12;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;margin:8px -3px 10px;padding:7px 3px;background:var(--card,#FFF8EA);border:1.5px solid var(--ochre-soft,#EAD9B2);border-radius:13px;box-shadow:0 3px 8px rgba(46,36,28,.12)}.bh-face{min-width:0;min-height:62px;padding:3px 1px;border:2px solid transparent;border-radius:10px;background:transparent;color:var(--ink,#2E241C);font:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px}.bh-face.active{border-color:var(--khaki,#55602A);background:var(--ochre-soft,#EAD9B2)}.bh-face.away{opacity:.48;filter:grayscale(.65)}.bh-face.present:not(.away){background:#fff8e8}.bh-face-name{font-size:11px;line-height:1.2;white-space:nowrap}.bh-face-fallback{width:42px;height:42px;display:grid;place-items:center;border:2px solid var(--ink);border-radius:50%;font-size:20px}.bh-avatar-face{max-width:100%;object-fit:contain}.bh-avatar-face img{max-width:100%;max-height:100%;object-fit:contain}@media(max-width:380px){.bh-faces{gap:0;padding:6px 1px}.bh-face{min-height:58px}.bh-face-name{font-size:10px}}.bh-house{margin:12px 0 4px;padding:12px;border:2.5px solid var(--ink,#2E241C);border-radius:15px;background:var(--card,#FFF8EA);box-shadow:3px 3px 0 rgba(46,36,28,.14)}.bh-head h3{margin:0;font-size:20px}.bh-head p,.bh-room-note{margin:3px 0 8px;font-size:13px;line-height:1.6;white-space:pre-line}.bh-day{margin:8px 0;padding:9px 11px;border:1.8px dashed var(--ink);border-radius:11px;background:#fff9e9;font-size:14px;line-height:1.6}.bh-day p{margin:3px 0;white-space:pre-line}.bh-day small{font-size:11px;opacity:.7}.bh-day-line{font-style:italic}.bh-room-name{margin:8px 0 6px;font-size:18px}.bh-rooms{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:3px 2px 9px;overflow:visible}.bh-room{min-width:0;min-height:44px;padding:5px 4px;white-space:normal;line-height:1.3;border:2px solid var(--ink);border-radius:999px;background:var(--ochre-soft);font:inherit;font-size:13px;color:var(--ink)}.bh-room.on{background:var(--khaki);color:#fff}.bh-calls{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.bh-call{min-height:40px;padding:4px;border:1.8px solid var(--ink);border-radius:9px;background:#fff;font:inherit;font-size:12px;color:var(--ink)}.bh-call.here{background:var(--ochre-soft);opacity:.75}.hmst.house-kitchen{background:linear-gradient(#FFF0D5 0 55%,#C99A5D 55%)}.hmst.house-bedroom{background:linear-gradient(#E8E1F2 0 55%,#B69C80 55%)}.hmst.house-living{background:linear-gradient(#FFF3D6 0 56%,#E4C493 56%)}.bh-furniture{position:absolute;z-index:1;display:block;pointer-events:auto;filter:drop-shadow(1px 2px 0 rgba(46,36,28,.18))}.bh-rug{left:28%;bottom:4%;width:44%;height:15%;border:3px solid #8B6245;border-radius:50%;background:repeating-linear-gradient(0deg,#D8B58C 0 5px,#EAD2AE 5px 10px)}.bh-sofa{left:5%;bottom:23%;width:27%;height:17%;border:3px solid #76533D;border-radius:12px 12px 5px 5px;background:#C58C68}.bh-sofa:after{content:"";position:absolute;left:8%;right:8%;top:18%;height:55%;border-radius:8px;background:#E3B18C}.bh-table{right:8%;bottom:25%;width:24%;height:7%;border:3px solid #76533D;border-radius:50%;background:#C99562}.bh-shelf{right:5%;top:18%;width:15%;height:26%;border:3px solid #76533D;background:repeating-linear-gradient(0deg,#A9794E 0 4px,#D9B28A 4px 8px)}.bh-counter{left:6%;bottom:24%;width:54%;height:15%;border:3px solid #76533D;border-radius:6px;background:#D5A66F}.bh-stove{right:7%;bottom:24%;width:29%;height:18%;border:3px solid #76533D;border-radius:7px;background:#B6A69A}.bh-stove:before,.bh-stove:after{content:"";position:absolute;top:15%;width:28%;height:25%;border:2px solid #59483B;border-radius:50%;background:#5D514A}.bh-stove:before{left:13%}.bh-stove:after{right:13%}.bh-cupboard{left:8%;top:16%;width:31%;height:24%;border:3px solid #76533D;background:repeating-linear-gradient(90deg,#C18D5C 0 46%,#79543B 46% 50%)}.bh-basket{right:10%;top:18%;width:18%;height:14%;border:3px solid #986A40;border-radius:4px 4px 12px 12px;background:repeating-linear-gradient(90deg,#D6B27E 0 5px,#B98B55 5px 8px)}.bh-bed{left:9%;bottom:23%;width:47%;height:20%;border:3px solid #76533D;border-radius:12px 12px 5px 5px;background:#A9B9D1}.bh-bed:after{content:"";position:absolute;left:7%;top:12%;width:34%;height:45%;border-radius:8px;background:#F5F0E6}.bh-desk{right:7%;bottom:23%;width:28%;height:9%;border:3px solid #76533D;background:#C99562}.bh-lamp{right:18%;top:12%;width:5%;height:22%;border-left:3px solid #76533D}.bh-lamp:before{content:"";position:absolute;left:-13px;top:-5px;width:28px;height:18px;border:2px solid #76533D;border-radius:50% 50% 4px 4px;background:#F2D58B}.bh-furniture{opacity:.92;padding:0;cursor:pointer;appearance:none;transition:filter .15s,transform .15s}.bh-furniture:focus-visible{outline:3px dashed #7A2434;outline-offset:3px}.bh-furniture:active,.bh-furniture.used{filter:brightness(1.18);transform:scale(1.05)}@media(max-width:380px){.bh-calls{grid-template-columns:repeat(2,minmax(0,1fr))}}';
 style.textContent+='@media(max-width:600px){.hmst{position:sticky;top:calc(env(safe-area-inset-top,0px) + 8px);z-index:8;isolation:isolate}.bh-house{padding:10px}.bh-room-name{font-size:17px}.bh-calls{grid-template-columns:repeat(2,minmax(0,1fr))}.bh-call{min-height:44px;font-size:13px}}';style.textContent+='.hmst.room-image-active::before,.hmst.room-image-active::after{display:none!important}.hmst.room-image-active>.win,.hmst.room-image-active>.dec,.hmst.room-image-active>.bhr,.hmst.room-image-active>.bhr2,.hmst.room-image-active>.bhd{display:none!important}.hmst.room-image-active{background-repeat:no-repeat!important;background-position:center!important;background-size:100% 100%!important}';document.head.appendChild(style);var saved="living";try{localStorage.setItem("bm-house-room","living")}catch(e){}
 choose(rooms.some(function(x){return x.id===saved&&!/^(oko|niko|hyoe|mogu|nemu|tere|niji)$/.test(x.id)})?saved:"living");tabs.querySelectorAll("button").forEach(function(b){var on=b.dataset.room===current;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false")});loadDay();
}
var original=BonHome.init;BonHome.init=function(o){var result=original.call(BonHome,o);enhance();if(timer)clearInterval(timer);timer=setInterval(function(){if(!document.hidden&&$("ohSel")&&!$("ohSel").hidden)layout()},12000);scheduleAutonomous();return result};
document.addEventListener("visibilitychange",function(){if(!document.hidden&&$("ohSel")&&!$("ohSel").hidden){layout();if(!autoTimer)scheduleAutonomous()}});
})();
