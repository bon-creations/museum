/* BON HOUSE Autonomous Life Core v2
 * Shared, editable-later simulation layer. Character-specific tuning is intentionally neutral for now.
 */
(function () {
  "use strict";

  var IDS = ["oko", "niko", "hyoe", "mogu", "nemu", "tere", "niji"];
  var NAMES = {
    oko: "おこボン", niko: "にこボン", hyoe: "ひょえボン",
    mogu: "もぐボン", nemu: "ねむボン", tere: "てれボン", niji: "にじボン"
  };
  var ROOMS = {
    living: "みんなの居間", kitchen: "台所", dining: "ダイニング", bath: "おふろ・洗面所",
    genkan: "げんかん", laundry: "洗濯・洗面所", pantry: "食品庫", niwa: "にわ・縁側", shosai: "書斎・本だな",
    oko: "おこ個室", niko: "にこ個室", hyoe: "ひょえ個室",
    mogu: "もぐ個室", nemu: "ねむ個室", tere: "てれ個室", niji: "にじ個室"
  }; 
  var PERSONALITIES = {
    oko: { trait:"きちんとしていたい", favorite:"居間を整えること", room:"living", morning:["tidy","wash","read"], day:["tidy","play","talk"], evening:["read","tidy","rest"] },
    niko: { trait:"みんなと過ごすのが好き", favorite:"おしゃべりと身じたく", room:"living", morning:["talk","wash","garden"], day:["talk","play","garden"], evening:["talk","read","wash"] },
    hyoe: { trait:"遊びと甘えんぼの時間", favorite:"ぬいぐるみとお昼寝", room:"living", morning:["play","rest"], day:["play","garden","rest"], evening:["rest","sleep"] },
    mogu: { trait:"食べることと料理が好き", favorite:"台所でお料理", room:"kitchen", morning:["cook","meal","tidy"], day:["cook","shopping","dishes"], evening:["cook","meal","snack"] },
    nemu: { trait:"自分のペースでゆったり", favorite:"お昼寝と静かな読書", room:"shosai", morning:["sleep","read","rest"], day:["rest","read","sleep"], evening:["sleep","read","rest"] },
    tere: { trait:"景色や小さな発見が好き", favorite:"縁側で季節を眺めること", room:"niwa", morning:["garden","read","wash"], day:["garden","play","read"], evening:["garden","rest","read"] },
    niji: { trait:"知識を集めるのが好き", favorite:"書斎と博物館", room:"shosai", morning:["read","garden","wash"], day:["read","museum","talk"], evening:["read","talk","rest"] }
  };
  var KEY = "bon-house-world-v2";
  var BACKUP_KEY = "bon-house-world-v2-backup";
  var LOG_KEY = "bon-house-world-v2-log";
  var STEP = 15 * 60 * 1000;
  var MAX_CATCHUP = 30 * 24 * 60 * 60 * 1000;
  var state = null;
  var panel = null;
  var lastRenderedRoom = "";
  var personalView = "";
  var saveTimer = 0;
  var renderTimer = 0;
  var eventLog = [];

  function clamp(n) { return Math.max(0, Math.min(100, Number(n) || 0)); }
  function isBabyHyoe() {
    try { return !!(window.BonBaby && typeof window.BonBaby.saved === "function" && window.BonBaby.saved()); }
    catch (e) { return false; }
  }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function todayKey(ms) {
    var d = new Date(ms);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function initialPosition(id) {
    var index = Math.max(0, IDS.indexOf(id));
    return { x: [13, 37.5, 62.5, 87, 20, 50, 80][index], y: [63, 63, 63, 63, 91, 91, 91][index] };
  }
  function freshResident(id, now) {
    var position = initialPosition(id);
    return {
      id: id, room: id === "mogu" ? "kitchen" : "living",
      x: position.x, y: position.y, nextMoveAt: now + (8 + Math.floor(Math.random() * 18)) * 60000, walkingUntil: 0,
      hunger: 82, energy: 82, mood: 78, clean: 90, hydration: 88, loneliness: 22,
      activity: "のんびり過ごしている", activityUntil: now,
      nextActionAt: now + Math.floor(Math.random() * 25 + 15) * 60000,
      lastMealDay: "", lastMealSlot: "", lastActionAt: now, lastUpdatedAt: now, memories: []
    };
  }
  function freshState(now) {
    var residents = {};
    IDS.forEach(function (id) { residents[id] = freshResident(id, now); });
    return { schema: 2, bonds: {}, updatedAt: now, residents: residents, day: todayKey(now), events: [], socialLastAt: 0, chores: { dishes: 0, laundry: 0, clutter: 0, lastLaundryDay: todayKey(now), laundryStage: "basket", laundryNextAt: 0, dishesNextAt: 0, tidyNextAt: 0, food: 21, cans: 0, shoppingNextAt: 0, museumNextAt: now + (24 + Math.floor(Math.random() * 48)) * 60 * 60000, museumReturnAt: 0, choreTurn: 0, lastChoreAt: 0 } };
  }
  function validRoom(room) { return Object.prototype.hasOwnProperty.call(ROOMS, room); }
  function normalizeResident(id, raw, now) {
    var base = freshResident(id, now);
    if (!raw || typeof raw !== "object") return base;
    base.room = validRoom(raw.room) ? raw.room : base.room;
    ["hunger", "energy", "mood", "clean", "hydration", "loneliness"].forEach(function (k) {
      if (Number.isFinite(Number(raw[k]))) base[k] = clamp(raw[k]);
    });
    base.activity = typeof raw.activity === "string" ? raw.activity.slice(0, 50) : base.activity;
    base.activityUntil = Number(raw.activityUntil) || now;
    base.nextActionAt = Number(raw.nextActionAt) || now;
    base.lastMealDay = typeof raw.lastMealDay === "string" ? raw.lastMealDay : "";
    base.lastMealSlot = typeof raw.lastMealSlot === "string" ? raw.lastMealSlot : "";
    base.lastActionAt = Number(raw.lastActionAt) || now;
    var position = initialPosition(id);
    base.x = Number.isFinite(Number(raw.x)) ? Math.max(10, Math.min(90, Number(raw.x))) : position.x;
    base.y = Number.isFinite(Number(raw.y)) ? Math.max(60, Math.min(94, Number(raw.y))) : position.y;
    base.nextMoveAt = Number(raw.nextMoveAt) || now + 10 * 60000;
    base.walkingUntil = Number(raw.walkingUntil) || 0;
    base.memories = Array.isArray(raw.memories) ? raw.memories.filter(function (m) { return m && typeof m.text === "string"; }).slice(-20) : [];
    return base;
  }
  function load() {
    var now = Date.now(), parsed = null;
    try { parsed = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    if (!parsed || parsed.schema !== 2 || !parsed.residents) {
      var legacy = null;
      try { legacy = JSON.parse(localStorage.getItem("bm-house-needs-v1") || "null"); } catch (e2) {}
      state = freshState(now);
      if (legacy) IDS.forEach(function (id) {
        var old = legacy[id];
        if (!old) return;
        ["hunger", "energy", "mood", "clean"].forEach(function (k) {
          if (Number.isFinite(Number(old[k]))) state.residents[id][k] = clamp(old[k]);
        });
      });
    } else {
      state = freshState(now);
      IDS.forEach(function (id) { state.residents[id] = normalizeResident(id, parsed.residents[id], now); });
      state.events = Array.isArray(parsed.events) ? parsed.events.slice(-120) : [];
      state.bonds = parsed.bonds && typeof parsed.bonds === "object" ? parsed.bonds : {};
      state.updatedAt = Number(parsed.updatedAt) || now;
      state.day = parsed.day || todayKey(state.updatedAt);
      state.socialLastAt = Number(parsed.socialLastAt) || 0;
      var oldChores = parsed.chores && typeof parsed.chores === "object" ? parsed.chores : {};
      state.chores = { dishes: clamp(oldChores.dishes), laundry: clamp(oldChores.laundry), clutter: clamp(oldChores.clutter), lastLaundryDay: typeof oldChores.lastLaundryDay === "string" ? oldChores.lastLaundryDay : state.day, laundryStage: ["basket", "washing", "drying", "folding"].indexOf(oldChores.laundryStage) >= 0 ? oldChores.laundryStage : "basket", laundryNextAt: Math.max(0, Number(oldChores.laundryNextAt) || 0), dishesNextAt: Math.max(0, Number(oldChores.dishesNextAt) || 0), tidyNextAt: Math.max(0, Number(oldChores.tidyNextAt) || 0), food: Math.max(0, Number.isFinite(Number(oldChores.food)) ? Number(oldChores.food) : 21), cans: Math.max(0, Number(oldChores.cans) || 0), shoppingNextAt: Math.max(0, Number(oldChores.shoppingNextAt) || 0), museumNextAt: Math.max(0, Number(oldChores.museumNextAt) || now + 48 * 60 * 60000), museumReturnAt: Math.max(0, Number(oldChores.museumReturnAt) || 0), choreTurn: Math.max(0, Math.floor(Number(oldChores.choreTurn) || 0)) % IDS.length, lastChoreAt: Math.max(0, Number(oldChores.lastChoreAt) || 0) };
    }
    eventLog = state.events;
    advance(now);
    ensureBabyCompany(now);
    save(true);
  }
  function furnitureSpot(room, key, id) {
    var index = Math.max(0, IDS.indexOf(id));
    var slot = index % 4;
    var spots = {
      living: {
        meal: [[72,72],[80,72],[88,72],[76,82],[84,82],[68,82],[80,88]],
        rest: [[17,68],[23,68],[29,68],[45,86],[55,86],[40,86],[60,86]],
        play: [[38,82],[48,82],[58,82],[68,86],[30,88],[78,86],[50,91]],
        read: [[84,38],[78,42],[88,45],[72,48],[82,50],[90,52],[76,55]],
        default: [[42,76],[50,76],[58,76],[34,86],[66,86],[74,78],[26,78]]
      },
      kitchen: {
        cook: [[28,70],[36,70],[44,70],[32,78],[40,78],[48,78],[36,84]],
        dishes: [[48,70],[54,70],[60,70],[46,78],[54,78],[62,78],[50,84]],
        default: [[28,82],[40,82],[52,82],[64,82],[76,82],[84,76],[36,88]]
      },
      dining: {
        meal: [[32,66],[44,66],[56,66],[68,66],[38,82],[50,82],[62,82]],
        default: [[32,78],[44,78],[56,78],[68,78],[38,88],[50,88],[62,88]]
      },
      bath: {
        wash: [[26,70],[34,70],[42,70],[50,70],[58,70],[66,70],[74,70]],
        laundry: [[76,72],[82,72],[88,72],[74,82],[82,82],[88,82],[80,88]],
        default: [[30,82],[42,82],[54,82],[66,82],[78,82],[86,76],[48,88]]
      },
      laundry: {
        laundry: [[28,70],[40,70],[52,70],[64,70],[76,70],[36,84],[60,84]],
        default: [[28,82],[40,82],[52,82],[64,82],[76,82],[36,90],[60,90]]
      },
      pantry: {
        shopping: [[28,70],[40,70],[52,70],[64,70],[76,70],[36,84],[60,84]],
        default: [[28,82],[40,82],[52,82],[64,82],[76,82],[36,90],[60,90]]
      },
      niwa: {
        garden: [[24,78],[32,78],[40,78],[48,78],[56,78],[64,78],[72,78]],
        laundry: [[72,68],[80,68],[88,68],[74,78],[82,78],[88,84],[80,88]],
        default: [[20,84],[32,84],[44,84],[56,84],[68,84],[80,84],[50,90]]
      },
      shosai: {
        read: [[68,70],[76,70],[84,70],[72,80],[80,80],[88,80],[76,86]],
        rest: [[42,82],[50,82],[58,82],[66,86],[34,86],[74,86],[50,90]],
        default: [[28,82],[40,82],[52,82],[64,82],[76,82],[86,76],[48,90]]
      },
      genkan: {
        default: [[24,76],[34,76],[44,76],[54,76],[64,76],[74,76],[84,76]]
      }
    };
    var personalSpots = {
      oko:   { sleep:[[34,82]], rest:[[76,92]], read:[[66,82]], play:[[76,90]], tidy:[[66,87]], default:[[58,91]] },
      niko:  { sleep:[[31,82]], rest:[[72,92]], read:[[62,82]], play:[[78,90]], tidy:[[62,87]], default:[[60,91]] },
      hyoe:  { sleep:[[31,84]], rest:[[72,92]], read:[[81,86]], play:[[19,89]], tidy:[[77,88]], default:[[52,92]] },
      mogu:  { sleep:[[32,83]], rest:[[78,92]], read:[[82,84]], play:[[17,88]], tidy:[[65,88]], default:[[62,92]] },
      nemu:  { sleep:[[35,84]], rest:[[81,92]], read:[[66,84]], play:[[76,91]], tidy:[[72,88]], default:[[70,92]] },
      tere:  { sleep:[[32,83]], rest:[[77,92]], read:[[66,84]], play:[[82,89]], tidy:[[64,88]], default:[[62,92]] },
      niji:  { sleep:[[30,86]], rest:[[79,93]], read:[[72,87]], play:[[62,91]], tidy:[[73,91]], default:[[62,93]] }
    };
    var roomSpots = spots[room] || personalSpots[room] || {
      sleep: [[30,68],[38,68],[46,68],[34,78],[42,78],[50,78],[38,84]],
      rest: [[62,82],[70,82],[78,82],[66,88],[74,88],[82,88],[70,92]],
      default: [[24,78],[36,78],[48,78],[60,78],[72,78],[84,78],[50,90]]
    };
    var choices = roomSpots[key] || roomSpots.default || [[24,78],[36,78],[48,78],[60,78],[72,78],[84,78],[50,90]];
    return choices[index % choices.length];
  }
  function personalRoomAction(activity) {
    activity = String(activity || "");
    if (/眠|すや|ふとん|ねそべ/.test(activity)) return "sleep";
    if (/楽譜|ノートに|料理本|レシピ|しおり|手紙|じしょ|世界地図|せかいちず|かけじく|ちきゅうぎ/.test(activity)) return "read";
    if (/読書|本を/.test(activity)) return "read";
    if (/つみき|マイク|ライト|メダル|バット|ボール|プランター|はっぱ|ランニングシューズ/.test(activity)) return "play";
    if (/あそび|遊んで/.test(activity)) return "play";
    if (/文房具|ぶんぼうぐ|ちょうめん|年代記|シューズの ひも|片付|おかたづけ|手伝/.test(activity)) return "tidy";
    if (/モビール|カーテン|おつきさま|ふとん|ちいさな いす|トロフィー|かき|ひとやすみ|くつろぎ|外をながめ|景色/.test(activity)) return "rest";
    return "default";
  }
  function personalActivityMark(activity) {
    activity = String(activity || "");
    if (/トロフィー|メダル/.test(activity)) return ["🏅","記念品をながめている"];
    if (/ランニングシューズ/.test(activity)) return ["👟","シューズを整えている"];
    if (/バット|ボール/.test(activity)) return ["⚾","スポーツの道具を使っている"];
    if (/ライト|楽譜|マイク|うたの ことば/.test(activity)) return ["🎵","音楽を楽しんでいる"];
    if (/つみき|おもちゃ/.test(activity)) return ["🧸","おもちゃで遊んでいる"];
    if (/ちいさな いす/.test(activity)) return ["🪑","ちょこんと座っている"];
    if (/ポスター/.test(activity)) return ["🎹","音楽のポスターを見ている"];
    if (/料理本|レシピ/.test(activity)) return ["📖","レシピを読んでいる"];
    if (/プランター|やさいの はっぱ/.test(activity)) return ["🌱","植物の世話をしている"];
    if (/モビール|ほしの カーテン|おつきさま/.test(activity)) return ["🌙","ゆったり過ごしている"];
    if (/ふとん/.test(activity)) return ["🛏️","ふとんで休んでいる"];
    if (/しおり|ほんだな|じしょ/.test(activity)) return ["📖","本を読んでいる"];
    if (/てがみ/.test(activity)) return ["✉️","手紙を眺めている"];
    if (/ぶんぼうぐ/.test(activity)) return ["✏️","文房具を整えている"];
    if (/かけじく/.test(activity)) return ["📜","掛け軸の言葉を眺めている"];
    if (/せかいちず/.test(activity)) return ["🗺️","世界地図を見ている"];
    if (/ねんだいき|ちょうめん/.test(activity)) return ["📝","年代記を記録している"];
    if (/かき/.test(activity)) return ["🍊","柿を手に取っている"];
    if (/ちきゅうぎ/.test(activity)) return ["🌍","地球儀を回している"];
    if (/眠|すや/.test(activity)) return ["🌙","ねんね中"];
    if (/ごはん|食卓/.test(activity)) return ["🍚","ごはん中"];
    if (/読書|本を/.test(activity)) return ["📖","読書中"];
    if (/あそび|遊んで/.test(activity)) return ["🧸","遊び中"];
    if (/身じたく|はみがき|おふろ/.test(activity)) return ["🫧","身じたく中"];
    if (/料理|食器/.test(activity)) return ["🍳","台所のお手伝い"];
    if (/洗濯|片付|おかたづけ|手伝/.test(activity)) return ["🧹","お片付け中"];
    if (/外をながめ|景色|庭/.test(activity)) return ["🌿","外をながめている"];
    if (/おしゃべり|話し/.test(activity)) return ["💬","おしゃべり中"];
    if (/ひとやすみ|くつろぎ/.test(activity)) return ["☕","ひと休み中"];
    return ["",""];
  }
  function roomForAction(action, id) {
    var ownRoom = IDS.indexOf(id) >= 0 ? id : "living";
    if (action === "meal") return "dining";
    if (action === "cook" || action === "tidy-kitchen" || action === "dishes") return "kitchen";
    if (action === "laundry") return "laundry";
    if (action === "tidyCommon") return "living";
    if (action === "bath" || action === "wash") return "bath";
    if (action === "sleep") return ownRoom;
    if (action === "tidy") return ownRoom;
    if (action === "rest") {
      if (id === "hyoe" && isBabyHyoe()) return "living";
      return Math.random() < 0.42 ? ownRoom : "living";
    }
    if (action === "garden" || action === "window") return "niwa";
    if (action === "read") {
      if (id === "tere") return Math.random() < 0.38 ? ownRoom : "niwa";
      return Math.random() < 0.30 ? ownRoom : "shosai";
    }
    if (action === "talk") return "living";
    if (action === "play") {
      if (id === "hyoe" && !isBabyHyoe() && Math.random() < 0.58) return ownRoom;
      return pick(["living", "niwa"]);
    }
    if (action === "shopping") return "pantry";
    if (action === "entry" || action === "museum") return "genkan";
    return pick(["living", "living", "niwa", "shosai"]);
  }
  var ACTIONS = {
    meal: { text: "ごはんを食べて、ひと息ついた", activity: "ごはん中", hunger: 52, energy: 5, mood: 8, clean: -2, minutes: 35 },
    drink: { text: "お水やお茶を飲んで、のどをうるおした", activity: "水分補給中", hunger: 0, energy: 2, mood: 3, clean: 0, hydration: 62, minutes: 5 },
    snack: { text: "みんなでおやつを楽しんだ", activity: "おやつの時間", hunger: 14, energy: 2, mood: 12, clean: -1, minutes: 20 },
    sleep: { text: "ゆっくり眠って、元気を回復した", activity: "すやすや眠っている", hunger: -5, energy: 58, mood: 8, clean: -1, minutes: 180 },
    rest: { text: "ひとやすみしている", activity: "ひとやすみ中", hunger: -2, energy: 24, mood: 6, clean: 0, minutes: 45 },
    play: { text: "おもちゃで遊んでいる", activity: "あそび中", hunger: -7, energy: -9, mood: 20, clean: -2, minutes: 45 },
    talk: { text: "近くのボンとおしゃべりした", activity: "おしゃべり中", hunger: -2, energy: -3, mood: 15, clean: 0, minutes: 30 },
    read: { text: "本を読んで、静かな時間を過ごした", activity: "読書中", hunger: -2, energy: -2, mood: 8, clean: 0, minutes: 55 },
    garden: { text: "窓辺や縁側で外の景色を眺めた", activity: "外をながめている", hunger: -1, energy: -1, mood: 12, clean: 0, minutes: 35 },
    wash: { text: "身のまわりをきれいに整えた", activity: "身じたく中", hunger: 0, energy: -4, mood: 7, clean: 38, minutes: 25 },
    tidy: { text: "お部屋を少し片付けた", activity: "おかたづけ中", hunger: -2, energy: -5, mood: 6, clean: 5, minutes: 30 },
    cook: { text: "台所で食事の支度をした", activity: "お料理中", hunger: -3, energy: -4, mood: 8, clean: 0, minutes: 40 },
    dishes: { text: "食後の食器を洗って片付けた", activity: "食器を洗っている", hunger: -1, energy: -5, mood: 5, clean: 2, minutes: 30 },
    laundry: { text: "洗濯物の世話をしている", activity: "洗濯をしている", hunger: -1, energy: -5, mood: 5, clean: 2, minutes: 35 },
    tidyCommon: { text: "みんなの居間を整えた", activity: "居間を片付けている", hunger: -1, energy: -5, mood: 6, clean: 3, minutes: 30 },
    shopping: { text: "冷蔵庫の食料を買い足してきた", activity: "食品庫に食材をしまっている", hunger: -2, energy: -8, mood: 8, clean: 0, minutes: 60 },
    museum: { text: "博物館の仕事をしてきた", activity: "博物館で仕事をしている", hunger: -4, energy: -12, mood: 10, clean: 0, minutes: 180 }
  };
  function addEvent(id, text, room, at) {
    var event = { id: id, text: text, room: ROOMS[room] || "おうち", at: at || Date.now() };
    eventLog.push(event);
    if (eventLog.length > 120) eventLog.splice(0, eventLog.length - 120);
    try {
      if (window.BonDiary && typeof window.BonDiary.add === "function" && Date.now() - event.at < 48 * 60 * 60 * 1000) {
        window.BonDiary.add(id, text, event.room);
      }
    } catch (e) {}
  }
  function mealSlot(at) {
    var h = new Date(at).getHours();
    if (h >= 5 && h < 10) return "breakfast";
    if (h >= 10 && h < 15) return "lunch";
    if (h >= 15 && h < 17) return "snack";
    if (h >= 17 && h < 21) return "dinner";
    return "";
  }
  function mealName(at) {
    var slot = mealSlot(at);
    return slot === "breakfast" ? "朝ごはん" : slot === "lunch" ? "お昼ごはん" : slot === "snack" ? "おやつ" : slot === "dinner" ? "晩ごはん" : "夜食";
  }
  function applyAction(id, key, at) {
    var r = state.residents[id], a = ACTIONS[key];
    if (!r || !a) return;
    if (id === "hyoe" && isBabyHyoe() && ["tidy","cook","dishes","laundry","tidyCommon","shopping","museum"].indexOf(key) >= 0) return;
    if (key === "snack") {
      state.chores.food = Math.max(0, (Number(state.chores.food) || 0) - 2);
      IDS.forEach(function (residentId) {
        var member = state.residents[residentId];
        member.room = "living";
        var snackPosition = furnitureSpot("living", "rest", residentId);
        member.x = snackPosition[0]; member.y = snackPosition[1]; member.walkingUntil = 0;
        member.nextMoveAt = at + 20 * 60000 + (10 + Math.floor(Math.random() * 21)) * 60000;
        member.activity = "みんなでおやつを楽しんでいる";
        member.activityUntil = at + 20 * 60000;
        member.nextActionAt = member.activityUntil + (15 + Math.floor(Math.random() * 31)) * 60000;
        member.lastActionAt = at; member.lastUpdatedAt = at;
        member.hunger = clamp(member.hunger + 14);
        member.energy = clamp(member.energy + 2);
        member.mood = clamp(member.mood + 12);
        member.clean = clamp(member.clean - 1);
        member.lastMealSlot = todayKey(at) + "-snack";
      });
      state.chores.clutter = clamp(state.chores.clutter + 1);
      addEvent("all", "もぐボンが用意したおやつを、七体で居間に集まって楽しんだ。", "living", at);
      return;
    }
    if (key === "meal") {
      state.chores.food = Math.max(0, (Number(state.chores.food) || 0) - 7);
      var meal = mealName(at);
      IDS.forEach(function (residentId) {
        var member = state.residents[residentId];
        member.room = "dining";
        var mealPosition = furnitureSpot("dining", "meal", residentId);
        member.x = mealPosition[0]; member.y = mealPosition[1]; member.walkingUntil = 0;
        member.nextMoveAt = at + 35 * 60000 + (15 + Math.floor(Math.random() * 31)) * 60000;
        member.activity = "みんなで食卓を囲んでいる";
        member.activityUntil = at + 35 * 60000;
        member.nextActionAt = member.activityUntil + (20 + Math.floor(Math.random() * 55)) * 60000;
        member.lastActionAt = at;
        member.lastUpdatedAt = at;
        member.hunger = clamp(member.hunger + 52);
        member.energy = clamp(member.energy + 5);
        member.mood = clamp(member.mood + 10);
        member.clean = clamp(member.clean - 2);
        member.lastMealDay = todayKey(at);
        member.lastMealSlot = todayKey(at) + "-" + (mealSlot(at) || "meal");
      });
      state.chores.dishes = clamp(state.chores.dishes + 7);
      state.chores.clutter = clamp(state.chores.clutter + 1);
      addEvent("all", meal + "を七体で囲んだ。食卓ににぎやかな時間が流れた", "dining", at);
      return;
    }
    r.room = roomForAction(key, id);
    if (key === "shopping") {
      state.chores.food = Math.min(28, (Number(state.chores.food) || 0) + 21);
      state.chores.shoppingNextAt = at + 6 * 60 * 60000;
      addEvent(id, "冷蔵庫の食料が少なくなり、もぐボンが買い出しから帰宅。食品庫に食料を補充した", "pantry", at);
    }
    if (key === "museum") {
      state.chores.museumReturnAt = at + a.minutes * 60000;
      state.chores.museumNextAt = at + (48 + Math.floor(Math.random() * 48)) * 60 * 60000;
      addEvent(id, "にじボンが博物館の仕事へ出かけた", "genkan", at);
    }
    var activityRoom = r.room;
    var targetPosition = furnitureSpot(activityRoom, key, id);
    r.x = targetPosition[0]; r.y = targetPosition[1]; r.walkingUntil = at + 3 * 60000;
    r.activity = a.activity;
    r.activityUntil = at + a.minutes * 60000;
    r.nextMoveAt = r.activityUntil + (15 + Math.floor(Math.random() * 31)) * 60000;
    r.nextActionAt = r.activityUntil + (20 + Math.floor(Math.random() * 55)) * 60000;
    r.lastActionAt = at;
    r.lastUpdatedAt = at;
    ["hunger", "energy", "mood", "clean", "hydration", "loneliness"].forEach(function (k) { r[k] = clamp(r[k] + (a[k] || 0)); });
    if (key === "play") state.chores.clutter = clamp(state.chores.clutter + 2);
    if (key === "dishes") { state.chores.dishes = clamp(state.chores.dishes - 8); state.chores.dishesNextAt = at + 30 * 60000; advanceChoreTurn(id, at); }
    if (key === "laundry") {
      advanceChoreTurn(id);
      var stages = ["basket", "washing", "drying", "folding"], current = stages.indexOf(state.chores.laundryStage);
      if (current < 0) current = 0;
      if (current === 0) { state.chores.laundry = clamp(state.chores.laundry + 2); state.chores.laundryStage = "washing"; addEvent(id, "洗濯機を回しはじめた", r.room, at); }
      else if (current === 1) { state.chores.laundryStage = "drying"; addEvent(id, "洗濯物を干した", r.room, at); }
      else if (current === 2) { state.chores.laundryStage = "folding"; addEvent(id, "乾いた洗濯物を取り込んだ", r.room, at); }
      else { state.chores.laundry = clamp(state.chores.laundry - 8); state.chores.laundryStage = "basket"; addEvent(id, "洗濯物をたたんでしまった", r.room, at); }
      state.chores.laundryNextAt = at + 35 * 60000;
    }
    if (key === "tidyCommon") { state.chores.clutter = clamp(state.chores.clutter - 8); state.chores.tidyNextAt = at + 30 * 60000; advanceChoreTurn(id); }
    if (key !== "laundry" && key !== "shopping" && key !== "museum") addEvent(id, a.text, r.room, at);
  }
  function choreWorker() {
    var start = state.chores.choreTurn || 0;
    for (var offset = 0; offset < IDS.length; offset++) {
      var id = IDS[(start + offset) % IDS.length];
      if (!(id === "hyoe" && isBabyHyoe())) return id;
    }
    return "";
  }
  function advanceChoreTurn(id, at) {
    var index = IDS.indexOf(id);
    state.chores.choreTurn = index < 0 ? 0 : (index + 1) % IDS.length;
    state.chores.lastChoreAt = at || Date.now();
  }
  function chooseAction(id, at) {
    var r = state.residents[id], d = new Date(at), h = d.getHours(), day = todayKey(at);
    var slot = mealSlot(at), slotKey = slot ? day + "-" + slot : "";
    if (id === "hyoe" && isBabyHyoe()) return "rest";
    if (r.hydration < 28) return "drink";
    if (r.loneliness > 76 && r.mood < 76) return "talk";
    if (r.hunger < 43) return "meal";
    if (slotKey && r.lastMealSlot !== slotKey && r.hunger < 96) {
      if (slot === "snack" && state.chores.food >= 2) return "snack";
      return "meal";
    }
    if (r.energy < 24 || (h >= 22 || h < 5) && r.energy < 72) return "sleep";
    if (r.clean < 28) return "wash";
    if (r.mood < 24) return "rest";
    if (id === "mogu" && state.chores.food <= 7 && at >= (state.chores.shoppingNextAt || 0)) return "shopping";
    if (id === "niji" && at >= (state.chores.museumNextAt || 0) && !state.chores.museumReturnAt) return "museum";
    if (id === choreWorker() && at > (state.chores.lastChoreAt || 0)) {
      if (state.chores.dishes >= 8 && at >= (state.chores.dishesNextAt || 0)) return "dishes";
      if ((state.chores.laundry >= 8 || state.chores.laundryStage !== "basket") && at >= (state.chores.laundryNextAt || 0)) return "laundry";
      if (state.chores.clutter >= 8 && at >= (state.chores.tidyNextAt || 0)) return "tidyCommon";
    }
    var persona = PERSONALITIES[id];
    if (persona && Math.random() < 0.48) {
      var routine = h >= 5 && h < 11 ? persona.morning : h >= 11 && h < 18 ? persona.day : persona.evening;
      if (routine && routine.length) return pick(routine);
    }
    var choices;
    if (h >= 5 && h < 9) {
      choices = ["wash", "garden", "read", "tidy", "talk", "rest"];
    } else if (h >= 9 && h < 17) {
      choices = ["play", "play", "garden", "read", "talk", "tidy", "rest"];
    } else if (h >= 17 && h < 22) {
      choices = ["talk", "talk", "rest", "read", "wash", "tidy"];
    } else {
      choices = ["sleep", "sleep", "rest", "read"];
    }
    if (slotKey && r.lastMealSlot !== slotKey && r.hunger < 96) return "meal";
    return pick(choices);
  }
  function maybeSocialize(at) {
    if (!state || at - (state.socialLastAt || 0) < 45 * 60000) return;
    var rooms = ["living", "kitchen", "niwa", "shosai"];
    var chances = [];
    function canJoin(id) {
      var activity = state.residents[id].activity;
      return activity.indexOf("ひとやすみ") >= 0 || activity.indexOf("読書") >= 0 ||
        activity.indexOf("外をながめ") >= 0 || activity.indexOf("のんびり") >= 0;
    }
    rooms.forEach(function (room) {
      var present = IDS.filter(function (id) {
        var r = state.residents[id];
        return r.room === room && r.activity.indexOf("眠") < 0 &&
          r.activity.indexOf("すや") < 0 && r.activity.indexOf("ごはん") < 0;
      });
      if (present.length < 2) return;
      present.forEach(function (leadId) {
        var activity = state.residents[leadId].activity;
        var kind = "";
        if (activity.indexOf("食器を洗") >= 0) kind = "dishes";
        else if (activity.indexOf("洗濯") >= 0) kind = "laundry";
        else if (activity.indexOf("片付") >= 0) kind = "tidy";
        else if (activity.indexOf("あそび") >= 0) kind = "play";
        else if (activity.indexOf("外をながめ") >= 0) kind = "garden";
        else if (activity.indexOf("読書") >= 0) kind = "read";
        if (!kind) return;
        present.filter(function (id) { return id !== leadId && canJoin(id); }).forEach(function (helperId) {
          chances.push({ room: room, lead: leadId, helper: helperId, kind: kind });
        });
      });
    });
    if (!chances.length) {
      var livingGroup = IDS.filter(function (id) {
        var resident = state.residents[id];
        return resident.room === "living" && id !== "hyoe" &&
          resident.activity.indexOf("眠") < 0 && resident.activity.indexOf("すや") < 0 &&
          resident.activity.indexOf("ごはん") < 0;
      });
      if (livingGroup.length >= 2 && Math.random() < 0.45) {
        var viewers = livingGroup.slice().sort(function () { return Math.random() - 0.5; }).slice(0, Math.min(4, livingGroup.length));
        viewers.forEach(function (id) {
          var resident = state.residents[id];
          resident.activity = "みんなでテレビを見ている";
          resident.activityUntil = at + 25 * 60000;
          resident.nextActionAt = resident.activityUntil + 20 * 60000;
          resident.lastActionAt = at;
          resident.lastUpdatedAt = at;
          resident.mood = clamp(resident.mood + 5);
        });
        for (var vi = 1; vi < viewers.length; vi++) {
          rememberTogether(viewers[0], viewers[vi], "living", "テレビを一緒に見たこと", at);
        }
        state.socialLastAt = at;
        addEvent("all", viewers.map(function (id) { return NAMES[id]; }).join("、") + "が居間に集まり、みんなでテレビを見た。", "living", at);
        return;
      }
      var pairs = [];
      rooms.forEach(function (room) {
        var present = IDS.filter(function (id) {
          var r = state.residents[id];
          return r.room === room && r.activity.indexOf("眠") < 0 && r.activity.indexOf("すや") < 0;
        });
        if (present.length >= 2) pairs.push({ room: room, residents: present });
      });
      if (!pairs.length) return;
      var pair = pick(pairs), first = pick(pair.residents);
      var others = pair.residents.filter(function (id) { return id !== first; });
      var second = pick(others);
      var topic = "同じ部屋で過ごしていた";
      var a = state.residents[first], b = state.residents[second];
      if (b.activity.indexOf("読書") >= 0 || a.activity.indexOf("読書") >= 0) topic = "読んでいる本のこと";
      else if (b.activity.indexOf("片付") >= 0 || a.activity.indexOf("片付") >= 0 || b.activity.indexOf("洗") >= 0 || a.activity.indexOf("洗") >= 0) topic = "おうちのこと";
      else if (b.activity.indexOf("あそ") >= 0 || a.activity.indexOf("あそ") >= 0) topic = "遊びのこと";
      else if (b.activity.indexOf("ごはん") >= 0 || a.activity.indexOf("ごはん") >= 0 || pair.room === "kitchen") topic = "食べもののこと";
      var VOICE = {
        oko: ["「" + topic + "、アタシも ちょっと 気になるわ」","「ふうん、それ、いいじゃない」","「べつに、聞いてあげてもいいわよ」","「今度は アタシも いっしょにやるわ」"],
        niko: ["「" + topic + "、おしゃべりしよう〜！」","「それ、いいね！　もっと聞かせて」","「いっしょに いると、たのしいね」","「あとで みんなにも おしえよう」"],
        hyoe: ["「" + topic + "…ボンも、きいてもいい？」","「いっしょ…うれしい…」","「ボン、おぼえておく…」","「また、おはなし、して…」"],
        mogu: ["「" + topic + "、ちょっと おしゃべりしよ〜」","「それ、いいね〜。もうすこし 聞かせて〜」","「いっしょに いると、時間が はやいね〜」","「あとで おやつも たべよ〜」"],
        nemu: ["「……" + topic + "、すこし はなそう」","「……それ、いいね」","「……いっしょ、おちつく」","「……ねむく なるまで、ここに いる」"],
        tere: ["「あの、" + topic + "、お話ししても いいですか」","「それ、すてきですね」","「いっしょに いると、ほっとします」","「あとで ノートに 書いておきます」"],
        niji: ["「ふむ、" + topic + "、語らうとするか」","「それは よい話であるな」","「共に過ごすと、時の流れが早いのである」","「今日のことは、帳面に記しておこう」"]
      };
      var lines = VOICE[first] || VOICE.niko;
      if (first === "hyoe" && isBabyHyoe()) lines = ["「ボン…」","「ボン、ボン…」","「ひょえ…ボン」"];
      rememberTogether(first, second, pair.room, topic, at);
      state.socialLastAt = at;
      addEvent("all", NAMES[first] + "と" + NAMES[second] + "がおしゃべりした。「" + topic + "」" + pick(lines), pair.room, at);
      return;
    }
    var choice = pick(chances), leader = state.residents[choice.lead], helper = state.residents[choice.helper];
    var detail = "", topic = "";
    if (choice.kind === "dishes") {
      helper.activity = "食器を拭いて手伝っている"; state.chores.dishes = clamp(state.chores.dishes - 2);
      detail = "食器洗いを手伝った"; topic = "食後の片付け";
    } else if (choice.kind === "laundry") {
      helper.activity = "洗濯物を一緒に干している";
      detail = "洗濯物の世話を手伝った"; topic = "洗濯のこと";
    } else if (choice.kind === "tidy") {
      helper.activity = "一緒に居間を片付けている"; state.chores.clutter = clamp(state.chores.clutter - 2);
      detail = "居間の片付けを手伝った"; topic = "お部屋の片付け";
    } else if (choice.kind === "play") {
      helper.activity = "いっしょに遊んでいる"; helper.mood = clamp(helper.mood + 7); helper.energy = clamp(helper.energy - 3);
      detail = "遊びに加わった"; topic = "一緒に遊んだこと";
    } else if (choice.kind === "garden") {
      helper.activity = "一緒に外をながめている"; helper.mood = clamp(helper.mood + 4);
      detail = "縁側で一緒に景色を眺めた"; topic = "外の景色";
    } else {
      helper.activity = "そばで静かに本を読んでいる";
      detail = "そばで一緒に読書をした"; topic = "本のこと";
    }
    helper.activityUntil = Math.max(at + 15 * 60000, Math.min(leader.activityUntil || at + 25 * 60000, at + 30 * 60000));
    helper.nextActionAt = helper.activityUntil + 20 * 60000;
    helper.lastActionAt = at;
    helper.lastUpdatedAt = at;
    rememberTogether(choice.lead, choice.helper, choice.room, topic, at);
    state.socialLastAt = at;
    addEvent("all", NAMES[choice.helper] + "が" + NAMES[choice.lead] + "のところへ来て、" + detail + "。", choice.room, at);
  }
  function rememberTogether(first, second, room, topic, at) {
    var memories = [
      NAMES[second] + "と" + ROOMS[room] + "で" + topic + "を一緒に過ごした",
      NAMES[first] + "と" + ROOMS[room] + "で" + topic + "を一緒に過ごした"
    ];
    [first, second].forEach(function (id, index) {
      var r = state.residents[id];
      r.memories = Array.isArray(r.memories) ? r.memories : [];
      r.memories.push({ at: at, text: memories[index], with: index === 0 ? second : first });
      if (r.memories.length > 20) r.memories.splice(0, r.memories.length - 20);
    });
    state.bonds = state.bonds || {};
    var pair = [first, second].sort().join(":");
    state.bonds[pair] = Math.min(100, (Number(state.bonds[pair]) || 35) + 3);
    try {
      if (window.BonExtra && typeof window.BonExtra.rel === "function") {
        window.BonExtra.rel(first, second, topic + "（" + ROOMS[room] + "）");
      }
    } catch (e) {}
  }
  function ensureBabyCompany(at) {
    if (!isBabyHyoe() || !state || !state.residents.hyoe) return;
    var baby = state.residents.hyoe;
    var dining = /ミルク|離乳食|食卓/.test(baby.activity || "");
    var room = dining ? "dining" : "living";
    baby.room = room;
    var ids = IDS.filter(function (id) { return id !== "hyoe"; });
    var currentId = baby.caregiverId;
    var current = currentId && state.residents[currentId];
    var rotate = !current || current.room !== room || at >= (baby.caregiverUntil || 0);
    if (rotate) {
      var candidates = ids.filter(function (id) {
        var r = state.residents[id];
        return r.room === room && r.activity.indexOf("眠") < 0 && r.activity.indexOf("すや") < 0 &&
          r.activity.indexOf("食卓") < 0 && r.activity.indexOf("ごはん") < 0;
      });
      if (!candidates.length) candidates = ids.filter(function (id) { return id !== currentId; });
      if (!candidates.length) candidates = ids;
      currentId = pick(candidates);
      baby.caregiverId = currentId;
      baby.caregiverUntil = at + 45 * 60000;
    }
    var guardian = state.residents[currentId];
    if (!guardian) return;
    guardian.room = room;
    var gp = furnitureSpot(room, "rest", currentId);
    guardian.x = gp[0]; guardian.y = gp[1]; guardian.walkingUntil = 0;
    var sleeping = guardian.activity.indexOf("眠") >= 0 || guardian.activity.indexOf("すや") >= 0;
    var eating = guardian.activity.indexOf("食卓") >= 0 || guardian.activity.indexOf("ごはん") >= 0;
    if (!sleeping && !eating) {
      guardian.activity = "ひょえボン(ほやほや)をそばで見守っている";
      guardian.activityUntil = Math.max(guardian.activityUntil || 0, at + STEP);
      guardian.nextActionAt = Math.max(guardian.nextActionAt || 0, at + STEP);
      guardian.nextMoveAt = Math.max(guardian.nextMoveAt || 0, at + STEP);
    }
    /* 赤ちゃんは見守り役の近くで過ごす。ずりばいも安全な範囲だけ。 */
    var crawling = /ずりばい/.test(baby.activity || "");
    baby.x = Math.max(10, Math.min(90, guardian.x + (crawling ? 13 : 7)));
    baby.y = Math.min(94, guardian.y + (crawling ? 5 : 2));
  }
  function advanceBabyHyoe(at) {
    if (!isBabyHyoe() || !state || !state.residents.hyoe) return;
    var baby = state.residents.hyoe;
    if (baby.hunger < 58) {
      if (baby.activity !== "おなかがすいて泣いている") {
        baby.activity = "おなかがすいて泣いている";
        baby.room = "living";
        baby.activityUntil = at + STEP;
        baby.nextActionAt = baby.activityUntil;
        addEvent("hyoe", "ひょえボン(ほやほや)がお腹を空かせて泣き始めた。ミルクを待っている", "living", at);
      }
      return;
    }
    if (at < (baby.activityUntil || 0)) return;
    var caregiver = state.residents[baby.caregiverId] || state.residents.niko;
    var caregiverName = NAMES[baby.caregiverId] || "そばにいるボン";
    var hour = new Date(at).getHours();
    var night = hour >= 21 || hour < 7;
    if (baby.energy < 72 && baby.energy >= 58 && Math.random() < 0.35) { baby.activity = "ねむくて ぐずぐず ボン… 泣いている"; baby.activityUntil = at + 10 * 60000; baby.nextActionAt = baby.activityUntil; addEvent("hyoe", "ひょえボン(ほやほや)があくびをして、眠そうに甘えた", "living", at); return; }
    var text = "", activity = "", duration = 20, delta = {};
    if (baby.energy < 58 || (night && baby.energy < 88) ||
      (hour >= 12 && hour < 17 && baby.energy < 82 && Math.random() < 0.22)) {
      text = "ひょえボン(ほやほや)が目をこすり、" + caregiverName + "に寝かしつけてもらった";
      activity = "お気に入りの毛布とぬいぐるみを抱いて お昼寝している";
      duration = 70 + Math.floor(Math.random() * 45); delta = { energy: 48, mood: 5 };
    } else if (baby.mood < 48) {
      text = caregiverName + "がひょえボン(ほやほや)を抱っこして、ゆらゆら揺らした";
      activity = caregiverName + "に 抱っこされて ゆらゆら甘えている";
      duration = 20; delta = { mood: 24, energy: -2 };
    } else {
      var games = [
        ["ぬいぐるみをぎゅっと抱いて、ほっぺを寄せている", "ひょえボン(ほやほや)がぬいぐるみを抱っこして遊んだ", "ぬいぐるみを ぎゅっと抱いている"],
        ["お気に入りの毛布を、ちいさな手でにぎにぎしている", "ひょえボン(ほやほや)が毛布をにぎにぎして遊んだ", "毛布を にぎにぎしている"],
        ["安全な遊び場で、ゆっくりずりばいをしている", "ひょえボン(ほやほや)が見守り役の近くをずりばいで探検した", "ずりばいで ゆっくり探検中"],
        [caregiverName + "の顔を見上げて、にこにこ笑っている", "ひょえボン(ほやほや)が" + caregiverName + "に笑いかけた", caregiverName + "の顔を見て にこにこ"],
        ["あんよをぱたぱた動かして、キャッキャと笑っている", "ひょえボン(ほやほや)が手足をぱたぱたさせて笑った", "手足を ぱたぱた ごきげん"],
        [caregiverName + "の後ろを、少しだけずりばいで追いかけている", "ひょえボン(ほやほや)が" + caregiverName + "の後ろを追いかけた", caregiverName + "の後ろを ちょこっと追いかけている"],
        [caregiverName + "の膝の上で、絵本を読んでもらっている", "ひょえボン(ほやほや)が" + caregiverName + "に絵本を読んでもらった", caregiverName + "の膝で 絵本を読んでもらっている"],
        ["両手を伸ばして、抱っこしてほしそうにしている", "ひょえボン(ほやほや)が両手を伸ばして抱っこをおねだりした", "両手を伸ばして 抱っこをおねだり"],
        ["クッションに寄りかかり、毛布を抱いてくつろいでいる", "ひょえボン(ほやほや)が柔らかいクッションでくつろいだ", "クッションで 毛布をぎゅっ"],
        [caregiverName + "が背中をとんとんして、けぷっとげっぷをさせている", "ひょえボン(ほやほや)が" + caregiverName + "に背中をとんとんされて、けぷっとげっぷした", caregiverName + "に 背中を とんとん けぷっ"],
        [caregiverName + "が、ほかほかのタオルで顔をやさしくふいてあげている", "ひょえボン(ほやほや)が" + caregiverName + "にお顔をふいてもらって、きもちよさそうにした", caregiverName + "に おかおを ふきふき"],
        [caregiverName + "が、ちいさな声で子守唄をうたってあげている", "ひょえボン(ほやほや)が" + caregiverName + "の子守唄を聞いてうとうとした", caregiverName + "の 子守唄で うとうと"],
        [caregiverName + "が、ふわふわのおくるみで包んであげている", "ひょえボン(ほやほや)が" + caregiverName + "におくるみで包んでもらった", caregiverName + "に おくるみで ぬくぬく"],
        [caregiverName + "が、がらがらを鳴らして見せている", "ひょえボン(ほやほや)が" + caregiverName + "のがらがらに手を伸ばして笑った", caregiverName + "の がらがらを つかまえようと ばたばた"],
        [caregiverName + "が、ひょえボン(ほやほや)の小さな足を、そっとにぎにぎしている", "ひょえボン(ほやほや)が" + caregiverName + "に足をにぎにぎされて、くすぐったそうにした", caregiverName + "に あんよを にぎにぎ"]
      ];
      var game = pick(games);
      activity = game[2]; text = game[1]; duration = 15 + Math.floor(Math.random() * 16);
      delta = { hunger: -2, energy: -4, mood: 8 };
      if (Math.random() < 0.24) {
        activity = caregiverName + "に 抱っこされて ゆらゆら";
        text = caregiverName + "がひょえボン(ほやほや)を抱っこして、ゆっくり揺らした";
        duration = 20; delta = { hunger: -1, energy: 2, mood: 12 };
      }
    }
    baby.activity = activity;
    baby.activityUntil = at + duration * 60000;
    baby.nextActionAt = baby.activityUntil;
    baby.lastActionAt = at;
    baby.lastUpdatedAt = at;
    Object.keys(delta).forEach(function (key) {
      if (key === "hunger" || key === "energy" || key === "mood") baby[key] = clamp(baby[key] + delta[key]);
    });
    addEvent("hyoe", text, /ミルク|離乳食|食卓/.test(activity) ? "dining" : "living", at);
  }
  function giveBabyMilk() {
    if (!state || !isBabyHyoe() || !state.residents.hyoe) return false;
    var now = Date.now();
    advance(now);
    var baby = state.residents.hyoe;
    if (baby.hunger >= 58) return false;
    baby.hunger = clamp(baby.hunger + 65);
    baby.mood = clamp(baby.mood + 18);
    baby.room = "dining";
    baby.activity = "みんなと同じ食卓で ミルクを飲んでいる";
    baby.activityUntil = now + 25 * 60000;
    baby.nextActionAt = baby.activityUntil;
    baby.lastMealType = "milk";
    baby.lastActionAt = now;
    baby.lastUpdatedAt = now;
    addEvent("hyoe", "ひょえボン(ほやほや)がミルクを飲み、泣き止んでほっとした", "dining", now);
    ensureBabyCompany(now);
    save(true);
    render();
    return true;
  }
  function finishMeal(id, at) {
    var r = state.residents[id];
    if (!r || r.activity !== "みんなで食卓を囲んでいる" || at < r.activityUntil) return;
    var destination = Math.random() < 0.6 ? "living" : id;
    r.room = destination;
    var position = furnitureSpot(destination, "rest", id);
    r.x = position[0]; r.y = position[1];
    r.walkingUntil = at + 3 * 60000;
    r.activity = "食後のひとやすみ";
    r.activityUntil = at + 15 * 60000;
    r.nextMoveAt = r.activityUntil;
    addEvent(id, "食事を終え、" + ROOMS[destination] + "へ移動してひとやすみ", destination, at);
  }
  function advance(now) {
    if (!state) return;
    var from = Number(state.updatedAt) || now;
    var elapsed = Math.max(0, Math.min(MAX_CATCHUP, now - from));
    if (!elapsed) return;
    var start = now - elapsed;
    for (var t = start; t <= now; t += STEP) {
      var day = todayKey(t);
      if (state.chores.lastLaundryDay !== day) { state.chores.laundry = clamp(state.chores.laundry + 4); state.chores.clutter = clamp(state.chores.clutter + 1); state.chores.lastLaundryDay = day; }
      IDS.forEach(function (id) {
        var r = state.residents[id];
        var _bb = id === "hyoe" && isBabyHyoe();
        r.hunger = clamp(r.hunger - (_bb ? 0.62 : 0.38));
        r.energy = clamp(r.energy - (_bb ? 0.31 : 0.22));
        r.mood = clamp(r.mood - 0.06);
        r.clean = clamp(r.clean - 0.025);
        r.hydration = clamp((Number(r.hydration) || 80) - 0.16);
        if (id !== "hyoe" || !isBabyHyoe()) { var companions = IDS.filter(function(other){ return other !== id && state.residents[other].room === r.room; }); r.loneliness = clamp((Number(r.loneliness) || 20) + (companions.length ? -0.12 : 0.045)); }
        if (id === "hyoe" && isBabyHyoe()) {
          ensureBabyCompany(t);
          advanceBabyHyoe(t);
        } else {
          finishMeal(id, t);
          if (t >= r.activityUntil && t >= r.nextActionAt) applyAction(id, chooseAction(id, t), t);
        }
      });
      if (state.chores.museumReturnAt && t >= state.chores.museumReturnAt) {
        state.chores.museumReturnAt = 0;
        state.chores.cans = Math.min(99, (Number(state.chores.cans) || 0) + 3);
        addEvent("niji", "博物館の仕事から帰宅。おみやげに缶詰を3つ持ち帰った", "genkan", t);
        var nr = state.residents.niji;
        nr.room = "living"; nr.activity = "缶詰をおみやげに持ち帰った"; nr.activityUntil = t + 20 * 60000;
      }
      IDS.forEach(function (id) {
        var r = state.residents[id], sleeping = r.activity.indexOf("眠") >= 0 || r.activity.indexOf("すや") >= 0;
        var eating = r.activity.indexOf("ごはん") >= 0 || r.activity.indexOf("食卓") >= 0;
        if (!(id === "hyoe" && isBabyHyoe()) && !sleeping && !eating && t >= (r.activityUntil || 0) && t >= (r.nextMoveAt || 0)) {
          var others = IDS.filter(function (otherId) { return otherId !== id && state.residents[otherId].room === r.room; }).map(function (otherId) { return state.residents[otherId]; });
          var nx = r.x, ny = r.y, attempts = 0, clear = false;
          while (attempts++ < 10 && !clear) {
            nx = 12 + Math.random() * 76; ny = 62 + Math.random() * 30;
            clear = others.every(function (other) { return Math.hypot(other.x - nx, other.y - ny) > 13; });
          }
          if (Math.hypot(r.x - nx, r.y - ny) > 5) {
            r.x = Math.round(nx * 10) / 10; r.y = Math.round(ny * 10) / 10;
            r.walkingUntil = t + 3 * 60000;
          }
          r.nextMoveAt = t + (15 + Math.floor(Math.random() * 31)) * 60000;
        }
      });
      maybeSocialize(t);
      ensureBabyCompany(t);
    }
    state.updatedAt = now;
    state.day = todayKey(now);
  }
  function save(makeBackup) {
    if (!state) return;
    state.day = todayKey(state.updatedAt);
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      if (makeBackup) localStorage.setItem(BACKUP_KEY, JSON.stringify({ savedAt: state.updatedAt, data: state }));
      localStorage.setItem(LOG_KEY, JSON.stringify(eventLog.slice(-120)));
    } catch (e) {
      statusMessage("保存領域がいっぱいのようだ。バックアップを書き出しておくと安心である。");
    }
  }
  function currentRoom() {
    if (personalView && validRoom(personalView)) return personalView;
    var active = document.querySelector("#bhRooms .bh-room.on");
    if (active && validRoom(active.dataset.room)) return active.dataset.room;
    var title = document.getElementById("bhRoomName");
    if (title) {
      var text = title.textContent.trim();
      var key = Object.keys(ROOMS).filter(function (k) { return ROOMS[k] === text; })[0];
      if (key) return key;
    }
    return "living";
  }
  function statusMessage(text) {
    var n = document.getElementById("bhaStatus");
    if (n) n.textContent = text;
  }
  function renderStage() {
    var stage = document.getElementById("hmSt");
    if (!stage || !state) return;
    var room = currentRoom(), residents = IDS.filter(function (id) { return state.residents[id].room === room; });
    var roomBackgrounds = {
      living: "居間.jpg",
      kitchen: "キッチン.jpg",
      dining: "ダイニング.jpg",
      bath: "お風呂場.jpg",
      laundry: "洗濯・洗面所.jpg",
      genkan: "玄関.jpg",
      niwa: "庭・縁側.jpg",
      shosai: "書斎・本だな.jpg",
      pantry: "食品庫.jpg",
      oko: "おこボンの個室.jpg",
      niko: "にこボンの個室.jpg",
      hyoe: "ひょえボンの個室.jpg",
      mogu: "もぐボンの個室.jpg",
      nemu: "ねむボンの個室.jpg",
      tere: "てれボンの個室.jpg",
      niji: "にじボンの個室.jpg"
    };
    var roomBackground = room === "hyoe" && isBabyHyoe() ? "ほやほやひょえボンのお部屋.jpg" : roomBackgrounds[room];
    var personalRoom = IDS.indexOf(room) >= 0;
    stage.style.aspectRatio = personalRoom ? "16 / 9" : "10 / 9";
    if (roomBackground) {
      stage.style.backgroundImage = 'url("' + encodeURI(roomBackground) + '?v=2049")';
      stage.style.backgroundSize = personalRoom ? "100% 100%" : "cover";
      stage.style.backgroundPosition = "center";
      stage.style.backgroundRepeat = "no-repeat";
      stage.style.backgroundColor = "#F1E4CC";
      if (!/^(niwa|shosai|bath|genkan)$/.test(room)) stage.querySelectorAll(".bh-furniture:not(.bh-hs)").forEach(function (item) { item.remove(); });
    } else {
      stage.style.backgroundImage = "";
      stage.style.backgroundSize = "";
      stage.style.backgroundPosition = "";
      stage.style.backgroundRepeat = "";
    }
    function groupPositions(count) {
      if (count >= 7) return [[12, 63], [37.5, 63], [62.5, 63], [88, 63], [20, 91], [50, 91], [80, 91]];
      if (count === 6) return [[20, 64], [50, 64], [80, 64], [20, 91], [50, 91], [80, 91]];
      if (count === 5) return [[20, 66], [50, 66], [80, 66], [33, 91], [67, 91]];
      if (count === 4) return [[27, 68], [73, 68], [27, 91], [73, 91]];
      if (count === 3) return [[20, 84], [50, 84], [80, 84]];
      if (count === 2) return [[36, 84], [64, 84]];
      return [[50, 84]];
    }
    var positions = groupPositions(residents.length);
    var illustrated = !!roomBackground;
    IDS.forEach(function (id) {
      var b = document.getElementById("hmb-" + id);
      if (!b) return;
      var index = residents.indexOf(id);
      var visible = index >= 0 || room === id;
      b.style.display = visible ? "block" : "none";
      if (visible) {
        var r = state.residents[id], p = positions[index >= 0 ? index % positions.length : 0] || initialPosition(id);
        var base = initialPosition(id);
        var displayX = Number.isFinite(r.x) ? r.x : p[0];
        var displayY = Number.isFinite(r.y) ? r.y : p[1];
        if (illustrated) {
          if (personalRoom) {
            var personalSpot = furnitureSpot(room, personalRoomAction(r.activity), id);
            displayX = personalSpot[0];
            displayY = personalSpot[1];
          } else {
            // 共用部屋は人数別の定位置を保ち、生活シミュレーションの移動を小さく反映する。
            displayX = (residents.length <= 1 ? 50 : p[0]) + Math.max(-2.5, Math.min(2.5, (displayX - base.x) * 0.18));
            displayY = (residents.length <= 1 ? 84 : p[1]) + Math.max(-1.2, Math.min(1.2, (displayY - base.y) * 0.18));
          }
        }
        var stageSize = residents.length <= 1 ? "30%" : residents.length === 2 ? "25%" : residents.length === 3 ? "22%" : residents.length === 4 ? "20%" : residents.length === 5 ? "19%" : residents.length === 6 ? "18%" : "17%";
        b.style.width = illustrated ? (room === "hyoe" && isBabyHyoe() ? "16%" : stageSize) : (room === "hyoe" && isBabyHyoe() ? "10%" : "18%");
        b.style.transition = "left 3.2s ease-in-out, top 3.2s ease-in-out";
        b.style.left = displayX + "%";
        b.style.top = displayY + "%";
        var walking = Date.now() < (r.walkingUntil || 0);
        b.classList.toggle("walking", walking);
        b.classList.remove("away");
        ["pose-sit","pose-sleep","pose-eat","pose-read","pose-play","pose-wash","pose-work","pose-talk","pose-rest","pose-idle"].forEach(function (cls) { b.classList.remove(cls); });
        var activity = r.activity || "";
        var roomAction = personalRoom ? personalRoomAction(activity) : "";
        var pose = walking ? "pose-idle" :
          /眠|すや|ふとん|ねそべ/.test(activity) ? "pose-sleep" :
          /ごはん|食卓/.test(activity) ? "pose-eat" :
          /読書|本を/.test(activity) ? "pose-read" :
          /あそび|遊んで/.test(activity) ? "pose-play" :
          /身じたく|はみがき|おふろ/.test(activity) ? "pose-wash" :
          /料理|食器|洗濯|片付|おかたづけ|手伝/.test(activity) ? "pose-work" :
          /おしゃべり|話し/.test(activity) ? "pose-talk" :
          /ひとやすみ|くつろぎ|外をながめ|景色/.test(activity) ? "pose-sit" :
          roomAction === "read" ? "pose-read" :
          roomAction === "play" ? "pose-play" :
          roomAction === "tidy" ? "pose-work" :
          roomAction === "rest" ? "pose-sit" : "pose-idle";
        b.classList.add(pose);
        var activityBadge = b.querySelector(".bh-activity");
        if (!activityBadge) {
          activityBadge = document.createElement("span");
          activityBadge.className = "bh-activity";
          activityBadge.setAttribute("aria-hidden", "true");
          b.appendChild(activityBadge);
        }
        var activityMark = personalActivityMark(activity);
        activityBadge.textContent = activityMark[0];
        activityBadge.title = activityMark[1];
        activityBadge.style.display = personalRoom && activityMark[0] ? "inline-flex" : "none";
      }
    });
    var note = document.getElementById("bhRoomNote");
    if (note) {
      if (residents.length) note.textContent = residents.map(function (id) { return NAMES[id] + "は" + state.residents[id].activity + "。"; }).join(" ");
      else note.textContent = "この部屋には、いまボンはいないようだ。";
    }
    var faces = document.getElementById("bhFaces");
    if (faces) IDS.forEach(function (id) {
      var b = faces.querySelector('[data-bon="' + id + '"]');
      if (!b) return;
      var s = b.querySelector(".bh-face-status");
      if (s) s.textContent = state.residents[id].activity;
      b.classList.toggle("present", state.residents[id].room === room);
    });
    lastRenderedRoom = room;
  }
  function renderNeeds() {
    if (!panel) return;
    var body = panel.querySelector(".bha-residents");
    if (!body) return;
    body.textContent = "";
    IDS.forEach(function (id) {
      var r = state.residents[id], card = document.createElement("article");
      card.className = "bha-resident";
      var top = document.createElement("div");
      top.className = "bha-resident-head";
      var name = document.createElement("b"); name.textContent = NAMES[id];
      var activity = document.createElement("span"); activity.textContent = ROOMS[r.room] + "・" + r.activity;
      top.appendChild(name); top.appendChild(activity); card.appendChild(top);
      [["hunger", "おなか"], ["energy", "元気"], ["mood", "ごきげん"], ["clean", "身ぎれい"], ["hydration", "水分"], ["loneliness", "さみしさ"]].forEach(function (field) {
        var line = document.createElement("div"), label = document.createElement("span"), bar = document.createElement("progress");
        line.className = "bha-meter"; label.textContent = field[1]; bar.max = 100; bar.value = r[field[0]];
        bar.setAttribute("aria-label", NAMES[id] + "の" + field[1]);
        line.appendChild(label); line.appendChild(bar); card.appendChild(line);
      });
      if (r.memories && r.memories.length) {
        var memory = document.createElement("p");
        memory.className = "bha-memory";
        memory.textContent = "おぼえていること：" + r.memories[r.memories.length - 1].text;
        card.appendChild(memory);
      }
      body.appendChild(card);
    });
    var log = panel.querySelector(".bha-events");
    if (log) {
      log.textContent = "";
      eventLog.slice(-8).reverse().forEach(function (e) {
        var li = document.createElement("li"), time = document.createElement("time"), name = document.createElement("b");
        time.textContent = new Date(e.at).toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" });
        name.textContent = e.id === "all" ? "みんな" : (NAMES[e.id] || "ボン");
        li.appendChild(time); li.appendChild(name); li.appendChild(document.createTextNode(e.text));
        log.appendChild(li);
      });
    }
  }
  function buildPanel() {
    var host = document.getElementById("bhLifeHub") || document.getElementById("bhDay");
    if (!host || document.getElementById("bhAutonomyPanel")) return;
    panel = document.createElement("section");
    panel.id = "bhAutonomyPanel";
    panel.className = "bha-panel";
    var title = document.createElement("h3"); title.textContent = "ボンたちの自律生活";
    var intro = document.createElement("p"); intro.className = "bha-intro";
    intro.textContent = "七体はそれぞれの部屋で、自分の時間を過ごしている。生活状態は自動で変化し、この端末に保存される。";
    var residents = document.createElement("div"); residents.className = "bha-residents";
    var profileTitle = document.createElement("h4"); profileTitle.textContent = "七体の個性とお気に入り";
    var profiles = document.createElement("div"); profiles.className = "bha-profiles";
    var bondTitle = document.createElement("h4"); bondTitle.textContent = "仲良しの記録";
    var bonds = document.createElement("div"); bonds.className = "bha-bonds";
    var h = document.createElement("h4"); h.textContent = "いまの生活状態";
    var weatherTitle = document.createElement("h4"); weatherTitle.textContent = "きょうの空模様";
    var weather = document.createElement("p"); weather.className = "bha-weather"; weather.id = "bhaWeather";
    var houseTitle = document.createElement("h4"); houseTitle.textContent = "おうちの家事";
    var housework = document.createElement("div"); housework.className = "bha-housework";
    var eventTitle = document.createElement("h4"); eventTitle.textContent = "最近の暮らし";
    var events = document.createElement("ol"); events.className = "bha-events";
    var tools = document.createElement("div"); tools.className = "bha-tools";
    var exportButton = document.createElement("button"); exportButton.type = "button"; exportButton.textContent = "バックアップを書き出す";
    var importButton = document.createElement("button"); importButton.type = "button"; importButton.textContent = "バックアップを復元";
    var input = document.createElement("input"); input.type = "file"; input.accept = "application/json,.json"; input.hidden = true;
    var status = document.createElement("p"); status.id = "bhaStatus"; status.className = "bha-status"; status.textContent = "自動保存中。バックアップは定期的に更新される。";
    exportButton.addEventListener("click", exportBackup);
    importButton.addEventListener("click", function () { input.click(); });
    input.addEventListener("change", importBackup);
    tools.appendChild(exportButton); tools.appendChild(importButton); tools.appendChild(input);
    panel.appendChild(title); panel.appendChild(intro); panel.appendChild(weatherTitle); panel.appendChild(weather); panel.appendChild(profileTitle); panel.appendChild(profiles); panel.appendChild(bondTitle); panel.appendChild(bonds); panel.appendChild(h); panel.appendChild(residents);
    panel.appendChild(houseTitle); panel.appendChild(housework);
    panel.appendChild(eventTitle); panel.appendChild(events); panel.appendChild(tools); panel.appendChild(status);
    panel.querySelector(".bha-events");
    panel.querySelector(".bha-residents");
    panel.querySelector(".bha-events").className = "bha-events";
    panel.querySelector(".bha-residents").className = "bha-residents";
    host.parentNode.insertBefore(panel, host.nextSibling);
    var style = document.createElement("style");
    style.id = "bhaStyle";
    style.textContent =
      "#bhAutonomyPanel{margin:14px 0;padding:14px;background:var(--card,#FFF8EA);border:2px solid var(--khaki,#55602A);border-radius:14px;color:var(--ink,#2E241C)}" +
      "#hmSt .walking img{animation:bhaWalkBob .42s ease-in-out infinite alternate}@keyframes bhaWalkBob{from{transform:translateY(0)}to{transform:translateY(-3px)}}" +
      "#hmSt .hmb .bh-activity{position:absolute;left:50%;top:-29px;transform:translateX(-50%);z-index:6;min-width:24px;height:24px;align-items:center;justify-content:center;padding:0 5px;border:1.5px solid var(--khaki,#55602A);border-radius:999px;background:rgba(255,248,234,.96);box-shadow:0 1px 3px rgba(46,36,28,.18);font-size:15px;line-height:1;pointer-events:none}" +
      "#hmSt .pose-sit img{transform-origin:50% 88%;animation:bhaSit 2.8s ease-in-out infinite}" +
      "#hmSt .pose-sleep img{transform-origin:50% 88%;animation:bhaSleep 2.4s ease-in-out infinite}" +
      "#hmSt .pose-eat img{transform-origin:50% 88%;animation:bhaEat .72s ease-in-out infinite}" +
      "#hmSt .pose-read img{transform-origin:50% 88%;animation:bhaRead 3.2s ease-in-out infinite}" +
      "#hmSt .pose-play img{transform-origin:50% 88%;animation:bhaPlay .9s ease-in-out infinite}" +
      "#hmSt .pose-wash img,#hmSt .pose-work img{transform-origin:50% 88%;animation:bhaWork 1.3s ease-in-out infinite}" +
      "#hmSt .pose-talk img{transform-origin:50% 88%;animation:bhaTalk 1.5s ease-in-out infinite}" +
      "#hmSt .pose-idle img{transform-origin:50% 88%;animation:bhaIdle 3.6s ease-in-out infinite}" +
      "@keyframes bhaSit{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(2px) scaleY(.97)}}" +
      "@keyframes bhaSleep{0%,100%{transform:scale(1,1)}50%{transform:scale(1.025,.98)}}" +
      "@keyframes bhaEat{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(2px) rotate(-2deg)}75%{transform:translateY(1px) rotate(2deg)}}" +
      "@keyframes bhaRead{0%,100%{transform:rotate(0)}50%{transform:translateY(1px) rotate(-2deg)}}" +
      "@keyframes bhaPlay{0%,100%{transform:translateY(0) rotate(0)}35%{transform:translateY(-5px) rotate(-4deg)}70%{transform:translateY(0) rotate(4deg)}}" +
      "@keyframes bhaWork{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(2px) rotate(-3deg)}}" +
      "@keyframes bhaTalk{0%,100%{transform:rotate(0)}30%{transform:rotate(-3deg)}70%{transform:rotate(3deg)}}" +
      "@keyframes bhaIdle{0%,100%{transform:translateY(0)}50%{transform:translateY(-1px)}}" +
      "#bhAutonomyPanel h3{margin:0 0 5px;font-size:19px;color:var(--khaki,#55602A)}#bhAutonomyPanel h4{margin:14px 0 7px;font-size:14px;color:var(--khaki,#55602A)}" +
      ".bha-intro,.bha-status{margin:4px 0;font-size:12px;line-height:1.6;color:var(--mute,#5B4C3E)}" +
      ".bha-residents{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}" +
      ".bha-profiles,.bha-bonds{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.bha-profile,.bha-bond{padding:8px;border:1px solid var(--ochre,#B07A3C);border-radius:9px;background:var(--bg,#F1E4CC);font-size:11px;line-height:1.55}.bha-profile b,.bha-bond b{display:block;font-size:12px;color:var(--khaki,#55602A)}.bha-profile span,.bha-bond span{display:block;color:var(--mute,#5B4C3E)}" +
      ".bha-housework{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.bha-housework div{padding:8px;border:1px solid var(--ochre,#B07A3C);border-radius:9px;background:var(--bg,#F1E4CC);font-size:12px;line-height:1.6}.bha-housework b{display:block;font-size:13px;color:var(--khaki,#55602A)}" +
      ".bha-memory{margin:6px 0 0;padding-top:5px;border-top:1px dashed var(--ochre-soft,#EAD9B2);font-size:10px;line-height:1.5;color:var(--mute,#5B4C3E)}" +
      ".bha-resident{min-width:0;padding:9px;border:1px solid var(--ochre,#B07A3C);border-radius:10px;background:var(--bg,#F1E4CC)}" +
      ".bha-resident-head{display:flex;flex-direction:column;gap:2px;margin-bottom:5px}.bha-resident-head b{font-size:13px}.bha-resident-head span{font-size:10px;color:var(--mute,#5B4C3E)}" +
      ".bha-meter{display:grid;grid-template-columns:48px minmax(0,1fr);gap:5px;align-items:center;margin:3px 0;font-size:10px}.bha-meter progress{width:100%;height:7px;accent-color:var(--khaki,#55602A)}" +
      ".bha-events{list-style:none;padding:0;margin:0}.bha-events li{padding:5px 0;border-top:1px dashed var(--ochre-soft,#EAD9B2);font-size:12px;line-height:1.5}.bha-events time{display:inline-block;min-width:43px;color:var(--mute,#5B4C3E);font-variant-numeric:tabular-nums}.bha-events b{margin-right:5px}" +
      ".bha-tools{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}.bha-tools button{min-height:42px;padding:7px 12px;border:1.5px solid var(--khaki,#55602A);border-radius:9px;background:var(--ochre-soft,#EAD9B2);color:var(--ink,#2E241C);font:inherit;font-size:12px}.bha-status{min-height:1.5em}" +
      "@media(max-width:380px){.bha-residents{grid-template-columns:1fr}.bha-tools button{flex:1 1 100%}}" +
      "#bhCalls,#bhNeedsPanel,.bhs-panel{display:none!important}";
    document.head.appendChild(style);
  }
  function exportBackup() {
    save(true);
    var payload = { app: "BON HOUSE", schema: 2, exportedAt: Date.now(), data: state };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = "bon-house-backup-" + todayKey(Date.now()) + ".json";
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    statusMessage("バックアップを書き出したぞ。大切に保管しておくのだ。");
  }
  function importBackup(e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var payload = JSON.parse(String(reader.result || ""));
        var incoming = payload && payload.data;
        if (!incoming || incoming.schema !== 2 || !incoming.residents || !IDS.every(function (id) { return incoming.residents[id]; })) throw new Error("invalid backup");
        if (!window.confirm("現在のおうちの記録を、選んだバックアップの内容に置き換えるか？")) return;
        var now = Date.now();
        state = freshState(now);
        IDS.forEach(function (id) { state.residents[id] = normalizeResident(id, incoming.residents[id], now); });
        state.events = Array.isArray(incoming.events) ? incoming.events.slice(-120) : [];
        eventLog = state.events;
        var importedChores = incoming.chores && typeof incoming.chores === "object" ? incoming.chores : {};
        state.chores = { dishes: clamp(importedChores.dishes), laundry: clamp(importedChores.laundry), clutter: clamp(importedChores.clutter), lastLaundryDay: typeof importedChores.lastLaundryDay === "string" ? importedChores.lastLaundryDay : todayKey(now), laundryStage: ["basket", "washing", "drying", "folding"].indexOf(importedChores.laundryStage) >= 0 ? importedChores.laundryStage : "basket" };
        state.updatedAt = Number(incoming.updatedAt) || now;
        advance(now);
        save(true); render();
        statusMessage("バックアップを復元した。");
      } catch (err) { statusMessage("このバックアップは読み込めなかった。ファイルを確認してほしい。"); }
      e.target.value = "";
    };
    reader.readAsText(file);
  }
  function renderHousework() {
    if (!panel || !state || !state.chores) return;
    var host = panel.querySelector(".bha-housework");
    if (!host) return;
    var stages = { basket: "洗濯待ち", washing: "洗濯中", drying: "干している", folding: "たたむところ" };
    var items = [["食器", state.chores.dishes, "洗い物"], ["洗濯", state.chores.laundry, stages[state.chores.laundryStage] || "洗濯待ち"], ["居間", state.chores.clutter, "片付け"], ["冷蔵庫", state.chores.food, "food"], ["缶詰", state.chores.cans, "cans"]];
    host.textContent = "";
    items.forEach(function (item) { var card=document.createElement("div"), title=document.createElement("b"), detail=document.createElement("span"); title.textContent=item[0]; detail.textContent=item[2]==="food" ? "食料 "+Math.round(item[1])+"/28（7以下で買い出し）" : item[2]==="cans" ? "おみやげ "+Math.round(item[1])+"個" : item[2]+"・たまり具合 "+Math.round(item[1])+"%"; card.appendChild(title); card.appendChild(detail); host.appendChild(card); });
  }
  function renderProfiles() {
    if (!panel) return;
    var host = panel.querySelector(".bha-profiles");
    if (host) {
      host.textContent = "";
      IDS.forEach(function(id) {
        var p = PERSONALITIES[id], card = document.createElement("div"), name = document.createElement("b"), trait = document.createElement("span"), favorite = document.createElement("span");
        card.className = "bha-profile"; name.textContent = NAMES[id]; trait.textContent = p.trait; favorite.textContent = "お気に入り："+p.favorite;
        card.appendChild(name); card.appendChild(trait); card.appendChild(favorite); host.appendChild(card);
      });
    }
    var bondsHost = panel.querySelector(".bha-bonds");
    if (bondsHost) {
      bondsHost.textContent = "";
      var pairs = Object.keys(state.bonds || {}).sort(function(a,b){return (state.bonds[b]||0)-(state.bonds[a]||0);}).slice(0,8);
      if (!pairs.length) { var empty=document.createElement("p"); empty.className="bha-intro"; empty.textContent="一緒に過ごすと、少しずつ仲良しの記録が増えていく。"; bondsHost.appendChild(empty); }
      pairs.forEach(function(pair) {
        var ids=pair.split(":"), card=document.createElement("div"), name=document.createElement("b"), detail=document.createElement("span"), score=document.createElement("progress");
        card.className="bha-bond"; name.textContent=(NAMES[ids[0]]||"ボン")+" ＆ "+(NAMES[ids[1]]||"ボン");
        var value=Math.max(0,Math.min(100,Number(state.bonds[pair])||0)); detail.textContent=value>=80?"とっても仲良し":value>=55?"仲良し":"交流を重ねている";
        score.max=100; score.value=value; score.setAttribute("aria-label","親しさ "+value);
        card.appendChild(name); card.appendChild(detail); card.appendChild(score); bondsHost.appendChild(card);
      });
    }
  }
  function render() {
    if (!state) return;
    var weatherNode = document.getElementById("bhaWeather");
    if (weatherNode) { var d=new Date(), m=d.getMonth()+1, season=m===12||m<=2?"冬":m<=5?"春":m<=8?"夏":"秋"; var skies=["晴れ","うすぐもり","風のある日","雨あがり"]; var sky=skies[(d.getDate()+m*3)%skies.length]; weatherNode.textContent=season+"の "+sky+"。"+(sky==="雨あがり"?"縁側に、しっとりした風が吹いている。":"窓の外を眺めながら、それぞれの時間を過ごしている。"); }
    renderStage();
    renderProfiles();
    renderNeeds();
    renderHousework();
  }
  function care(id, key) {
    if (!state || !state.residents[id]) return false;
    var now = Date.now(), r = state.residents[id];
    if (key === "bath") key = "wash";
    if (key === "water") key = "drink";
    if (id === "hyoe" && isBabyHyoe() && ["tidy","cook","dishes","laundry","tidyCommon","shopping","museum"].indexOf(key) >= 0) return false;
    var action = ACTIONS[key];
    advance(now);
    if (key === "meal") {
      state.chores.food = Math.max(0, (Number(state.chores.food) || 0) - 1);
      r.room = "dining"; var pos = furnitureSpot("dining", "meal", id);
      r.x = pos[0]; r.y = pos[1]; r.walkingUntil = now + 120000;
      r.activity = "ごはんを食べている"; r.activityUntil = now + 30 * 60000;
      r.nextActionAt = r.activityUntil + 20 * 60000;
      r.hunger = clamp(r.hunger + 52); r.energy = clamp(r.energy + 5);
      r.mood = clamp(r.mood + 8); r.clean = clamp(r.clean - 2);
      r.lastMealDay = todayKey(now); r.lastMealSlot = todayKey(now) + "-" + (mealSlot(now) || "meal"); r.lastActionAt = now; r.lastUpdatedAt = now;
      state.chores.dishes = clamp(state.chores.dishes + 1);
      addEvent(id, "ごはんを食べて、ひと息ついた", "dining", now);
    } else {
      if (!action) return false;
      r.room = roomForAction(key, id); var spot2 = furnitureSpot(r.room, key, id);
      r.x = spot2[0]; r.y = spot2[1]; r.walkingUntil = now + 120000;
      r.activity = action.activity; r.activityUntil = now + action.minutes * 60000;
      r.nextMoveAt = r.activityUntil + 20 * 60000; r.nextActionAt = r.activityUntil + 20 * 60000;
      r.lastActionAt = now; r.lastUpdatedAt = now;
      ["hunger","energy","mood","clean","hydration","loneliness"].forEach(function(k){r[k]=clamp(r[k]+(action[k]||0));});
      if(key==="play") state.chores.clutter=clamp(state.chores.clutter+1);
      addEvent(id, action.text, r.room, now);
    }
    ensureBabyCompany(now);
    save(true); render(); return true;
  }
  function furnitureUse(id, name, activity) {
    if (!state || !state.residents[id] || IDS.indexOf(id) < 0) return false;
    var now = Date.now();
    advance(now);
    var r = state.residents[id];
    if (!r) return false;
    var baby = id === "hyoe" && isBabyHyoe();
    var targetRoom = baby ? (validRoom(r.room) ? r.room : "living") : id;
    if (!baby) {
      r.room = targetRoom;
      var position = furnitureSpot(targetRoom, "rest", id);
      r.x = position[0]; r.y = position[1];
      r.walkingUntil = now + 90000;
    }
    r.activity = String(activity || (name + "を たのしんでいる")).slice(0, 50);
    r.activityUntil = now + (baby ? 4 : 7) * 60000;
    r.nextMoveAt = r.activityUntil + 5 * 60000;
    r.nextActionAt = r.activityUntil + 8 * 60000;
    r.lastActionAt = now;
    r.lastUpdatedAt = now;
    r.mood = clamp(r.mood + (baby ? 4 : 3));
    r.loneliness = clamp(r.loneliness - (baby ? 1 : 2));
    r.energy = clamp(r.energy - 1);
    addEvent(id, r.activity, targetRoom, now);
    ensureBabyCompany(now);
    save(true);
    render();
    return true;
  }
  function socialize(ids, text, room) {
    if (!state || !Array.isArray(ids)) return false;
    var now=Date.now(), valid=ids.filter(function(id){return state.residents[id];});
    if(!valid.length)return false;
    advance(now);
    var targetRoom = isBabyHyoe() && valid.indexOf("hyoe") >= 0 ? "living" : (validRoom(room) ? room : "living");
    state.bonds = state.bonds || {};
    valid.forEach(function(id){
      var r=state.residents[id], pos=furnitureSpot(targetRoom,"talk",id);
      r.room=targetRoom; r.x=pos[0]; r.y=pos[1]; r.walkingUntil=now+120000;
      r.mood=clamp(r.mood+10); r.loneliness=clamp((Number(r.loneliness)||20)-18); r.energy=clamp(r.energy-2);
      r.hunger=clamp(r.hunger-1); r.activity="みんなでおしゃべり中";
      r.activityUntil=now+25*60000; r.nextMoveAt=r.activityUntil+20*60000;
      r.nextActionAt=r.activityUntil+20*60000;
      r.lastActionAt=now; r.lastUpdatedAt=now;
      addEvent(id,text,targetRoom,now);
    });
    if(valid.length>1) { rememberTogether(valid[0],valid[1],targetRoom,text,now); }
    ensureBabyCompany(now);
    state.socialLastAt=now; save(true); render(); return true;
  }
  function tick() {
    if (!state) return;
    var now = Date.now();
    if (now - state.updatedAt >= STEP) advance(now);
    if (!document.hidden) render();
    if (!saveTimer || now - saveTimer > 60000) { save(true); saveTimer = now; }
  }
  function start() {
    if (state) return;
    load();
    var roomTabs = document.getElementById("bhRooms");
    if (roomTabs) roomTabs.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest(".bh-room")) {
        personalView = "";
        window.setTimeout(render, 0);
      }
    }, true);
    buildPanel();
    render();
    window.setInterval(tick, 30000);
    window.setInterval(renderStage, 1600);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) { advance(Date.now()); render(); save(true); } });
    window.addEventListener("pagehide", function () { save(true); });
    window.addEventListener("beforeunload", function () { save(true); });
    window.setTimeout(function () { render(); }, 900);
  }
  window.BonHouseAutonomy = {
    tick: tick,
    care: care,
    giveBabyMilk: giveBabyMilk,
    socialize: socialize,
    furnitureUse: furnitureUse,
    getState: function () { return state; },
    save: function () { save(true); },
    render: render,
    openRoom: function (id) {
      if (!state || !validRoom(id)) return false;
      var tab = document.querySelector("#bhRooms [data-room=\"" + id + "\"]");
      if (tab) { personalView = ""; tab.click(); }
      else {
        personalView = id;
        var roomName = document.getElementById("bhRoomName");
        if (roomName) roomName.textContent = (id === "hyoe" && isBabyHyoe()) ? "ほやほやひょえの おへや" : ROOMS[id];
        render();
      }
      return true;
    },
    openBon: function (id) {
      if (!state || !state.residents[id]) return;
      var tab = document.querySelector("#bhRooms [data-room=\"" + id + "\"]");
      if (tab) { personalView = ""; tab.click(); }
      else {
        personalView = id;
        var name = document.getElementById("bhRoomName");
        if (name) name.textContent = (id === "hyoe" && isBabyHyoe()) ? "ほやほやひょえの おへや" : (ROOMS[id] || "個室");
        render();
      }
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
  var attempts = 0, waiter = window.setInterval(function () {
    if (document.getElementById("hmSt") && document.getElementById("bhRoomName")) {
      window.clearInterval(waiter); start();
    } else if (++attempts > 60) window.clearInterval(waiter);
  }, 500);
})();