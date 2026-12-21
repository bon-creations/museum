(function(){
"use strict";
var nav=document.querySelector(".hubtabs");
if(!nav||document.getElementById("hubt-advanced"))return;
var tab=document.createElement("button");
tab.type="button";tab.id="hubt-advanced";tab.dataset.hub="advanced";tab.setAttribute("role","tab");tab.setAttribute("aria-selected","false");tab.textContent="ボン界上級";
nav.appendChild(tab);
nav.addEventListener("click",function(ev){var b=ev.target.closest("[data-hub]");if(!b)return;var k=b.getAttribute("data-hub");document.querySelectorAll(".hubtabs [data-hub]").forEach(function(x){var on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-selected",on?"true":"false");});document.querySelectorAll(".hubpanel").forEach(function(p){p.hidden=p.id!=="hubp-"+k;});},true);
var panel=document.createElement("div");
panel.className="hubpanel";panel.id="hubp-advanced";panel.setAttribute("role","tabpanel");panel.setAttribute("aria-labelledby","hubt-advanced");panel.hidden=true;
panel.innerHTML='<section aria-labelledby="adv-title"><h2 id="adv-title"><span class="t">ボン界上級｜BONPEDIA検定</span></h2><div class="gl-lead zintro"><p>Bonpediaの公開記事から出題する、ボン界の知識試験である。細かな設定まで読み込んだ者にこそ、満点への道が開かれるぞ。</p><p class="small">問題プールから毎回25問を抽選する4択式。分野を選ぶと、その分野を重点的に出題する。正解発表のたびに根拠となるBonpediaの記事を読める。非公開の内部資料は出題に使用していません。</p></div><div class="sheet" id="adv-start" style="gap:12px"><p>さあ、見学者よ。百科事典を読み込んだ成果を見せてもらおうではないか。</p><label for="adv-focus" style="font-weight:700">出題の重点分野</label><select id="adv-focus" style="font:inherit;padding:10px;border:2px solid var(--khaki);border-radius:8px;background:var(--card);color:var(--ink)"><option value="all">総合（全分野）</option><option>生態・身体</option><option>成長・生活</option><option>食文化</option><option>遊び・文化</option><option>世界・施設</option><option>仲間・ぷに</option></select><p class="small">毎回、全74問の問題プールから25問を抽選。重点分野を先に出題し、残りは他分野から出題します。</p><button type="button" class="go" id="adv-begin">25問の試験を開始</button></div><div class="sheet" id="adv-quiz" style="display:none;gap:12px"><p class="qzn" id="adv-count"></p><p class="qzq" id="adv-question"></p><div class="qzo" id="adv-options"></div><div id="adv-feedback" aria-live="polite"></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="go" id="adv-next" style="display:none">次の問題へ</button><button type="button" class="fbtn" id="adv-restart">最初から</button></div></div><div class="sheet" id="adv-result" style="display:none;gap:12px" aria-live="polite"></div></section>';
document.body.insertBefore(panel,document.querySelector('script[src="koneta.js"]'));
var style=document.createElement("style");
style.textContent='#hubp-advanced .adv-opt{display:block;width:100%;text-align:left;font:inherit;font-size:16px;line-height:1.6;padding:12px 14px;margin:8px 0 0;min-height:48px;color:var(--ink);background:var(--card);border:2px solid var(--khaki);border-radius:8px;cursor:pointer}#hubp-advanced .adv-opt:disabled{opacity:1;cursor:default}#hubp-advanced .adv-opt.correct{background:#E5EBD8;border-color:#526A32}#hubp-advanced .adv-opt.wrong{background:#F3DDDA;border-color:#96344A}#hubp-advanced .adv-source{display:inline-block;margin-top:8px;color:var(--vermilion);font-weight:700}#hubp-advanced .adv-score{font-size:42px;line-height:1.2;color:var(--vermilion);font-weight:700}#hubp-advanced .adv-review{border-top:1px dashed var(--ochre);padding-top:10px;margin-top:8px}';
document.head.appendChild(style);
var base="https://bon-creations.github.io/bonpedia/";
var questions=[
{category:"生態・身体",q:"ボンという種族の身体的な特徴として、Bonpediaに記されている基本の姿は？",o:["三頭身","二頭身","四頭身","頭身は個体ごとに大きく異なる"],a:1,e:"ボンの外見は基本的に二頭身。これは種族の特徴として説明されている。",p:"bp_g3-bon.html",n:"ボン(種族)"},
{category:"生態・身体",q:"Bonpediaによると、新しいボンが生まれる時期は？",o:["春だけ","満月の夜だけ","一年中いつでも","誕生日の前後だけ"],a:2,e:"新しいボンは一年中いつでも生まれる。誕生日の飾りつけは、いつ始めても間に合うのだ。",p:"bp_g3-bon.html",n:"ボン(種族)"},
{category:"生態・身体",q:"ボン界の重力について、記事の説明に最も近いものは？",o:["人間の世界より弱く、ボンは高く遠くへ跳ねる","人間の世界より強く、地面に張りつく","月と同じで、場所によって重力が消える","人間の世界と完全に同じと証明されている"],a:0,e:"ボン界の重力は人間の世界より弱いと考えられ、そのためボンはかなり高く遠くまで跳ね上がる。正確な測定記録はまだない。",p:"bp_g3-bon.html",n:"ボン(種族)"},
{category:"生態・身体",q:"ボンの命や寿命について、Bonpediaに書かれている内容は？",o:["成長段階ごとに寿命が決まる","大きなけがは必ず治らない","寿命で死ぬことはなく、傷は自然に回復する","眠ると少しずつ年を取らなくなる"],a:2,e:"ボンは不死の存在で、寿命で死ぬことはない。傷ついた部分は自然に元通りになり、大きなけがもひと晩ほどで回復するとされる。",p:"bp_g3-bon.html",n:"ボン(種族)"},
{category:"仲間・ぷに",q:"ぷには、どのようにして生まれた存在？",o:["自然に生まれた小さなボン","ひょえボンが粘土で作ったマスコット","博物館で発見された古代の生物","にじボンが虹から作った人形"],a:1,e:"ぷには、ひょえボンが粘土で作ったマスコット。作られた当初は名前がなく、あとになって「ぷに」と名付けられた。",p:"bp_g1-puni.html",n:"ぷに(ボン界)"},
{category:"仲間・ぷに",q:"ぷにに「ぷに」という名前が付く前、記事ではどのような存在として説明されている？",o:["名前のない粘土のマスコット","ひょえボンの弟","動き回る小さなボン","博物館の公式マスコット"],a:0,e:"作られた当初は名前のない粘土のマスコットだった。名前が付いたことと、新しい種族が増えたことは別の話である。",p:"bp_g1-puni.html",n:"ぷに(ボン界)"},
{category:"世界・施設",q:"ボンちゃんの小さな博物館の受付について、正しい説明は？",o:["受付係が常に常駐している","受付は無人で、呼び鈴・スタンプ台・手帳が置かれている","入館には事前予約と許可証が必要","受付は閉館後にだけ利用できる"],a:1,e:"受付は無人。呼び鈴、スタンプ台、来館者用の手帳が置かれ、来館者が自分でスタンプを押せる仕組みである。",p:"bp_g3-hakubutsukan.html",n:"ボンちゃんの小さな博物館"},
{category:"食文化",q:"梵本で一般的に食べられている米の種類は？",o:["もち米","うるち米","黒米だけ","米は主食ではない"],a:1,e:"記事では、梵本では白米として食べるうるち米が一般的とされている。もち米は餅やおこわなどに使われる。",p:"bp_g3-kome.html",n:"米文化(ボン界)"},
{category:"食文化",q:"米作りは、春の田起こしから収穫後の工程を経て食卓に届くまで、およそどのくらいかかる？",o:["1か月","3か月","半年ほど","2年ほど"],a:2,e:"米作りにはおよそ半年ほどかかる。春の田起こしから始まり、苗作り・田植え・夏の管理・秋の収穫へと進む。",p:"bp_g3-kome.html",n:"米文化(ボン界)"},
{category:"世界・施設",q:"Bonpediaが説明するボン界の世界観として正しいものは？",o:["人間とボンが同じ町で暮らしている","人間の世界の一部として存在する","人間は存在せず、人間の世界とは別の独立した世界である","地球の未来にできた国である"],a:2,e:"ボン界は人間の世界とは別に存在する独立した世界で、記事では人間は存在しないと説明されている。",p:"bp_w1.html",n:"ボン界ってなあに?"}

,{category:"成長・生活",q:"Bonpediaが示すボンの成長段階は、全部でいくつ？",o:["6段階","7段階","8段階","10段階"],a:2,e:"ほやほやボン期からいんきょボン期まで、八つの段階をたどる。",p:"bp_g2-life.html",n:"一生のじゅんばん"}
,{category:"成長・生活",q:"ほやほやボン期に話せる声は？",o:["名前だけ","「ボン」の声だけ","短い文章","まだ声を出せない"],a:1,e:"ほやほやボン期に話せるのは「ボン」の声だけ。",p:"bp_g2-life.html",n:"一生のじゅんばん"}
,{category:"成長・生活",q:"おとなボン期の暮らしとして正しいものは？",o:["仕事を引退する","得意なことを仕事にし始める","仕事と暮らしを両立し、家のことも任される","眠ることが毎日の中心"],a:2,e:"おとなボン期は成人期にあたり、仕事と暮らしを両立させ、家のことも任される。",p:"bp_g2-life.html",n:"一生のじゅんばん"}
,{category:"食文化",q:"いろどり町の名物料理「しろくろ握り」に使われるものは？",o:["白ごまだけ","黒ごまだけ","白ごまと黒ごま","青のりと塩"],a:2,e:"白ごまと黒ごまを両方まぶした塩むすびが「しろくろ握り」。",p:"bp_g3-goma.html",n:"ごま(ボン界)"}
,{category:"食文化",q:"ひょえボンが小さいころから好きだと話しているごまは？",o:["黒ごま","白ごま","金ごま","すりごま"],a:1,e:"ひょえボンは「ほやほやのころから白が好き」と話している。",p:"bp_g3-goma.html",n:"ごま(ボン界)"}
,{category:"食文化",q:"「ほやほや雑炊」の出汁は何だけでとる？",o:["かつお節","鶏ガラ","昆布","煮干し"],a:2,e:"ほやほや雑炊は、昆布だけでとったやさしいお出汁を使う。",p:"bp_g3-zosui.html",n:"ほやほや雑炊"}
,{category:"食文化",q:"ほやほや雑炊の仕上げに散らすものは？",o:["刻みのり","白ごま","青ねぎ","黒こしょう"],a:1,e:"ご飯と卵を加え、仕上げに白ごまを散らす。",p:"bp_g3-zosui.html",n:"ほやほや雑炊"}
,{category:"食文化",q:"ほやほや雑炊を食べる前、ひょえボンのためにする工夫は？",o:["氷を入れる","小さなお口に合わせて、ぬるめまで冷ます","具を取り除く","水分を飛ばして固くする"],a:1,e:"ひょえボンの小さなお口に合わせ、ぬるめの温度まで丁寧に冷ます。",p:"bp_g3-zosui.html",n:"ほやほや雑炊"}
,{category:"食文化",q:"ほやほや雑炊は、どのような経緯で生まれた料理？",o:["梵本全土の伝統料理","もぐボンがひょえボンのために考え、七人で完成させた","博物館の開館記念料理","各国の料理人が共同開発"],a:1,e:"もぐボンがひょえボンのために考え、七人みんなで完成させた特別な雑炊。",p:"bp_g3-zosui.html",n:"ほやほや雑炊"}
,{category:"成長・生活",q:"寝がえりの大きいボンの隣で寝る相手に貸す、昔からのならわしは？",o:["ゆずりあいの布団","おかわり枕","おやすみ札","交代制の毛布"],a:0,e:"隣のボンを起こしてしまう場合、「ゆずりあいの布団」を貸すのが昔からのならわし。",p:"bp_g3-negari.html",n:"寝がえり(ボン界)"}
,{category:"成長・生活",q:"寝がえりで転がってしまうボンが、向きを決めるために抱えて寝るものは？",o:["ぬいぐるみ","まくら","毛布","クッション二つ"],a:1,e:"まくらを抱えて寝ることで、寝がえりの方向を決めているという。",p:"bp_g3-negari.html",n:"寝がえり(ボン界)"}
,{category:"遊び・文化",q:"ボン界の遊び「にらめっこ」では、どちらが負け？",o:["先に目をそらしたほう","先に笑ったほう","最後まで黙っていたほう","相手の名前を呼んだほう"],a:1,e:"にらめっこは、相手の顔を見つめ、先に笑ったほうが負け。",p:"bp_g10-asobi.html",n:"あそび(ボン界)"}
,{category:"遊び・文化",q:"Bonpediaにある「つくる遊び」の組み合わせは？",o:["積み木・ねんど・絵・折り紙","料理・洗濯・掃除・買い物","歌・読書・昼寝・散歩","水泳・登山・競走・釣り"],a:0,e:"つくる遊びには、積み木、ねんど、絵、折り紙などが挙げられている。",p:"bp_g10-asobi.html",n:"あそび(ボン界)"}
,{category:"遊び・文化",q:"ボン界の民族音楽について正しい説明は？",o:["どの国も同じ楽器とリズム","国や土地ごとに歌詞・楽器・リズムが異なる","歌詞のない音楽だけ","行事とは結びつかない"],a:1,e:"歌詞や楽器、リズムは場所によって違い、音楽は国ごとの言葉やしぐさ、行事とも深くつながる。",p:"bp_g10-minzoku.html",n:"民族音楽(ボン界)"}
,{category:"遊び・文化",q:"民族音楽の記事によると、ボン界の多くの国の音楽は、どのような声から始まるものが多い？",o:["「おはよう」","「ありがとう」","「ボン」","「さようなら」"],a:2,e:"国ごとのあいさつと同じで、「ボン」という声から始まるものが多い。",p:"bp_g10-minzoku.html",n:"民族音楽(ボン界)"},
{"category":"生態・身体","q":"ボンの基本の姿を表す言葉として、記事に記されているのは？","o":["二頭身","二足歩行","二重構造","二枚羽"],"a":0,"e":"ボンの基本の姿は二頭身。身体的特徴として紹介されている。","p":"bp_g3-bon.html","n":"ボン(種族)"},
{"category":"生態・身体","q":"ボン界の重力が人間の世界より弱いことは、ボンのどんな行動と結びついている？","o":["高く遠くへ跳ねること","水中を長く泳ぐこと","空中で静止すること","地面を掘り進むこと"],"a":0,"e":"重力が弱いため、ボンは跳ねるとかなり高く遠くまで飛ぶと説明されている。","p":"bp_g3-bon.html","n":"ボン(種族)"},
{"category":"生態・身体","q":"ボンの寿命について、記事の説明に合うものは？","o":["一定の年齢で寿命を迎える","寿命によって死ぬことはない","成長段階ごとに寿命がリセットされる","冬のあいだだけ活動を止める"],"a":1,"e":"ボンは寿命で死ぬことのない存在として説明されている。","p":"bp_g3-bon.html","n":"ボン(種族)"},
{"category":"生態・身体","q":"大きなけがをしたボンの回復について、記事にある説明は？","o":["数か月かけて回復する","自然には回復しない","ひと晩ほどで回復するとされる","季節が変わるまで治らない"],"a":2,"e":"ボンの傷は自然に回復し、大きなけがもひと晩ほどで回復するとされる。","p":"bp_g3-bon.html","n":"ボン(種族)"},
{"category":"生態・身体","q":"新しいボンが生まれる時期について、正しい説明は？","o":["春に限られる","一年中いつでも生まれる","満月の日に限られる","年に一度の祭りの日だけ"],"a":1,"e":"新しいボンは一年中いつでも生まれる。","p":"bp_g3-bon.html","n":"ボン(種族)"},
{"category":"仲間・ぷに","q":"ぷにを作ったのは誰？","o":["おこボン","ひょえボン","もぐボン","にじボン"],"a":1,"e":"ぷには、ひょえボンが粘土で作ったマスコットである。","p":"bp_g1-puni.html","n":"ぷに(ボン界)"},
{"category":"仲間・ぷに","q":"ぷにが作られたとき、最初から名前が付いていた？","o":["最初から「ぷに」だった","最初は名前がなかった","「ねんど」と呼ばれていた","博物館の来館者が名付けた"],"a":1,"e":"作られた当初は名前がなく、あとから「ぷに」と名付けられた。","p":"bp_g1-puni.html","n":"ぷに(ボン界)"},
{"category":"世界・施設","q":"ボン界と人間の世界の関係について、Bonpediaの説明に合うものは？","o":["同じ世界の隣町である","人間の世界の地下にある","人間の世界とは別の独立した世界である","人間の世界の未来にできる"],"a":2,"e":"ボン界は人間の世界とは別に存在する独立した世界として説明されている。","p":"bp_w1.html","n":"ボン界ってなあに?"},
{"category":"世界・施設","q":"ボンちゃんの小さな博物館の受付に置かれているものは？","o":["呼び鈴・スタンプ台・手帳","入館券売機・案内端末・地図","受付名簿・鍵・懐中時計","予約表・整理券・筆記試験"],"a":0,"e":"受付は無人で、呼び鈴・スタンプ台・来館者用の手帳が置かれている。","p":"bp_g3-hakubutsukan.html","n":"ボンちゃんの小さな博物館"},
{"category":"世界・施設","q":"博物館の受付は、どのような方式？","o":["係員が常に対応する有人受付","来館者が自分で利用する無人受付","予約者だけが入れる受付","閉館後だけ使える受付"],"a":1,"e":"受付は無人で、来館者が自分でスタンプを押せる仕組みである。","p":"bp_g3-hakubutsukan.html","n":"ボンちゃんの小さな博物館"},
{"category":"成長・生活","q":"Bonpediaに記されたボンの成長段階は、全部で何段階？","o":["6段階","7段階","8段階","9段階"],"a":2,"e":"ボンの成長段階は、ほやほやボン期からいんきょボン期までの八段階。","p":"bp_g2-life.html","n":"一生のじゅんばん"},
{"category":"成長・生活","q":"ほやほやボン期の発声について、正しい説明は？","o":["「ボン」とだけ話せる","短い会話ができる","歌だけを歌える","まだ声を出せない"],"a":0,"e":"ほやほやボン期に話せるのは「ボン」の声だけ。","p":"bp_g2-life.html","n":"一生のじゅんばん"},
{"category":"成長・生活","q":"おとなボン期の生活として記事に記されているのは？","o":["仕事を引退して休む","仕事と暮らしを両立する","学校に通い始める","一日中眠って過ごす"],"a":1,"e":"おとなボン期は仕事と暮らしを両立し、家のことも任される段階である。","p":"bp_g2-life.html","n":"一生のじゅんばん"},
{"category":"食文化","q":"梵本で一般的な主食の米として紹介されているのは？","o":["もち米","うるち米","黒米","赤米"],"a":1,"e":"梵本では、白米として食べるうるち米が一般的とされる。","p":"bp_g3-kome.html","n":"米文化(ボン界)"},
{"category":"食文化","q":"梵本で、もち米が主に使われる料理の例は？","o":["餅やおこわ","塩むすびや雑炊","白米ご飯やお茶漬け","焼き魚や汁物"],"a":0,"e":"もち米は餅やおこわなどに使われる。","p":"bp_g3-kome.html","n":"米文化(ボン界)"},
{"category":"食文化","q":"米作りの工程は、春の田起こしから秋の収穫までどのくらいの期間？","o":["約1か月","約3か月","約半年","約1年"],"a":2,"e":"田起こしから収穫まで、米作りにはおよそ半年ほどかかる。","p":"bp_g3-kome.html","n":"米文化(ボン界)"},
{"category":"食文化","q":"「しろくろ握り」の名前に表れている、二色の食材は？","o":["白ごまと黒ごま","白米と黒米","白みそと黒みそ","白砂糖と黒砂糖"],"a":0,"e":"白ごまと黒ごまを両方まぶした塩むすびが「しろくろ握り」である。","p":"bp_g3-goma.html","n":"ごま(ボン界)"},
{"category":"食文化","q":"ひょえボンが好きだと話しているごまは？","o":["白ごま","黒ごま","金ごま","えごま"],"a":0,"e":"ひょえボンは、ほやほやのころから白が好きだと話している。","p":"bp_g3-goma.html","n":"ごま(ボン界)"},
{"category":"食文化","q":"ほやほや雑炊の出汁に使うものは？","o":["昆布だけ","かつお節だけ","鶏ガラだけ","煮干しだけ"],"a":0,"e":"ほやほや雑炊は昆布だけでとった出汁を使う。","p":"bp_g3-zosui.html","n":"ほやほや雑炊"},
{"category":"食文化","q":"ほやほや雑炊の仕上げに加えるものは？","o":["白ごま","刻みのり","青ねぎ","黒こしょう"],"a":0,"e":"仕上げには白ごまを散らす。","p":"bp_g3-zosui.html","n":"ほやほや雑炊"},
{"category":"食文化","q":"ほやほや雑炊をひょえボンに出す前、温度はどうする？","o":["熱々のまま出す","ぬるめまで冷ます","氷を入れて冷やす","完全に冷めるまで一晩置く"],"a":1,"e":"小さなお口に合わせ、ぬるめの温度まで丁寧に冷ます。","p":"bp_g3-zosui.html","n":"ほやほや雑炊"},
{"category":"食文化","q":"ほやほや雑炊を考えたのは誰？","o":["もぐボン","にこボン","てれボン","ねむボン"],"a":0,"e":"もぐボンがひょえボンのために考え、七人で完成させた料理である。","p":"bp_g3-zosui.html","n":"ほやほや雑炊"},
{"category":"成長・生活","q":"寝がえりで隣のボンを起こしてしまうとき、貸すならわしの品は？","o":["ゆずりあいの布団","おやすみ札","交代制の毛布","おかわり枕"],"a":0,"e":"隣のボンを起こしてしまう場合、「ゆずりあいの布団」を貸すならわしがある。","p":"bp_g3-negari.html","n":"寝がえり(ボン界)"},
{"category":"成長・生活","q":"寝がえりで転がる向きを決めるため、抱えて寝るものは？","o":["まくら","ぬいぐるみ","毛布","クッション二つ"],"a":0,"e":"まくらを抱えて寝ることで、寝がえりの方向を決めるという。","p":"bp_g3-negari.html","n":"寝がえり(ボン界)"},
{"category":"遊び・文化","q":"ボン界のにらめっこで、負けとなるのは？","o":["先に笑ったほう","先に目をそらしたほう","先に立ち上がったほう","先に名前を呼んだほう"],"a":0,"e":"にらめっこでは、先に笑ったほうが負けである。","p":"bp_g10-asobi.html","n":"あそび(ボン界)"},
{"category":"遊び・文化","q":"Bonpediaの「つくる遊び」に含まれる組み合わせは？","o":["積み木・ねんど・絵・折り紙","料理・洗濯・掃除・買い物","歌・読書・昼寝・散歩","水泳・登山・競走・釣り"],"a":0,"e":"つくる遊びには積み木、ねんど、絵、折り紙などが挙げられている。","p":"bp_g10-asobi.html","n":"あそび(ボン界)"},
{"category":"遊び・文化","q":"ボン界の民族音楽で、国や土地によって異なるものは？","o":["歌詞・楽器・リズム","演奏する時間だけ","曲の長さだけ","音楽を聴く場所だけ"],"a":0,"e":"歌詞や楽器、リズムは場所によって異なり、各地の言葉や行事ともつながる。","p":"bp_g10-minzoku.html","n":"民族音楽(ボン界)"},
{"category":"遊び・文化","q":"ボン界の多くの国の音楽は、どのような声から始まるものが多い？","o":["「ボン」","「おはよう」","「ありがとう」","「さようなら」"],"a":0,"e":"多くの国の音楽は、あいさつと同じ「ボン」という声から始まる。","p":"bp_g10-minzoku.html","n":"民族音楽(ボン界)"},
{"category":"仲間・ぷに","q":"おこボンの、ほかのボンへの呼び方は？","o":["名前＋さん","名前＋ちゃん","名前を呼び捨て","名前＋ボン"],"a":2,"e":"おこボンは、にこやひょえを含め、ほかのボンの名前を呼び捨てにする。","p":"bp_g7-oko.html","n":"おこボンのプロフィール"},
{"category":"仲間・ぷに","q":"おこボンが似ている動物として紹介されているのは？","o":["ネコ","イヌ","キツネ","ウサギ"],"a":0,"e":"おこボンに似ている動物はネコ。","p":"bp_g7-oko.html","n":"おこボンのプロフィール"},
{"category":"仲間・ぷに","q":"おこボンが仲間を助けるときの行動として、記事に合うものは？","o":["頼まれるまで待つ","困っている仲間を見つけると、頼まれる前に動く","必ずにじボンに相談する","手紙だけで気持ちを伝える"],"a":1,"e":"おこボンは、困っている仲間を見つけると頼まれる前に動くタイプとして描かれている。","p":"bp_g7-oko.html","n":"おこボンのプロフィール"},
{"category":"仲間・ぷに","q":"ひょえボンが、ほかのボンを呼ぶときの基本形は？","o":["名前＋さん","名前＋っち","名前＋ボン","全員呼び捨て"],"a":0,"e":"ひょえボンは基本的に名前＋さん。ただし、にこだけは「にこちゃん」と呼ぶ。","p":"bp_g7-hyoe.html","n":"ひょえボンのプロフィール"},
{"category":"仲間・ぷに","q":"ひょえボンが、ほっとしたときに出ることがある声は？","o":["「ふにゃ……」","「もぐもぐ」","「ふん！」","「うむ」"],"a":0,"e":"ひょえボンは、びっくりすると「ひょえ!?」、ほっとすると「ふにゃ……」という声が出ることがある。","p":"bp_g7-hyoe.html","n":"ひょえボンのプロフィール"},
{"category":"仲間・ぷに","q":"ひょえボンは、7体のボンの中でどのような立場？","o":["いちばん年上","真ん中の年齢","いちばん年下","年齢が設定されていない"],"a":2,"e":"ひょえボンは7体のボンの中でいちばん年下である。","p":"bp_g7-hyoe.html","n":"ひょえボンのプロフィール"},
{"category":"仲間・ぷに","q":"にこボンが好きな食べ物は？","o":["ポテト","干し柿","ホットミルク","おにぎり"],"a":0,"e":"にこボンの好きな食べ物はポテト。","p":"bp_g7-niko.html","n":"にこボンのプロフィール"},
{"category":"仲間・ぷに","q":"にこボンがアルバイトをしている場所は？","o":["博物館","カラオケ店","寝具屋","共同農園"],"a":1,"e":"にこボンはカラオケ店の店員としてアルバイトをしている。","p":"bp_g7-niko.html","n":"にこボンのプロフィール"},
{"category":"仲間・ぷに","q":"にこボンが得意なこととして、記事に挙げられている組み合わせは？","o":["歌・ダンス・仲直り","料理・畑づくり・裁縫","歴史研究・資料整理・虹出し","詩作・読書・手紙"],"a":0,"e":"にこボンは歌とダンス、そして仲直りが得意である。","p":"bp_g7-niko.html","n":"にこボンのプロフィール"},
{"category":"仲間・ぷに","q":"もぐボンが、ひょえ以外のボンを呼ぶときの呼び方は？","o":["名前＋さん","名前＋ちゃん","名前＋っち","名前＋ボン"],"a":2,"e":"もぐボンは名前＋っちと呼ぶ。ただし、ひょえだけは呼び捨てにする。","p":"bp_g7-mogu.html","n":"もぐボンのプロフィール"},
{"category":"仲間・ぷに","q":"もぐボンのリュックに入っている道具は？","o":["木のおたまとタッパー","クッションとアイマスク","ハンカチとリボン","資料集と虹色の石"],"a":0,"e":"もぐボンのリュックには木のおたまとタッパーが入っている。使いこんだ木のおたまは宝物でもある。","p":"bp_g7-mogu.html","n":"もぐボンのプロフィール"},
{"category":"仲間・ぷに","q":"もぐボンの趣味は？","o":["戦国の歴史研究","畑づくり","夢の日記","詩を書くこと"],"a":1,"e":"もぐボンの趣味は畑づくり。共同農園のお手伝いもしている。","p":"bp_g7-mogu.html","n":"もぐボンのプロフィール"},
{"category":"仲間・ぷに","q":"ねむボンに似ている動物は？","o":["カピバラ","ヒツジ","タヌキ","フクロウ"],"a":0,"e":"ねむボンに似ている動物はカピバラ。","p":"bp_g7-nemu.html","n":"ねむボンのプロフィール"},
{"category":"仲間・ぷに","q":"ねむボンが好きな飲み物は？","o":["昆布茶","ホットミルク","レモネード","ココア"],"a":1,"e":"ねむボンはホットミルクが好き。ひなたぼっこや夢の日記も好んでいる。","p":"bp_g7-nemu.html","n":"ねむボンのプロフィール"},
{"category":"仲間・ぷに","q":"ねむボンが寝具屋で担当している仕事は？","o":["店内放送","寝心地チェック","枕の修理","商品の配達"],"a":1,"e":"ねむボンは寝具屋さんで寝心地チェックを担当している。実際に寝て確かめるのが流儀らしい。","p":"bp_g7-nemu.html","n":"ねむボンのプロフィール"},
{"category":"仲間・ぷに","q":"てれボンが似ている動物は？","o":["ヒツジ","イルカ","リス","ネコ"],"a":0,"e":"てれボンに似ている動物はヒツジ。","p":"bp_g7-tere.html","n":"てれボンのプロフィール"},
{"category":"仲間・ぷに","q":"てれボンが好きな創作活動は？","o":["詩を書くこと","料理を作ること","歌とダンス","畑を耕すこと"],"a":0,"e":"てれボンは詩を書くことが好きで、心の中の気持ちや日常の小さな幸せ、仲間との思い出を言葉にしている。","p":"bp_g7-tere.html","n":"てれボンのプロフィール"},
{"category":"仲間・ぷに","q":"てれボンが、ほかのボンを呼ぶときの基本形は？","o":["名前＋さん","名前＋っち","名前＋ちゃん","名前＋ボン"],"a":0,"e":"てれボンは基本的に名前＋さん。ただし、ひょえちゃん・みのちゃんなど特別な呼び方もある。","p":"bp_g7-tere.html","n":"てれボンのプロフィール"},
{"category":"仲間・ぷに","q":"にじボンの誕生日は？","o":["9月15日","10月29日","3月10日","6月1日"],"a":0,"e":"にじボンの誕生日は9月15日である。","p":"bp_g7-niji.html","n":"にじボンのプロフィール"},
{"category":"仲間・ぷに","q":"にじボンが似ている動物は？","o":["フクロウ","カピバラ","ヒツジ","イルカ"],"a":0,"e":"にじボンに似ている動物はフクロウ。","p":"bp_g7-niji.html","n":"にじボンのプロフィール"},
{"category":"仲間・ぷに","q":"にじボンの趣味として紹介されているものは？","o":["ボン観察と戦国の歴史研究","畑づくりと料理","詩作と短歌","歌とダンス"],"a":0,"e":"にじボンの趣味はボン観察と戦国の歴史研究である。","p":"bp_g7-niji.html","n":"にじボンのプロフィール"}
];
var start=document.getElementById("adv-start"),quiz=document.getElementById("adv-quiz"),result=document.getElementById("adv-result"),count=document.getElementById("adv-count"),question=document.getElementById("adv-question"),options=document.getElementById("adv-options"),feedback=document.getElementById("adv-feedback"),next=document.getElementById("adv-next");
var order=[],idx=0,score=0,records=[];
function mix(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function shuffle(){var focus=document.getElementById("adv-focus").value;var preferred=focus==="all"?[]:questions.map(function(q,i){return q.category===focus?i:-1}).filter(function(i){return i>=0});var others=questions.map(function(_,i){return i}).filter(function(i){return preferred.indexOf(i)<0});mix(preferred);mix(others);var chosen=focus==="all"?mix(questions.map(function(_,i){return i})).slice(0,25):preferred.slice(0,10).concat(others.slice(0,25-Math.min(10,preferred.length)));order=chosen;}
function begin(){shuffle();idx=0;score=0;records=[];result.innerHTML="";start.style.display="none";result.style.display="none";quiz.style.display="flex";draw();}
function draw(){var item=questions[order[idx]];count.textContent="QUESTION "+(idx+1)+" / 25　｜　"+item.category;question.textContent=item.q;options.innerHTML="";feedback.innerHTML="";next.style.display="none";item.o.forEach(function(label,i){var b=document.createElement("button");b.type="button";b.className="adv-opt";b.textContent=(i+1)+". "+label;b.addEventListener("click",function(){answer(i)});options.appendChild(b);});}
function answer(choice){var item=questions[order[idx]],correct=choice===item.a;if(correct)score++;records.push({item:item,choice:choice,correct:correct});Array.prototype.forEach.call(options.children,function(b,i){b.disabled=true;if(i===item.a)b.classList.add("correct");else if(i===choice)b.classList.add("wrong");});var p=document.createElement("p");p.innerHTML=correct?"<strong>正解である！</strong>":"<strong>残念、今回は不正解。</strong>";feedback.appendChild(p);var d=document.createElement("p");d.textContent=item.e;feedback.appendChild(d);var a=document.createElement("a");a.className="adv-source";a.href=base+item.p;a.target="_blank";a.rel="noopener";a.textContent="出典記事を読む："+item.n+" ↗";feedback.appendChild(a);next.textContent=idx===24?"結果を見る":"次の問題へ";next.style.display="inline-flex";}
function finish(){quiz.style.display="none";result.style.display="flex";var rank=score===25?"ボン界博士":score>=20?"上級研究員":score>=15?"資料調査員":score>=10?"見習い研究員":"見学者";var h=document.createElement("p");h.className="qzn";h.textContent="上級試験 結果";result.appendChild(h);var sc=document.createElement("div");sc.className="adv-score";sc.textContent=score+" / 25 点";result.appendChild(sc);var r=document.createElement("h3");r.style.margin="0";r.textContent="称号："+rank;result.appendChild(r);var msg=document.createElement("p");msg.textContent=score===25?"見事なり！ Bonpediaの細部まで読み込んだ、まさにボン界博士である。":score>=20?"素晴らしい成績だ。博士号まであと一歩である。":score>=15?"なかなかの知識である。記事を読み直せば、さらに伸びるであろう。":score>=10?"基礎はつかめておる。出典記事を巡って再挑戦するのだ。":"ここからが学びの始まりである。Bonpediaを旅して、再び挑むがよい。";result.appendChild(msg);records.forEach(function(rec,i){var box=document.createElement("div");box.className="adv-review";var t=document.createElement("p");t.innerHTML="<strong>"+(i+1)+". "+(rec.correct?"正解":"不正解")+"</strong>";box.appendChild(t);var tx=document.createElement("p");tx.textContent=rec.item.q+" 正解："+rec.item.o[rec.item.a];box.appendChild(tx);var link=document.createElement("a");link.className="adv-source";link.href=base+rec.item.p;link.target="_blank";link.rel="noopener";link.textContent="Bonpedia："+rec.item.n+" ↗";box.appendChild(link);result.appendChild(box);});var again=document.createElement("button");again.type="button";again.className="go";again.textContent="もう一度挑戦する";again.addEventListener("click",begin);result.appendChild(again);}
document.getElementById("adv-begin").addEventListener("click",begin);
document.getElementById("adv-restart").addEventListener("click",begin);
next.addEventListener("click",function(){if(idx===24)finish();else{idx++;draw();}});
tab.addEventListener("click",function(){document.querySelectorAll(".hubpanel").forEach(function(p){p.hidden=p!==panel});document.querySelectorAll(".hubtabs [data-hub]").forEach(function(b){var on=b===tab;b.classList.toggle("on",on);b.setAttribute("aria-selected",on?"true":"false");});try{history.replaceState(null,"",location.pathname+location.search+"#advanced");}catch(e){}});
if(location.hash==="#advanced")tab.click();
})();