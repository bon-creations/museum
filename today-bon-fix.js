/* 今日のボン表示を、推しボンの保存値に合わせて最終確定する補正 */
(function () {
  "use strict";

  var BON = {
    oko: {
      name: "おこボン", image: "bon_oko_motion.svg",
      intro: "赤のボン。強気で勝負好き。少し素直でないところもあるが、仲間思い。",
      greet: "ちょっと、来てくれたのね！ 今日も元気にいくわよ！",
      lines: [
        "アタシについてきなさい！ 迷子になっても知らないわよ！",
        "今日は一つ片づけたら十分よ。全部いっぺんにやろうとして、へとへとになるんじゃないわよ！",
        "疲れたら休みなさいよ。次の勝負に備えるのも大事なんだから！"
      ],
      talk: "oko"
    },
    niko: {
      name: "にこボン", image: "bon_niko_motion.svg",
      intro: "黄色のボン。明るく元気で、歌とダンスとポテトが大好き。",
      greet: "来てくれてありがとう！ 今日も一緒に楽しもうね♪",
      lines: [
        "今日も会えてうれしいな♪ ゆっくりしていってね！",
        "今日はね、小さな「できた！」を見つけてみようよ♪",
        "楽しいことは、みんなで分け合うともっと楽しくなるんだよ♪"
      ],
      talk: "niko"
    },
    hyoe: {
      name: "ひょえボン", image: "bon_hyoe_motion.svg",
      intro: "青のボン。こわがりで心やさしい幼児。好奇心いっぱいに、少しずつ自分の世界を広げている。",
      greet: "おはよう……きょうも、ゆっくり いこうね……",
      lines: [
        "あわわ……来てくれたんだね。ボン、ここにいるよ……。",
        "きょうはね、ゆっくり あるいても いいんだよ……ボンも、となりに いるからね……",
        "できたことが ちいさくても、だいじな ことなんだって……ボン、ちゃんと おぼえてるよ……"
      ],
      talk: "hyoe"
    },
    mogu: {
      name: "もぐボン", image: "bon_mogu_motion.svg",
      intro: "緑のボン。食べることが大好きなのんびり屋さん。",
      greet: "おはよう〜！ 朝ごはん、ちゃんと食べたかな〜？",
      lines: [
        "来てくれたんだね〜。ゆっくりしていってね〜。",
        "おなかがすくと、考えごとも進まないんだよ〜。まずはお茶と、おいしいものを少しね〜。",
        "みんなで食べるごはんは、おいしいね〜。"
      ],
      talk: "mogu"
    },
    nemu: {
      name: "ねむボン", image: "bon_nemu_motion.svg",
      intro: "紫のボン。いつもねむそうで、夢の話をしてくれる。",
      greet: "おはよう……まだ少し眠いけど、ゆっくり始めようね。",
      lines: [
        "ふわぁ……今日もぽかぽかだね。ここで一緒に、ひと眠りしていく？",
        "眠いときは、眠いって言っていいんだよ。休むのも、ちゃんとした予定だからね……。",
        "窓から入る風が気持ちいいね……。このまま少し、ぼんやりしていたいな。"
      ],
      talk: "nemu"
    },
    tere: {
      name: "てれボン", image: "bon_tere_motion.svg",
      intro: "ピンクのボン。恥ずかしがり屋で、丁寧で思いやりがある。",
      greet: "おはようございます……今日も、穏やかな一日になりますように。",
      lines: [
        "あ、あの……来てくださって、ありがとうございます……。",
        "今日は、できたことを一つだけノートに書いてみませんか……。",
        "お気に入りの本を一ページだけ読む時間って、なんだか落ち着きますね……。"
      ],
      talk: "tere"
    },
    niji: {
      name: "にじボン", image: "bon_niji_motion.svg",
      intro: "虹色のボン。博物館の副館長で、「我輩」と語る、誇り高く知的な存在。",
      greet: "うむ、おはよう！ 朝の光は、新しい一日の始まりを告げておるな。",
      lines: [
        "うむ！ 今日もよく来たな。ゆるりと博物館を巡っていくがよいぞ！",
        "知識を得ることと、休息を取ること。どちらも怠ってはならぬ。頭にも余白が必要であるぞ。",
        "今日という一日は、二度と同じ形では訪れぬ。ささやかな発見も大切にしたまえ。うむ！"
      ],
      talk: "rain"
    }
  };

  var VALID = ["oko", "niko", "hyoe", "mogu", "nemu", "tere", "niji"];
  var MIGRATION_KEY = "bm-today-bon-favorite-v3561";

  function valid(id) {
    return typeof id === "string" && VALID.indexOf(id) >= 0;
  }

  function readChoice() {
    var id = "";
    var params = new URL(window.location.href).searchParams;
    var urlId = params.get("oshi") || "";

    try {
      if (params.get("setoshi") === "1" && valid(urlId)) {
        id = urlId;
      } else if (!localStorage.getItem(MIGRATION_KEY)) {
        /* 館長どのの現在のメイン推しはひょえボン。旧端末の残存値を一度だけ移行する。 */
        id = "hyoe";
      } else {
        id = localStorage.getItem("bm-main-favorite-v1") || "";
        if (!valid(id)) {
          var all = JSON.parse(localStorage.getItem("bm-oshis") || "[]");
          if (Array.isArray(all) && valid(all[0])) id = all[0];
        }
        if (!valid(id)) id = localStorage.getItem("bm-oshi") || "";
        if (!valid(id)) id = localStorage.getItem("bp-favorite-bon") || "";
        if (!valid(id)) id = "hyoe";
      }

      if (!valid(id)) id = "hyoe";
      localStorage.setItem(MIGRATION_KEY, "1");
      localStorage.setItem("bm-main-favorite-v1", id);
      localStorage.setItem("bm-oshis", JSON.stringify([id]));
      localStorage.setItem("bm-oshi", id);
      localStorage.setItem("bp-favorite-bon", id);
    } catch (e) {
      if (!valid(id)) id = "hyoe";
    }

    if (params.get("setoshi") === "1" && valid(urlId)) {
      params.delete("setoshi");
      params.delete("oshi");
      try {
        history.replaceState(null, "", window.location.pathname + (params.toString() ? "?" + params.toString() : "") + window.location.hash);
      } catch (e) {}
    }
    return id;
  }

  var id = readChoice();
  var cfg = BON[id] || BON.hyoe;
  var index = 0;
  var observer = null;
  var BABY_LINES = [
    "ボン……。","ボン！","ボン？","ボン、ボン！","ボン……ボン。",
    "ボン！ ボン！","ボン？ ボン……。","ボンっ！","ボン〜……。",
    "ボン、ボン……。","ボン……！","ボン？","ボンボン！","ボン……ボン！",
    "ボン、ボン？","ボン！……。","ボン……？","ボン〜！","ボン？ ボン！",
    "ボン、ボン、ボン！"
  ];
  var BABY_GREET = ["ボン……。","ボン！","ボン？","ボン……ボン。"];
  var NORMAL_GREET = [
    "よる ふかし……？ ボン、ここに いるよ……でも、ねむく なったら やすもうね……",
    "おはよう……きょうも、ゆっくり いこうね……",
    "おひるだね……ごはん、たべた？ ボンも いっしょに たべたいな……",
    "もう 夕方だね……きょうも おつかれさま……ぎゅっ……"
  ];

  function currentBaby() {
    try { return id === "hyoe" && localStorage.getItem("bm-hbaby") === "1"; }
    catch (e) { return false; }
  }
  function timeSlot() {
    var hour = new Date().getHours();
    return hour < 5 ? 0 : hour < 11 ? 1 : hour < 16 ? 2 : 3;
  }
  function currentLines() {
    return id === "hyoe" && currentBaby() ? BABY_LINES : cfg.lines;
  }
  function currentLine() {
    var lines = currentLines();
    return lines[index % lines.length];
  }
  function currentGreeting() {
    if (id === "hyoe") return (currentBaby() ? BABY_GREET : NORMAL_GREET)[timeSlot()];
    return cfg.greet;
  }
  function syncVoice() {
    if (id !== "hyoe") return;
    var greet = document.getElementById("tdGreet");
    var say = document.getElementById("tdSay");
    setText(greet, currentGreeting());
    setText(say, "「" + currentLine() + "」");
  }

  function setText(node, value) {
    if (node && node.textContent !== value) node.textContent = value;
  }

  function render() {
    var section = document.getElementById("today");
    if (!section) return false;

    var name = document.getElementById("tdName");
    var img = document.getElementById("tdImg");
    var intro = document.getElementById("tdIntro");
    var greet = document.getElementById("tdGreet");
    var say = document.getElementById("tdSay");
    var mode = document.getElementById("tdModeTag");
    var cycle = document.getElementById("tdCycleTag");
    var date = document.getElementById("tdDate");
    var trial = document.getElementById("tdTrialNote");
    var supervisor = document.getElementById("tdSupervisorImg");
    var hyoeWrap = document.getElementById("tdHyoeModeWrap");
    var hyoeStage = document.getElementById("tdHyoeStage");
    var hyoeButton = document.getElementById("tdHyoeMode");
    var talk = document.getElementById("tdTalk");
    var room = document.getElementById("tdRoom");
    var baby = currentBaby();

    setText(name, cfg.name);
    if (img) {
      var src = baby ? "bon_hyoe_baby_motion.svg?v=3573" : cfg.image + "?v=3573";
      if (img.getAttribute("src") !== src) img.setAttribute("src", src);
      img.alt = cfg.name + (baby ? "（ほやほや期）" : "") + "の立ち絵";
      img.style.display = "block";
      img.style.visibility = "visible";
    }
    if (intro) intro.innerHTML = "<b>しょうかい</b>　" + (baby
      ? "青のボン。ほやほや期のひょえボン。まだ小さく、ゆったりした時間ややさしいふれあいが好き。"
      : cfg.intro);

    setText(greet, currentGreeting());
    if (say) setText(say, "「" + currentLine() + "」");
    setText(mode, "推しボン");
    setText(cycle, "メイン推し");
    if (date) setText(date, "（" + (new Date().getMonth() + 1) + "/" + new Date().getDate() + "）");

    if (trial) trial.style.display = "none";
    if (supervisor) supervisor.style.display = "none";
    if (hyoeWrap) hyoeWrap.style.display = id === "hyoe" ? "flex" : "none";
    if (hyoeStage) setText(hyoeStage, baby ? "ほやほや期" : "のびのび期");
    if (hyoeButton) {
      setText(hyoeButton, baby ? "のびのび期に戻す" : "🍼 ほやほや期にする");
      hyoeButton.setAttribute("aria-pressed", baby ? "true" : "false");
    }

    if (talk) {
      talk.href = "talk.html?with=" + cfg.talk;
      talk.textContent = cfg.name + "と おしゃべりする";
    }
    if (room) room.href = "house.html#" + id;

    var card = section.querySelector(".tdsay");
    if (card) {
      VALID.forEach(function (key) { card.classList.remove("bon-font-" + key); });
      card.classList.add("bon-font-" + id);
      card.classList.remove("oko-trial");
    }
    return true;
  }

  function start() {
    if (!render()) return;
    if (!observer && typeof MutationObserver !== "undefined") {
      var name = document.getElementById("tdName");
      if (name) {
        observer = new MutationObserver(function () {
          var shown = (name.textContent || "").trim();
          if (shown !== cfg.name) render();
        });
        observer.observe(name, { childList: true, characterData: true, subtree: true });
      }
    }
    if (!window.__bmTodayBonFixTimer) {
      window.__bmTodayBonFixTimer = setInterval(function () {
        var shown = document.getElementById("tdName");
        if (shown && (shown.textContent || "").trim() !== cfg.name) render();
      }, 1500);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
  window.addEventListener("pageshow", start);
  setTimeout(start, 0);
  setTimeout(start, 350);
  setTimeout(start, 1200);
  setTimeout(start, 2800);

  var stageButton = document.getElementById("tdHyoeMode");
  if (stageButton && !stageButton.dataset.bmStageFixBound) {
    stageButton.dataset.bmStageFixBound = "1";
    /* 旧ページ側の内部ID判定に依存せず、このボタンで確実に切り替える */
    stageButton.addEventListener("click", function (event) {
      if (id !== "hyoe") return;
      event.preventDefault();
      event.stopImmediatePropagation();
      try {
        if (currentBaby()) localStorage.removeItem("bm-hbaby");
        else localStorage.setItem("bm-hbaby", "1");
      } catch (e) {}
      index = 0;
      render();
    }, true);
  }

  var more = document.getElementById("tdMore");
  if (more && !more.dataset.bmTodayBonFixBound) {
    more.dataset.bmTodayBonFixBound = "1";
    more.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopImmediatePropagation();
      var lines = currentLines();
      index = (index + 1) % lines.length;
      var say = document.getElementById("tdSay");
      if (say) say.textContent = "「" + currentLine() + "」";
    }, true);
  }

  /* 旧スクリプトが案内役違いの挨拶や通常文を上書きしても、ひょえボンの段階に合わせて戻す */
  var greetWatch = document.getElementById("tdGreet");
  var sayWatch = document.getElementById("tdSay");
  if (id === "hyoe" && typeof MutationObserver !== "undefined") {
    var voiceObserver = new MutationObserver(syncVoice);
    if (greetWatch) voiceObserver.observe(greetWatch, { childList: true, characterData: true, subtree: true });
    if (sayWatch) voiceObserver.observe(sayWatch, { childList: true, characterData: true, subtree: true });
  }

  window.BMTodayBon = { id: id, render: render, syncVoice: syncVoice };
})();