#!/usr/bin/env python3
"""Create a deterministic, free daily Bon House event for Japan time."""
from datetime import datetime, timezone, timedelta
import json
from pathlib import Path

JST = timezone(timedelta(hours=9))
today = datetime.now(timezone.utc).astimezone(JST).date()
events = [
    {"title":"おにぎりづくり","room":"kitchen","room_name":"台所","participants":["mogu"],"action":"もぐボンが みんなの おにぎりを にぎっているよ。","line":"まんまるに できたかな〜？"},
    {"title":"おちゃの じかん","room":"living","room_name":"みんなの居間","participants":["tere","niko"],"action":"てれボンが おちゃを ならべ、にこボンが みんなを よんでいるよ。","line":"いっしょに のみませんか…？"},
    {"title":"ぬいぐるみの ならびかえ","room":"hyoe","room_name":"ひょえの部屋","participants":["hyoe"],"action":"ひょえボンが ぬいぐるみを ひとつずつ ならべているよ。","line":"…みんな、ここに いてね"},
    {"title":"おひるね","room":"nemu","room_name":"ねむの部屋","participants":["nemu"],"action":"ねむボンが まくらを ととのえて、うとうとしているよ。","line":"ふあ…もう ちょっとだけ…"},
    {"title":"おえかき","room":"niko","room_name":"にこの部屋","participants":["niko","oko"],"action":"にこボンと おこボンが いっしょに おえかきを しているよ。","line":"アタシの絵、なかなかでしょ！"},
    {"title":"ほんの じかん","room":"tere","room_name":"てれの部屋","participants":["tere"],"action":"てれボンが おきにいりの ほんを ひらいているよ。","line":"この おはなし、とても すてきです…"},
    {"title":"しりょうの せいり","room":"niji","room_name":"にじの部屋","participants":["niji"],"action":"にじボンが 資料集を ならべなおしているよ。","line":"うむ、分類は大切であるぞ"},
    {"title":"おそうじ","room":"living","room_name":"みんなの居間","participants":["oko","mogu"],"action":"おこボンが そうじを はじめ、もぐボンが いっしょに かたづけているよ。","line":"ほら、そっちも おねがいね！"},
    {"title":"ゆうやけを ながめる","room":"living","room_name":"みんなの居間","participants":["hyoe","tere"],"action":"ひょえボンと てれボンが まどべで ゆうやけを ながめているよ。","line":"…そら、きれいだね"},
    {"title":"あしたの じゅんび","room":"oko","room_name":"おこの部屋","participants":["oko"],"action":"おこボンが あしたの じゅんびを ととのえているよ。","line":"よし、これで ばっちり！"},
    {"title":"クラシックの じかん","room":"niji","room_name":"にじの部屋","participants":["niji","nemu"],"action":"にじボンが クラシックを くちずさみ、ねむボンが きいているよ。","line":"ふあ…いい きょく…"},
    {"title":"はっぱの おせわ","room":"kitchen","room_name":"台所","participants":["mogu","niko"],"action":"もぐボンが はっぱの ようすを みて、にこボンが みずを はこんでいるよ。","line":"おおきく なあれ〜！"},
    {"title":"てあそび","room":"living","room_name":"みんなの居間","participants":["niko","hyoe"],"action":"にこボンが てあそびを はじめ、ひょえボンが まねしているよ。","line":"…こう？ えへへ"},
    {"title":"ノートの じかん","room":"tere","room_name":"てれの部屋","participants":["tere","niji"],"action":"てれボンが ノートを かき、にじボンが そっと のぞいているよ。","line":"ふむ、よい記録になりそうだな"}
]
event = events[today.toordinal() % len(events)]
payload = {"date": today.isoformat(), **event}
Path("bonhouse-day.json").write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Generated Bon House event for {today.isoformat()}: {event['title']}")
