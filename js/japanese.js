/* Japanese practice (languages page): flashcards built from the vocabulary tables
   and a random sentence generator. Plain JS, no libraries. */
(function () {
  /* greeting: hovering a Japanese part highlights its English (or Basque) part and the other way round */
  [].forEach.call(document.querySelectorAll(".hello .hl"), function (el) {
    function mark(on) {
      [].forEach.call(document.querySelectorAll('.hello .hl[data-p="' + el.getAttribute("data-p") + '"]'), function (x) { x.classList.toggle("on", on); });
    }
    el.addEventListener("mouseenter", function () { mark(true); });
    el.addEventListener("mouseleave", function () { mark(false); });
    el.addEventListener("click", function () { mark(!el.classList.contains("on")); });
  });

  var root = document.getElementById("practice");
  if (!root) return;
  /* {kanji|reading} markup -> ruby */
  function R(t) { return t.replace(/\{([^|}]+)\|([^}]+)\}/g, "<ruby>$1<rt>$2</rt></ruby>"); }
  var eu = root.getAttribute("data-lang") === "eu";
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ---------- flashcards ---------- */
  var deck = [].map.call(document.querySelectorAll("#vocabulary tbody tr[data-cat]"), function (r) {
    return { cat: r.getAttribute("data-cat"), jp: r.querySelector(".jp"), rom: r.querySelector(".rom").textContent, mean: r.querySelector(".mean").textContent };
  });
  var front = document.getElementById("fc-front"), back = document.getElementById("fc-back");
  var selCat = document.getElementById("fc-cat"), selDir = document.getElementById("fc-dir");
  var cur = null;

  function plainJp(card) {
    var c = card.jp.cloneNode(true);
    [].forEach.call(c.querySelectorAll("rt"), function (x) { x.remove(); });
    return c.innerHTML;
  }
  function nextCard() {
    var pool = deck.filter(function (c) { return selCat.value === "all" || c.cat === selCat.value; });
    if (!pool.length) return;
    var c = pick(pool);
    if (pool.length > 1) { var guard = 0; while (c === cur && guard++ < 20) c = pick(pool); }
    cur = c;
    back.hidden = true;
    if (selDir.value === "jm") {
      front.setAttribute("lang", "ja"); front.innerHTML = c.jp.innerHTML;
      back.removeAttribute("lang"); back.innerHTML = "";
      var a = document.createElement("div"); a.className = "fc-jp"; a.setAttribute("lang", "ja"); a.innerHTML = c.jp.innerHTML; back.appendChild(a);
      var r = document.createElement("div"); r.className = "fc-r"; r.textContent = c.rom; back.appendChild(r);
      var m = document.createElement("div"); m.className = "fc-m"; m.textContent = c.mean; back.appendChild(m);
    } else {
      front.removeAttribute("lang"); front.textContent = c.mean;
      back.innerHTML = "";
      var a2 = document.createElement("div"); a2.className = "fc-jp"; a2.setAttribute("lang", "ja"); a2.innerHTML = c.jp.innerHTML; back.appendChild(a2);
      var r2 = document.createElement("div"); r2.className = "fc-r"; r2.textContent = c.rom; back.appendChild(r2);
    }
  }
  document.getElementById("fc-ans").addEventListener("click", function () { back.hidden = false; });
  document.getElementById("fc-next").addEventListener("click", nextCard);
  selCat.addEventListener("change", nextCard);
  selDir.addEventListener("change", nextCard);
  nextCard();

  /* ---------- kanji flashcards (only the kanji he knows; the front has no furigana on purpose) ---------- */
  var KANJI = [
    { k: "一", kun: "ひと(つ) (hito-tsu)", on: "いち (ichi)", en: "one", eu: "bat",
      ex: [{ jp: "{一|いち}", rom: "ichi", en: "one", eu: "bat" }, { jp: "{一時|いちじ}", rom: "ichiji", en: "one o'clock", eu: "ordu bata" }] },
    { k: "二", kun: "ふた(つ) (futa-tsu)", on: "に (ni)", en: "two", eu: "bi",
      ex: [{ jp: "{二|に}", rom: "ni", en: "two", eu: "bi" }, { jp: "{二十|にじゅう}", rom: "nijū", en: "twenty", eu: "hogei" }] },
    { k: "三", kun: "み(っつ) (mi-ttsu)", on: "さん (san)", en: "three", eu: "hiru",
      ex: [{ jp: "{三|さん}", rom: "san", en: "three", eu: "hiru" }, { jp: "{三人|さんにん}", rom: "sannin", en: "three people", eu: "hiru pertsona" }] },
    { k: "四", kun: "よ(っつ) (yo-ttsu)", on: "し (shi), よん (yon)", en: "four", eu: "lau",
      ex: [{ jp: "{四|よん}", rom: "yon", en: "four", eu: "lau" }, { jp: "{四時|よじ}", rom: "yoji", en: "four o'clock", eu: "lauak" }] },
    { k: "五", kun: "いつ(つ) (itsu-tsu)", on: "ご (go)", en: "five", eu: "bost",
      ex: [{ jp: "{五|ご}", rom: "go", en: "five", eu: "bost" }, { jp: "{五時|ごじ}", rom: "goji", en: "five o'clock", eu: "bostak" }] },
    { k: "六", kun: "む(っつ) (mu-ttsu)", on: "ろく (roku)", en: "six", eu: "sei",
      ex: [{ jp: "{六|ろく}", rom: "roku", en: "six", eu: "sei" }, { jp: "{六時|ろくじ}", rom: "rokuji", en: "six o'clock", eu: "seiak" }] },
    { k: "七", kun: "なな(つ) (nana-tsu)", on: "しち (shichi), なな (nana)", en: "seven", eu: "zazpi",
      ex: [{ jp: "{七|なな}", rom: "nana", en: "seven", eu: "zazpi" }, { jp: "{七分|ななふん}", rom: "nanafun", en: "seven minutes", eu: "zazpi minutu" }] },
    { k: "八", kun: "や(っつ) (ya-ttsu)", on: "はち (hachi)", en: "eight", eu: "zortzi",
      ex: [{ jp: "{八|はち}", rom: "hachi", en: "eight", eu: "zortzi" }, { jp: "{八十円|はちじゅうえん}", rom: "hachijū en", en: "80 yen", eu: "80 yen" }] },
    { k: "九", kun: "ここの(つ) (kokono-tsu)", on: "きゅう (kyū), く (ku)", en: "nine", eu: "bederatzi",
      ex: [{ jp: "{九|きゅう}", rom: "kyū", en: "nine", eu: "bederatzi" }, { jp: "{九時|くじ}", rom: "kuji", en: "nine o'clock", eu: "bederatziak" }] },
    { k: "十", kun: "とお (tō)", on: "じゅう (jū), じっ (jis-)", en: "ten", eu: "hamar",
      ex: [{ jp: "{十|じゅう}", rom: "jū", en: "ten", eu: "hamar" }, { jp: "{十時|じゅうじ}", rom: "jūji", en: "ten o'clock", eu: "hamarrak" }, { jp: "{二十|にじゅう}", rom: "nijū", en: "twenty", eu: "hogei" }] },
    { k: "日", kun: "ひ (hi)", on: "にち (nichi), じつ (jitsu)", en: "day; sun", eu: "eguna; eguzkia",
      ex: [{ jp: "{日本|にほん}", rom: "nihon", en: "Japan", eu: "Japonia" }, { jp: "{日曜日|にちようび}", rom: "nichiyōbi", en: "Sunday", eu: "igandea" }, { jp: "{毎日|まいにち}", rom: "mainichi", en: "every day", eu: "egunero" }] },
    { k: "月", kun: "つき (tsuki)", on: "げつ (getsu), がつ (gatsu)", en: "moon; month", eu: "ilargia; hilabetea",
      ex: [{ jp: "{月|つき}", rom: "tsuki", en: "moon", eu: "ilargia" }, { jp: "{月曜日|げつようび}", rom: "getsuyōbi", en: "Monday", eu: "astelehena" }, { jp: "{一月|いちがつ}", rom: "ichigatsu", en: "January", eu: "urtarrila" }] },
    { k: "火", kun: "ひ (hi)", on: "か (ka)", en: "fire", eu: "sua",
      ex: [{ jp: "{火|ひ}", rom: "hi", en: "fire", eu: "sua" }, { jp: "{火曜日|かようび}", rom: "kayōbi", en: "Tuesday", eu: "asteartea" }] },
    { k: "水", kun: "みず (mizu)", on: "すい (sui)", en: "water", eu: "ura",
      ex: [{ jp: "{水|みず}", rom: "mizu", en: "water", eu: "ura" }, { jp: "{水曜日|すいようび}", rom: "suiyōbi", en: "Wednesday", eu: "asteazkena" }] },
    { k: "木", kun: "き (ki)", on: "もく (moku), ぼく (boku)", en: "tree; wood", eu: "zuhaitza; egurra",
      ex: [{ jp: "{木|き}", rom: "ki", en: "tree", eu: "zuhaitza" }, { jp: "{木曜日|もくようび}", rom: "mokuyōbi", en: "Thursday", eu: "osteguna" }] },
    { k: "金", kun: "かね (kane)", on: "きん (kin), こん (kon)", en: "metal; gold; money", eu: "metala; urrea; dirua",
      ex: [{ jp: "{金|きん}", rom: "kin", en: "gold", eu: "urrea" }, { jp: "お{金|かね}", rom: "okane", en: "money", eu: "dirua" }, { jp: "{金曜日|きんようび}", rom: "kin’yōbi", en: "Friday", eu: "ostirala" }] },
    { k: "山", kun: "やま (yama)", on: "さん (san)", en: "mountain", eu: "mendia",
      ex: [{ jp: "{山|やま}", rom: "yama", en: "mountain", eu: "mendia" }, { jp: "{富士山|ふじさん}", rom: "Fujisan", en: "Mount Fuji", eu: "Fuji mendia" }] },
    { k: "本", kun: "もと (moto)", on: "ほん (hon)", en: "book; origin", eu: "liburua; jatorria",
      ex: [{ jp: "{本|ほん}", rom: "hon", en: "book", eu: "liburua" }, { jp: "{日本|にほん}", rom: "nihon", en: "Japan", eu: "Japonia" }, { jp: "{古本|ふるほん}", rom: "furuhon", en: "second-hand book", eu: "bigarren eskuko liburua" }] },
    { k: "雨", kun: "あめ (ame), あま (ama)", on: "う (u)", en: "rain", eu: "euria",
      ex: [{ jp: "{雨|あめ}", rom: "ame", en: "rain", eu: "euria" }, { jp: "{大雨|おおあめ}", rom: "ōame", en: "heavy rain", eu: "euri jasa" }, { jp: "{梅雨|つゆ}", rom: "tsuyu", en: "rainy season", eu: "euri garaia" }] },
    { k: "傘", kun: "かさ (kasa)", on: "さん (san)", en: "umbrella", eu: "aterkia",
      ex: [{ jp: "{傘|かさ}", rom: "kasa", en: "umbrella", eu: "aterkia" }, { jp: "{雨傘|あまがさ}", rom: "amagasa", en: "rain umbrella", eu: "euri-aterkia" }, { jp: "{日傘|ひがさ}", rom: "higasa", en: "parasol", eu: "eguzkitakoa" }] },
    { k: "人", kun: "ひと (hito)", on: "じん (jin), にん (nin)", en: "person", eu: "pertsona",
      ex: [{ jp: "{人|ひと}", rom: "hito", en: "person", eu: "pertsona" }, { jp: "{三人|さんにん}", rom: "sannin", en: "three people", eu: "hiru pertsona" }, { jp: "{日本人|にほんじん}", rom: "nihonjin", en: "Japanese person", eu: "japoniarra" }] },
    { k: "私", kun: "わたし (watashi)", on: "し (shi)", en: "I, me", eu: "ni",
      ex: [{ jp: "{私|わたし}", rom: "watashi", en: "I", eu: "ni" }, { jp: "{私|わたし}たち", rom: "watashitachi", en: "we", eu: "gu" }] },
    { k: "父", kun: "ちち (chichi)", on: "ふ (fu)", en: "father", eu: "aita", x: { en: "In お{父|とう}さん it is read とう (tō).", eu: "お{父|とう}さん-en とう (tō) irakurtzen da." },
      ex: [{ jp: "{父|ちち}", rom: "chichi", en: "my father", eu: "nire aita" }, { jp: "お{父|とう}さん", rom: "otōsan", en: "father (yours or someone else's)", eu: "aita (zurea edo besteena)" }] },
    { k: "母", kun: "はは (haha)", on: "ぼ (bo)", en: "mother", eu: "ama", x: { en: "In お{母|かあ}さん it is read かあ (kā).", eu: "お{母|かあ}さん-en かあ (kā) irakurtzen da." },
      ex: [{ jp: "{母|はは}", rom: "haha", en: "my mother", eu: "nire ama" }, { jp: "お{母|かあ}さん", rom: "okāsan", en: "mother (yours or someone else's)", eu: "ama (zurea edo besteena)" }] },
    { k: "手", kun: "て (te)", on: "しゅ (shu)", en: "hand", eu: "eskua",
      ex: [{ jp: "{手|て}", rom: "te", en: "hand", eu: "eskua" }, { jp: "{上手|じょうず}", rom: "jōzu", en: "good at, skilful", eu: "trebea" }, { jp: "{歌手|かしゅ}", rom: "kashu", en: "singer", eu: "abeslaria" }] },
    { k: "目", kun: "め (me)", on: "もく (moku)", en: "eye", eu: "begia",
      ex: [{ jp: "{目|め}", rom: "me", en: "eye", eu: "begia" }, { jp: "{目的|もくてき}", rom: "mokuteki", en: "purpose, goal", eu: "helburua" }, { jp: "{一目|ひとめ}", rom: "hitome", en: "a glance", eu: "begirada bat" }] },
    { k: "国", kun: "くに (kuni)", on: "こく (koku)", en: "country", eu: "herrialdea",
      ex: [{ jp: "{国|くに}", rom: "kuni", en: "country", eu: "herrialdea" }, { jp: "{外国|がいこく}", rom: "gaikoku", en: "foreign country", eu: "atzerria" }, { jp: "{中国|ちゅうごく}", rom: "Chūgoku", en: "China", eu: "Txina" }] },
    { k: "大", kun: "おお(きい) (ō-kii)", on: "だい (dai)", en: "big", eu: "handia",
      ex: [{ jp: "{大|おお}きい", rom: "ōkii", en: "big", eu: "handia" }, { jp: "{大学|だいがく}", rom: "daigaku", en: "university", eu: "unibertsitatea" }] },
    { k: "小", kun: "ちい(さい) (chii-sai)", on: "しょう (shō)", en: "small", eu: "txikia",
      ex: [{ jp: "{小|ちい}さい", rom: "chiisai", en: "small", eu: "txikia" }, { jp: "{小学生|しょうがくせい}", rom: "shōgakusei", en: "elementary school pupil", eu: "lehen hezkuntzako ikaslea" }] },
    { k: "円", kun: "—", on: "えん (en)", en: "yen; circle", eu: "yena; zirkulua",
      ex: [{ jp: "{円|えん}", rom: "en", en: "yen", eu: "yena" }, { jp: "{八十円|はちじゅうえん}", rom: "hachijū en", en: "80 yen", eu: "80 yen" }] },
    { k: "分", kun: "わ(ける) (wa-keru)", on: "ふん (fun), ぷん (pun)", en: "minute; part", eu: "minutua; zatia",
      ex: [{ jp: "{五分|ごふん}", rom: "gofun", en: "five minutes", eu: "bost minutu" }, { jp: "{十分|じゅっぷん}", rom: "juppun", en: "ten minutes", eu: "hamar minutu" }, { jp: "{三十分|さんじゅっぷん}", rom: "sanjuppun", en: "thirty minutes", eu: "hogeita hamar minutu" }] },
    { k: "休", kun: "やす(む) (yasu-mu)", on: "きゅう (kyū)", en: "rest; holiday", eu: "atsedena; oporrak",
      ex: [{ jp: "{休|やす}み", rom: "yasumi", en: "holiday, day off", eu: "oporrak, jaieguna" }, { jp: "{夏休|なつやす}み", rom: "natsuyasumi", en: "summer holidays", eu: "udako oporrak" }, { jp: "{休日|きゅうじつ}", rom: "kyūjitsu", en: "day off", eu: "jaieguna" }] },
    { k: "食", kun: "た(べる) (ta-beru)", on: "しょく (shoku)", en: "food; eat", eu: "janaria; jan",
      ex: [{ jp: "{食|た}べます", rom: "tabemasu", en: "eat", eu: "jaten" }, { jp: "{食|た}べ{物|もの}", rom: "tabemono", en: "food", eu: "janaria" }, { jp: "{食事|しょくじ}", rom: "shokuji", en: "meal", eu: "otordua" }] },
    { k: "見", kun: "み(る) (mi-ru)", on: "けん (ken)", en: "see; look; watch", eu: "ikusi; begiratu",
      ex: [{ jp: "{見|み}ます", rom: "mimasu", en: "see, watch", eu: "ikusten, ikusi" }, { jp: "{花見|はなみ}", rom: "hanami", en: "flower viewing", eu: "loreak ikustea" }, { jp: "{見学|けんがく}", rom: "kengaku", en: "study visit", eu: "bisita ikasgarria" }] },
    { k: "言", kun: "い(う) (i-u), こと (koto)", on: "げん (gen), ごん (gon)", en: "say; word", eu: "esan; hitza",
      ex: [{ jp: "と{言|い}います", rom: "to iimasu", en: "is called", eu: "deitzen da" }, { jp: "{言葉|ことば}", rom: "kotoba", en: "word, language", eu: "hitza, hizkuntza" }, { jp: "{一言|ひとこと}", rom: "hitokoto", en: "a word", eu: "hitz bat" }] },
    { k: "新", kun: "あたら(しい) (atara-shii)", on: "しん (shin)", en: "new", eu: "berria",
      ex: [{ jp: "{新|あたら}しい", rom: "atarashii", en: "new", eu: "berria" }, { jp: "{新聞|しんぶん}", rom: "shinbun", en: "newspaper", eu: "egunkaria" }, { jp: "{新年|しんねん}", rom: "shinnen", en: "new year", eu: "urte berria" }] },
    { k: "古", kun: "ふる(い) (furu-i)", on: "こ (ko)", en: "old (things)", eu: "zaharra (gauzak)",
      ex: [{ jp: "{古|ふる}い", rom: "furui", en: "old", eu: "zaharra" }, { jp: "{古本|ふるほん}", rom: "furuhon", en: "second-hand book", eu: "bigarren eskuko liburua" }, { jp: "{中古|ちゅうこ}", rom: "chūko", en: "second-hand", eu: "bigarren eskukoa" }] }
  ];
  (function () { /* kanji chart in Alphabets: the kanji he knows, with readings and meaning (hidden with the toggle) */
    var g = document.getElementById("kana-kanji"); if (!g) return;
    KANJI.forEach(function (c) {
      var b = document.createElement("button"); b.type = "button"; b.className = "c";
      var j = document.createElement("span"); j.className = "j"; j.textContent = c.k;
      var r = document.createElement("span"); r.className = "r"; r.setAttribute("lang", eu ? "eu" : "en");
      r.innerHTML = (eu ? c.eu : c.en) + "<br>kun: " + c.kun.replace(/ \(.*$/, "") + " \u00b7 on: " + c.on.replace(/ \([^)]*\)/g, "");
      b.appendChild(j); b.appendChild(r); g.appendChild(b);
    });
  })();
  (function () {
    var kf = document.getElementById("kc-front"), kb = document.getElementById("kc-back"), kd = document.getElementById("kc-dir"), kcur = null;
    if (!kf) return;
    function div(cls, html, ja) { var d = document.createElement("div"); d.className = cls; if (ja) d.setAttribute("lang", "ja"); d.innerHTML = html; return d; }
    function nextKanji() {
      var c = pick(KANJI);
      if (KANJI.length > 1) { var g = 0; while (c === kcur && g++ < 20) c = pick(KANJI); }
      kcur = c; kb.hidden = true; kb.innerHTML = "";
      var mean = eu ? c.eu : c.en;
      if (kd.value === "km") { kf.setAttribute("lang", "ja"); kf.textContent = c.k; }
      else { kf.removeAttribute("lang"); kf.textContent = mean; kb.appendChild(div("fc-jp", c.k, true)); }
      if (kd.value === "km") kb.appendChild(div("fc-m", mean, false));
      kb.appendChild(div("fc-r", "kun: " + c.kun + " \u00b7 on: " + c.on, false));
      if (c.x) kb.appendChild(div("fc-r", R(eu ? c.x.eu : c.x.en), false));
      c.ex.forEach(function (e) { kb.appendChild(div("fc-r", R(e.jp) + " (" + e.rom + ") " + (eu ? e.eu : e.en), false)); });
    }
    document.getElementById("kc-ans").addEventListener("click", function () { kb.hidden = false; });
    document.getElementById("kc-next").addEventListener("click", nextKanji);
    kd.addEventListener("change", nextKanji);
    nextKanji();
  })();

  /* ---------- random sentences ----------
     Fairness: every word, ending, time and companion has a counter, and the next one is always taken
     among the LEAST used ones, so all the words of the page come up about equally and nothing repeats
     until the others have had a turn. The kind of sentence comes from a shuffled bag (WK = how many
     times each kind is in the bag), never the same kind twice in a row.
     Words that have no entry in the lists below still appear: vocabulary rows of food, things and
     clothes are picked up from the table by the "this is …" pattern, and the greetings by "phrase". */
  var used = {};
  function bal(list, ns) {
    var best = [], low = Infinity, ns0 = ""; /* one shared counter per word, whatever the list */
    list.forEach(function (x) {
      var ks = x.ks || [x.k || x.rom], c = 0;
      ks.forEach(function (k) { c += used[ns0 + k] || 0; });
      if (c < low) { low = c; best = [x]; } else if (c === low) { best.push(x); }
    });
    var x = pick(best);
    (x.ks || [x.k || x.rom]).forEach(function (k) { used[ns0 + k] = (used[ns0 + k] || 0) + 1; });
    return x;
  }
  root.jpUsed = used; /* only read by the tests */
  function art(en) { return /^(water|tea|coffee|cocoa|chocolate|pasta|ramen|music|rice|lunch|sweets|fantasy|horror|udon|soba|tempura|miso soup|ice cream|black tea|iced coffee|luggage|matcha|Wi-Fi)$/.test(en) ? en : (/^[aeiou]/.test(en) ? "an " : "a ") + en; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function yn(q, p) { return q && Math.random() < p; }

  /* vocabulary rows of the page (used for the phrases and for words that have no entry yet) */
  var ROWS = [].map.call(document.querySelectorAll("#vocabulary tbody tr[data-cat]"), function (r) {
    var mn = r.querySelector(".mean").textContent.trim();
    return { cat: r.getAttribute("data-cat"), rom: r.querySelector(".rom").textContent.trim(), jp: r.querySelector(".jp").innerHTML, mean: mn,
      label: mn.replace(/\s*\([^)]*\)/g, "").split(/[;,]/)[0].trim() };
  });

  var FREQ = [
    { jp: "{毎日|まいにち}、", rom: "mainichi, ", pre: "", suf: " every day", eu: "egunero" },
    { jp: "{毎朝|まいあさ}、", rom: "maiasa, ", pre: "", suf: " every morning", eu: "goizero" },
    { jp: "{毎晩|まいばん}、", rom: "maiban, ", pre: "", suf: " every night", eu: "gauero" },
    { jp: "{毎週|まいしゅう}、", rom: "maishū, ", pre: "", suf: " every week", eu: "astero" },
    { jp: "{毎週末|まいしゅうまつ}、", rom: "maishūmatsu, ", pre: "", suf: " every weekend", eu: "asteburuero" },
    { jp: "{時々|ときどき}", rom: "tokidoki ", pre: "sometimes ", suf: "", eu: "batzuetan" },
    { jp: "よく", rom: "yoku ", pre: "often ", suf: "", eu: "askotan" },
    { jp: "いつも", rom: "itsumo ", pre: "always ", suf: "", eu: "beti" }
  ];
  FREQ.forEach(function (x) { x.k = x.rom.replace(/[, ]+$/, ""); });
  var DEG = [
    { k: "-a", jp: "", rom: "", en: "", eu: "" }, { k: "-b", jp: "", rom: "", en: "", eu: "" }, { k: "-c", jp: "", rom: "", en: "", eu: "" },
    { k: "totemo", jp: "とても", rom: "totemo ", en: "very ", eu: "oso " },
    { k: "chotto", jp: "ちょっと", rom: "chotto ", en: "a little ", eu: "pixka bat " },
    { k: "sukoshi", jp: "{少|すこ}し", rom: "sukoshi ", en: "a bit ", eu: "apur bat " }
  ];
  var DRINK = [
    { jp: "{水|みず}", rom: "mizu", en: "water", eu: "ura" }, { jp: "お{茶|ちゃ}", rom: "ocha", en: "tea", eu: "tea" },
    { jp: "コーヒー", rom: "kōhī", en: "coffee", eu: "kafea" }, { jp: "ココア", rom: "kokoa", en: "cocoa", eu: "kakaoa" },
    { jp: "{紅茶|こうちゃ}", rom: "kōcha", en: "black tea", eu: "te beltza" }, { jp: "アイスコーヒー", rom: "aisu kōhī", en: "iced coffee", eu: "izotz-kafea" }, { jp: "ビール", rom: "bīru", en: "beer", eu: "garagardoa" },
    { jp: "{抹茶|まっちゃ}", rom: "matcha", en: "matcha", eu: "matcha" }
  ];
  var FOOD = [
    { jp: "ピザ", rom: "piza", en: "pizza", eu: "pizza" }, { jp: "ケーキ", rom: "kēki", en: "cake", eu: "pastela" },
    { jp: "サラダ", rom: "sarada", en: "salad", eu: "entsalada" }, { jp: "{弁当|べんとう}", rom: "bentō", en: "bento", eu: "bentoa" },
    { jp: "サンドイッチ", rom: "sandoicchi", en: "sandwiches", eu: "ogitartekoak", pl: true }, { jp: "{卵|たまご}", rom: "tamago", en: "eggs", eu: "arrautzak", pl: true },
    { jp: "ご{飯|はん}", rom: "gohan", en: "rice", eu: "arroza" }, { jp: "{昼|ひる}ご{飯|はん}", rom: "hirugohan", en: "lunch", eu: "bazkaria" },
    { jp: "パスタ", rom: "pasuta", en: "pasta", eu: "pasta" }, { jp: "ラーメン", rom: "rāmen", en: "ramen", eu: "ramena" },
    { jp: "チョコレート", rom: "chokorēto", en: "chocolate", eu: "txokolatea" }, { jp: "お{菓子|かし}", rom: "okashi", en: "sweets", eu: "gozokiak", pl: true },
    { jp: "うどん", rom: "udon", en: "udon", eu: "udona" }, { jp: "そば", rom: "soba", en: "soba", eu: "soba" }, { jp: "{天|てん}ぷら", rom: "tenpura", en: "tempura", eu: "tenpura" },
    { jp: "おにぎり", rom: "onigiri", en: "onigiri", eu: "onigiria" }, { jp: "{味噌汁|みそしる}", rom: "misoshiru", en: "miso soup", eu: "miso zopa" },
    { jp: "アイスクリーム", rom: "aisukurīmu", en: "ice cream", eu: "izozkia" }, { jp: "{定食|ていしょく}", rom: "teishoku", en: "a set meal", eu: "menu finkoa" },
    { jp: "チーズケーキ", rom: "chīzukēki", en: "cheesecake", eu: "gazta-tarta" }, { jp: "ドーナツ", rom: "dōnatsu", en: "donuts", eu: "donutak", pl: true },
    { jp: "カップケーキ", rom: "kappukēki", en: "cupcakes", eu: "cupcake-ak", pl: true }, { jp: "パイ", rom: "pai", en: "pie", eu: "tarta" },
    { jp: "クッキー", rom: "kukkī", en: "cookies", eu: "galletak", pl: true }, { jp: "いちご", rom: "ichigo", en: "strawberries", eu: "marrubiak", pl: true }
  ];
  var SPORT = [
    { jp: "ヨガ", rom: "yoga", en: "do yoga", eu: "yoga egiten" },
    { jp: "{柔道|じゅうどう}", rom: "jūdō", en: "do judo", eu: "judoa egiten" },
    { jp: "バレーボール", rom: "barēbōru", en: "play volleyball", eu: "boleibolean jolasten" },
    { jp: "バスケットボール", rom: "basukettobōru", en: "play basketball", eu: "saskibaloian jolasten" },
    { jp: "{野球|やきゅう}", rom: "yakyū", en: "play baseball", eu: "beisbolean jolasten" },
    { jp: "サッカー", rom: "sakkā", en: "play soccer", eu: "futbolean jolasten" },
    { jp: "{空手|からて}", rom: "karate", en: "do karate", eu: "karatea egiten" },
    { jp: "スポーツ", rom: "supōtsu", en: "play sports", eu: "kirola egiten" }
  ];
  var WHEN = [
    { jp: "{土曜日|どようび}に", rom: "doyōbi ni", en: "on Saturday", eu: "larunbatean", k: "doyōbi" },
    { jp: "{日曜日|にちようび}に", rom: "nichiyōbi ni", en: "on Sunday", eu: "igandean", k: "nichiyōbi" },
    { jp: "{週末|しゅうまつ}に", rom: "shūmatsu ni", en: "on the weekend", eu: "asteburuan", k: "shūmatsu" },
    { jp: "{今日|きょう}、", rom: "kyō,", en: "today", eu: "gaur", k: "kyō" },
    { jp: "{来週|らいしゅう}、", rom: "raishū,", en: "next week", eu: "datorren astean", k: "raishū" },
    { jp: "もうすぐ、", rom: "mōsugu,", en: "soon", eu: "laster", k: "mōsugu" },
    { jp: "{春|はる}に", rom: "haru ni", en: "in spring", eu: "udaberrian", k: "haru" },
    { jp: "{夏|なつ}に", rom: "natsu ni", en: "in summer", eu: "udan", k: "natsu" },
    { jp: "{秋|あき}に", rom: "aki ni", en: "in autumn", eu: "udazkenean", k: "aki" },
    { jp: "{冬|ふゆ}に", rom: "fuyu ni", en: "in winter", eu: "neguan", k: "fuyu" }
  ];
  var WITH = [
    { k: "-w1", jp: "", rom: "", en: "", eu: "" }, { k: "-w2", jp: "", rom: "", en: "", eu: "" }, { k: "-w3", jp: "", rom: "", en: "", eu: "" },
    { k: "tomodachi", jp: "{友達|ともだち}と", rom: "tomodachi to", en: "with a friend", eu: "lagun batekin" },
    { k: "kazoku", jp: "{家族|かぞく}と", rom: "kazoku to", en: "with family", eu: "familiarekin" },
    { k: "kanojo", jp: "{彼女|かのじょ}と", rom: "kanojo to", en: "with my girlfriend", eu: "neskalagunarekin" },
    { k: "koibito", jp: "{恋人|こいびと}と", rom: "koibito to", en: "with my partner", eu: "bikotearekin" },
    { k: "ane", jp: "{姉|あね}と", rom: "ane to", en: "with my older sister", eu: "arreba nagusiarekin" },
    { k: "ani", jp: "{兄|あに}と", rom: "ani to", en: "with my older brother", eu: "anaia nagusiarekin" },
    { k: "hitori", jp: "{一人|ひとり}で", rom: "hitori de", en: "alone", eu: "bakarrik", alone: true }
  ];
  var HOW = [
    { k: "-h1", jp: "", rom: "", en: "", eu: "" }, { k: "-h2", jp: "", rom: "", en: "", eu: "" },
    { k: "chikatetsu", jp: "{地下鉄|ちかてつ}で", rom: "chikatetsu de", en: "by subway", eu: "metroz" },
    { k: "densha", jp: "{電車|でんしゃ}で", rom: "densha de", en: "by train", eu: "trenez" },
    { k: "kuruma", jp: "{車|くるま}で", rom: "kuruma de", en: "by car", eu: "autoz" },
    { k: "basu", jp: "バスで", rom: "basu de", en: "by bus", eu: "autobusez" },
    { k: "takushī", jp: "タクシーで", rom: "takushī de", en: "by taxi", eu: "taxiz" }
  ];
  var PLACE = [ /* where to: へ行きます / へ来ます */
    { jp: "ホテル", rom: "hoteru", en: "the hotel", eu: "hotelera" }, { jp: "{空港|くうこう}", rom: "kūkō", en: "the airport", eu: "aireportura" },
    { jp: "{店|みせ}", rom: "mise", en: "the shop", eu: "dendara" }, { jp: "コンビニ", rom: "konbini", en: "the convenience store", eu: "konbinira" },
    { jp: "{駅|えき}", rom: "eki", en: "the station", eu: "geltokira" }, { jp: "{大学|だいがく}", rom: "daigaku", en: "the university", eu: "unibertsitatera" },
    { jp: "{公園|こうえん}", rom: "kōen", en: "the park", eu: "parkera" }, { jp: "{海|うみ}", rom: "umi", en: "the sea", eu: "itsasora" },
    { jp: "プール", rom: "pūru", en: "the pool", eu: "igerilekura" }, { jp: "{温泉|おんせん}", rom: "onsen", en: "the hot spring", eu: "bainu termalera" },
    { jp: "{家|いえ}", rom: "ie", en: "home", eu: "etxera", home: true }, { jp: "{部屋|へや}", rom: "heya", en: "the room", eu: "gelara" },
    { jp: "{町|まち}", rom: "machi", en: "the town", eu: "herrira" }, { jp: "デパート", rom: "depāto", en: "the department store", eu: "denda handira" },
    { jp: "{会社|かいしゃ}", rom: "kaisha", en: "the office", eu: "bulegora" },
    { jp: "レストラン", rom: "resutoran", en: "the restaurant", eu: "jatetxera" }, { jp: "ビル", rom: "biru", en: "the building", eu: "eraikinera" },
    { jp: "ケーキ{屋|や}", rom: "kēkiya", en: "the cake shop", eu: "pastel-dendara" }, { jp: "お{手洗|てあら}い", rom: "otearai", en: "the restroom", eu: "komunera" },
    { jp: "ホーム", rom: "hōmu", en: "the platform", eu: "andenera" }, { jp: "{改札|かいさつ}", rom: "kaisatsu", en: "the ticket gate", eu: "sarrera-atera" },
    { jp: "ATM", rom: "ētīemu", en: "the ATM", eu: "kutxazainera" }, { jp: "{一階|いっかい}", rom: "ikkai", en: "the first floor", eu: "beheko solairura" },
    { jp: "{地下|ちか}", rom: "chika", en: "the basement", eu: "sotora" },
    { jp: "カフェ", rom: "kafe", en: "the café", eu: "kafetegira" }, { jp: "{出口|でぐち}", rom: "deguchi", en: "the exit", eu: "irteerara" }
  ];
  var LOCN = [ /* where is …? */
    { jp: "ホテル", rom: "hoteru", en: "the hotel", eu: "hotela" }, { jp: "{空港|くうこう}", rom: "kūkō", en: "the airport", eu: "aireportua" },
    { jp: "{地下鉄|ちかてつ}", rom: "chikatetsu", en: "the subway", eu: "metroa" }, { jp: "{車|くるま}", rom: "kuruma", en: "the car", eu: "autoa" },
    { jp: "{店|みせ}", rom: "mise", en: "the shop", eu: "denda" }, { jp: "コンビニ", rom: "konbini", en: "the convenience store", eu: "konbinia" },
    { jp: "{駅|えき}", rom: "eki", en: "the station", eu: "geltokia" }, { jp: "{大学|だいがく}", rom: "daigaku", en: "the university", eu: "unibertsitatea" },
    { jp: "{公園|こうえん}", rom: "kōen", en: "the park", eu: "parkea" }, { jp: "プール", rom: "pūru", en: "the pool", eu: "igerilekua" },
    { jp: "{温泉|おんせん}", rom: "onsen", en: "the hot spring", eu: "bainu termala" }, { jp: "デパート", rom: "depāto", en: "the department store", eu: "denda handia" },
    { jp: "{会社|かいしゃ}", rom: "kaisha", en: "the office", eu: "bulegoa" }, { jp: "バス", rom: "basu", en: "the bus", eu: "autobusa" },
    { jp: "{部屋|へや}", rom: "heya", en: "the room", eu: "gela" },
    { jp: "レストラン", rom: "resutoran", en: "the restaurant", eu: "jatetxea" }, { jp: "ビル", rom: "biru", en: "the building", eu: "eraikina" },
    { jp: "ケーキ{屋|や}", rom: "kēkiya", en: "the cake shop", eu: "pastel-denda" }, { jp: "お{手洗|てあら}い", rom: "otearai", en: "the restroom", eu: "komuna" },
    { jp: "ホーム", rom: "hōmu", en: "the platform", eu: "andena" }, { jp: "{改札|かいさつ}", rom: "kaisatsu", en: "the ticket gate", eu: "sarrera-atea" },
    { jp: "ATM", rom: "ētīemu", en: "the ATM", eu: "kutxazaina" }, { jp: "{一階|いっかい}", rom: "ikkai", en: "the first floor", eu: "beheko solairua" },
    { jp: "タクシー", rom: "takushī", en: "the taxi", eu: "taxia" }, { jp: "エレベーター", rom: "erebētā", en: "the elevator", eu: "igogailua" },
    { jp: "ごみ{箱|ばこ}", rom: "gomibako", en: "the trash can", eu: "zakarrontzia" },
    { jp: "{乗|の}り{換|か}え", rom: "norikae", en: "the transfer", eu: "transferentzia" },
    { jp: "カフェ", rom: "kafe", en: "the café", eu: "kafetegia" }, { jp: "{出口|でぐち}", rom: "deguchi", en: "the exit", eu: "irteera" },
    { jp: "{自販機|じはんき}", rom: "jihanki", en: "the vending machine", eu: "makina saltzailea" }, { jp: "コインロッカー", rom: "koin rokkā", en: "the coin locker", eu: "txanpon-armairua" },
    { jp: "{電話|でんわ}", rom: "denwa", en: "the phone", eu: "telefonoa" }, { jp: "コンセント", rom: "konsento", en: "the outlet", eu: "entxufea" },
    { jp: "{次|つぎ}の{駅|えき}", rom: "tsugi no eki", en: "the next station", eu: "hurrengo geltokia", ks: ["tsugi"] },
    { jp: "{次|つぎ}の{電車|でんしゃ}", rom: "tsugi no densha", en: "the next train", eu: "hurrengo trena", ks: ["tsugi"] },
    { jp: "{次|つぎ}のバス", rom: "tsugi no basu", en: "the next bus", eu: "hurrengo autobusa", ks: ["tsugi"] }
  ];
  var LOCW = [{ jp: "ここ", rom: "koko", en: "here", eu: "hemen" }, { jp: "そこ", rom: "soko", en: "there", eu: "hor" }, { jp: "あそこ", rom: "asoko", en: "over there", eu: "han" }];
  var READ = [
    { jp: "{本|ほん}", rom: "hon", en: "books", eu: "liburuak", pl: true }, { jp: "マンガ", rom: "manga", en: "manga", eu: "manga" },
    { jp: "{地図|ちず}", rom: "chizu", en: "maps", eu: "mapak", pl: true }, { jp: "メール", rom: "mēru", en: "emails", eu: "mezu elektronikoak", pl: true },
    { jp: "{辞書|じしょ}", rom: "jisho", en: "the dictionary", eu: "hiztegia" }
  ];
  var JOBS = [{ jp: "{医者|いしゃ}", rom: "isha", en: "doctor", eu: "medikua" }, { jp: "{弁護士|べんごし}", rom: "bengoshi", en: "lawyer", eu: "abokatua" }, { jp: "{先生|せんせい}", rom: "sensei", en: "teacher", eu: "irakaslea" }, { jp: "{学生|がくせい}", rom: "gakusei", en: "student", eu: "ikaslea" }, { jp: "{店員|てんいん}", rom: "ten’in", en: "shop assistant", eu: "dendaria" }];
  var DEM = [
    { jp: "これ", rom: "kore", en: "this", eu: "hau" },
    { jp: "それ", rom: "sore", en: "that", eu: "hori" },
    { jp: "あれ", rom: "are", en: "that one over there", eu: "hura" }
  ];
  var DEMN = [
    { jp: "この", rom: "kono", en: "this", enx: "", eu: "hau" },
    { jp: "その", rom: "sono", en: "that", enx: "", eu: "hori" },
    { jp: "あの", rom: "ano", en: "that", enx: " over there", eu: "hura" }
  ];
  var ADJ = {
    "new": { jp: "{新|あたら}しい", rom: "atarashii", en: "new", eu: "berria" },
    old: { jp: "{古|ふる}い", rom: "furui", en: "old", eu: "zaharra" },
    exp: { jp: "{高|たか}い", rom: "takai", en: "expensive", eu: "garestia" },
    cheap: { jp: "{安|やす}い", rom: "yasui", en: "cheap", eu: "merkea" },
    fun: { jp: "おもしろい", rom: "omoshiroi", en: "interesting", eu: "interesgarria" },
    cool: { jp: "かっこいい", rom: "kakkoii", en: "cool", eu: "dotorea" },
    pretty: { jp: "きれい", rom: "kirei", en: "pretty", eu: "ederra" },
    cute: { jp: "かわいい", rom: "kawaii", en: "cute", eu: "polita" },
    big: { jp: "{大|おお}きい", rom: "ōkii", en: "big", eu: "handia" },
    small: { jp: "{小|ちい}さい", rom: "chiisai", en: "small", eu: "txikia" },
    white: { jp: "{白|しろ}い", rom: "shiroi", en: "white", eu: "zuria" },
    black: { jp: "{黒|くろ}い", rom: "kuroi", en: "black", eu: "beltza" },
    blue: { jp: "{青|あお}い", rom: "aoi", en: "blue", eu: "urdina" },
    tasty: { jp: "おいしい", rom: "oishii", en: "delicious", eu: "goxoa" },
    wow: { jp: "すごい", rom: "sugoi", en: "amazing", eu: "harrigarria" },
    quiet: { jp: "{静|しず}か", rom: "shizuka", en: "quiet", eu: "lasaia" },
    lively: { jp: "にぎやか", rom: "nigiyaka", en: "lively", eu: "bizia" },
    famous: { jp: "{有名|ゆうめい}", rom: "yūmei", en: "famous", eu: "ospetsua" },
    hard: { jp: "{難|むずか}しい", rom: "muzukashii", en: "difficult", eu: "zaila" },
    wide: { jp: "{広|ひろ}い", rom: "hiroi", en: "spacious", eu: "zabala" },
    kind: { jp: "やさしい", rom: "yasashii", en: "kind", eu: "jatorra" },
    kind2: { jp: "{親切|しんせつ}", rom: "shinsetsu", en: "kind", eu: "adeitsua" },
    fast: { jp: "{速|はや}い", rom: "hayai", en: "fast", eu: "azkarra" },
    light: { jp: "{軽|かる}い", rom: "karui", en: "light", eu: "arina" },
    good: { jp: "いい", rom: "ii", en: "good", eu: "ona" },
    sweet: { jp: "{甘|あま}い", rom: "amai", en: "sweet", eu: "gozoa" },
    green: { jp: "{緑|みどり}", rom: "midori", en: "green", eu: "berdea" },
    far: { jp: "{遠|とお}い", rom: "tōi", en: "far", eu: "urruna" },
    near: { jp: "{近|ちか}い", rom: "chikai", en: "near", eu: "hurbila" },
    serious: { jp: "{真面目|まじめ}", rom: "majime", en: "serious", eu: "serioa" },
    important: { jp: "{大切|たいせつ}", rom: "taisetsu", en: "important", eu: "garrantzitsua" },
    easy: { jp: "{簡単|かんたん}", rom: "kantan", en: "easy", eu: "erraza" },
    safe: { jp: "{安全|あんぜん}", rom: "anzen", en: "safe", eu: "segurua" }
  };
  /* nouns for "this X is …" and "this is X": adj = adjectives that make sense for it; mass = no "a" in English */
  var NOUN = [
    { jp: "{店|みせ}", rom: "mise", en: "shop", eu: "denda", adj: ["new", "old", "big", "small", "cheap", "exp", "quiet", "lively", "pretty"] },
    { jp: "コンビニ", rom: "konbini", en: "convenience store", eu: "konbini", adj: ["new", "old", "big", "small", "cheap", "lively"] },
    { jp: "デパート", rom: "depāto", en: "department store", eu: "denda handi", adj: ["new", "old", "big", "small", "famous", "lively"] },
    { jp: "{辞書|じしょ}", rom: "jisho", en: "dictionary", eu: "hiztegi", adj: ["new", "old", "exp", "cheap", "big", "small"] },
    { jp: "サンドイッチ", rom: "sandoicchi", en: "sandwich", eu: "ogitarteko", adj: ["tasty", "cheap", "exp", "big", "small"] },
    { jp: "ホテル", rom: "hoteru", en: "hotel", eu: "hotel", adj: ["new", "old", "exp", "cheap", "pretty", "quiet", "lively"] },
    { jp: "{空港|くうこう}", rom: "kūkō", en: "airport", eu: "aireportu", adj: ["new", "old", "pretty", "big"] },
    { jp: "{地下鉄|ちかてつ}", rom: "chikatetsu", en: "subway", eu: "metro", adj: ["new", "old", "cheap", "pretty", "fast"] },
    { jp: "{電車|でんしゃ}", rom: "densha", en: "train", eu: "tren", adj: ["new", "old", "cheap", "big", "fast", "white", "blue"] },
    { jp: "バス", rom: "basu", en: "bus", eu: "autobus", adj: ["new", "old", "cheap", "big", "small", "white", "blue"] },
    { jp: "{映画|えいが}", rom: "eiga", en: "movie", eu: "film", adj: ["new", "old", "fun", "cool"] },
    { jp: "{音楽|おんがく}", rom: "ongaku", en: "music", eu: "musika", adj: ["new", "old", "fun", "cool"], mass: true },
    { jp: "{動画|どうが}", rom: "dōga", en: "video", eu: "bideo", adj: ["new", "old", "fun", "cool"] },
    { jp: "ビデオ", rom: "bideo", en: "video", eu: "bideo", adj: ["new", "old", "fun", "cool", "cheap"] },
    { jp: "Tシャツ", rom: "tīshatsu", en: "T-shirt", eu: "kamiseta", adj: ["new", "old", "exp", "cheap", "cute", "cool"] },
    { jp: "ジャケット", rom: "jaketto", en: "jacket", eu: "jaka", adj: ["new", "old", "exp", "cheap", "cute", "cool"] },
    { jp: "スカート", rom: "sukāto", en: "skirt", eu: "gona", adj: ["new", "old", "exp", "cheap", "cute", "pretty"] },
    { jp: "ネクタイ", rom: "nekutai", en: "tie", eu: "gorbata", adj: ["new", "old", "exp", "cheap", "cute", "cool", "blue", "white", "black"] },
    { jp: "{車|くるま}", rom: "kuruma", en: "car", eu: "auto", adj: ["new", "old", "exp", "cheap", "cool", "big", "small", "white", "black", "blue", "fast"] },
    { jp: "ピアノ", rom: "piano", en: "piano", eu: "piano", adj: ["new", "old", "exp", "cheap", "big", "white", "black"] },
    { jp: "かばん", rom: "kaban", en: "bag", eu: "poltsa", adj: ["new", "old", "exp", "cheap", "cute", "cool", "big", "small", "white", "black", "blue"] },
    { jp: "{財布|さいふ}", rom: "saifu", en: "wallet", eu: "diru-zorro", adj: ["new", "old", "exp", "cheap", "cute", "small", "white", "black", "blue"] },
    { jp: "{帽子|ぼうし}", rom: "bōshi", en: "hat", eu: "kapela", adj: ["new", "old", "exp", "cheap", "cute", "cool", "big", "small", "white", "black", "blue"] },
    { jp: "{傘|かさ}", rom: "kasa", en: "umbrella", eu: "aterki", adj: ["new", "old", "exp", "cheap", "cute", "big", "small", "white", "black", "blue"] },
    { jp: "{駅|えき}", rom: "eki", en: "station", eu: "geltoki", adj: ["new", "old", "big", "small", "pretty", "quiet", "lively"] },
    { jp: "ケーキ", rom: "kēki", en: "cake", eu: "pastel", adj: ["tasty", "cheap", "exp", "big", "small", "cute"] },
    { jp: "ピザ", rom: "piza", en: "pizza", eu: "pizza", adj: ["tasty", "cheap", "exp", "big", "small"] },
    { jp: "サラダ", rom: "sarada", en: "salad", eu: "entsalada", adj: ["tasty", "cheap", "exp", "big", "small"] },
    { jp: "{弁当|べんとう}", rom: "bentō", en: "bento", eu: "bento", adj: ["tasty", "cheap", "exp", "big", "small"] },
    { jp: "パスタ", rom: "pasuta", en: "pasta", eu: "pasta", adj: ["tasty", "cheap", "exp", "big", "small"], mass: true },
    { jp: "チョコレート", rom: "chokorēto", en: "chocolate", eu: "txokolate", adj: ["tasty", "cheap", "exp"], mass: true },
    { jp: "ココア", rom: "kokoa", en: "cocoa", eu: "kakao", adj: ["tasty", "cheap", "exp"], mass: true },
    { jp: "{昼|ひる}ご{飯|はん}", rom: "hirugohan", en: "lunch", eu: "bazkari", adj: ["tasty", "cheap", "exp", "big", "small"], mass: true },
    { jp: "コーヒー", rom: "kōhī", en: "coffee", eu: "kafe", adj: ["tasty", "cheap", "exp"], mass: true },
    { jp: "ラーメン", rom: "rāmen", en: "ramen", eu: "ramen", adj: ["tasty", "cheap", "exp", "big", "small", "famous"], mass: true },
    { jp: "ゲーム", rom: "gēmu", en: "game", eu: "joko", adj: ["new", "old", "fun", "cool", "exp", "cheap", "wow"] },
    { jp: "ドラマ", rom: "dorama", en: "drama", eu: "drama", adj: ["new", "old", "fun", "wow"] },
    { jp: "テレビ", rom: "terebi", en: "television", eu: "telebista", adj: ["new", "old", "exp", "cheap", "big", "small"] },
    { jp: "ラジオ", rom: "rajio", en: "radio", eu: "irrati", adj: ["new", "old", "cheap", "small", "cool"] },
    { jp: "{本|ほん}", rom: "hon", en: "book", eu: "liburu", adj: ["new", "old", "exp", "cheap", "fun", "hard", "famous"] },
    { jp: "マンガ", rom: "manga", en: "manga", eu: "manga", adj: ["new", "old", "exp", "cheap", "fun", "famous"] },
    { jp: "{地図|ちず}", rom: "chizu", en: "map", eu: "mapa", adj: ["new", "old", "big", "small", "cheap"] },
    { jp: "チケット", rom: "chiketto", en: "ticket", eu: "txartel", adj: ["exp", "cheap"] },
    { jp: "ペン", rom: "pen", en: "pen", eu: "boligrafo", adj: ["new", "old", "exp", "cheap", "cute", "cool", "small"] },
    { jp: "{鉛筆|えんぴつ}", rom: "enpitsu", en: "pencil", eu: "arkatz", adj: ["new", "old", "cheap", "small", "cute"] },
    { jp: "カメラ", rom: "kamera", en: "camera", eu: "kamera", adj: ["new", "old", "exp", "cheap", "small", "big", "cool", "black", "white"] },
    { jp: "{試験|しけん}", rom: "shiken", en: "exam", eu: "azterketa", adj: ["hard", "famous", "big"] },
    { jp: "コンサート", rom: "konsāto", en: "concert", eu: "kontzertu", adj: ["new", "fun", "wow", "cool", "famous", "exp", "cheap"] },
    { jp: "{猫|ねこ}", rom: "neko", en: "cat", eu: "katu", adj: ["cute", "big", "small", "white", "black", "famous"] },
    { jp: "{犬|いぬ}", rom: "inu", en: "dog", eu: "txakur", adj: ["cute", "big", "small", "white", "black", "famous"] },
    { jp: "{風船|ふうせん}", rom: "fūsen", en: "balloon", eu: "puxika", adj: ["cute", "big", "small", "white", "black", "blue"] },
    { jp: "{世界|せかい}", rom: "sekai", en: "world", eu: "mundu", adj: ["big", "wide", "pretty", "fun"] },
    { jp: "{部屋|へや}", rom: "heya", en: "room", eu: "gela", adj: ["new", "old", "big", "small", "pretty", "quiet", "wide"] },
    { jp: "{家|いえ}", rom: "ie", en: "house", eu: "etxe", adj: ["new", "old", "exp", "cheap", "big", "small", "pretty", "quiet", "wide"] },
    { jp: "{町|まち}", rom: "machi", en: "town", eu: "herri", adj: ["new", "old", "big", "small", "pretty", "quiet", "lively", "famous"] },
    { jp: "{公園|こうえん}", rom: "kōen", en: "park", eu: "parke", adj: ["new", "old", "big", "small", "pretty", "quiet", "lively", "wide"] },
    { jp: "{海|うみ}", rom: "umi", en: "sea", eu: "itsaso", adj: ["big", "blue", "pretty", "wide"] },
    { jp: "プール", rom: "pūru", en: "pool", eu: "igerileku", adj: ["new", "old", "big", "small", "pretty", "quiet", "lively"] },
    { jp: "{温泉|おんせん}", rom: "onsen", en: "hot spring", eu: "bainu termal", adj: ["pretty", "famous", "quiet", "lively", "exp", "cheap"] },
    { jp: "{会社|かいしゃ}", rom: "kaisha", en: "company", eu: "enpresa", adj: ["new", "old", "big", "small", "famous"] },
    { jp: "{大学|だいがく}", rom: "daigaku", en: "university", eu: "unibertsitate", adj: ["new", "old", "big", "pretty", "famous", "wide"] },
    { jp: "レストラン", rom: "resutoran", en: "restaurant", eu: "jatetxe", adj: ["new", "old", "big", "small", "cheap", "exp", "quiet", "lively", "famous", "pretty"] },
    { jp: "ビル", rom: "biru", en: "building", eu: "eraikin", adj: ["new", "old", "big", "small", "famous", "white", "black"] },
    { jp: "うどん", rom: "udon", en: "udon", eu: "udon", adj: ["tasty", "cheap", "exp", "big", "small"], mass: true },
    { jp: "そば", rom: "soba", en: "soba", eu: "soba", adj: ["tasty", "cheap", "exp", "big", "small"], mass: true },
    { jp: "{天|てん}ぷら", rom: "tenpura", en: "tempura", eu: "tenpura", adj: ["tasty", "cheap", "exp", "big", "small"], mass: true },
    { jp: "おにぎり", rom: "onigiri", en: "onigiri", eu: "onigiri", adj: ["tasty", "cheap", "exp", "big", "small"] },
    { jp: "{味噌汁|みそしる}", rom: "misoshiru", en: "miso soup", eu: "miso zopa", adj: ["tasty", "cheap", "exp"], mass: true },
    { jp: "アイスクリーム", rom: "aisukurīmu", en: "ice cream", eu: "izozki", adj: ["tasty", "cheap", "exp", "big", "small"], mass: true },
    { jp: "{定食|ていしょく}", rom: "teishoku", en: "set meal", eu: "menu finko", adj: ["tasty", "cheap", "exp", "big", "small"] },
    { jp: "{紅茶|こうちゃ}", rom: "kōcha", en: "black tea", eu: "te beltz", adj: ["tasty", "cheap", "exp"], mass: true },
    { jp: "アイスコーヒー", rom: "aisu kōhī", en: "iced coffee", eu: "izotz-kafe", adj: ["tasty", "cheap", "exp"], mass: true },
    { jp: "ビール", rom: "bīru", en: "beer", eu: "garagardo", adj: ["tasty", "cheap", "exp"], mass: true },
    { jp: "{荷物|にもつ}", rom: "nimotsu", en: "luggage", eu: "ekipaje", adj: ["light", "big", "small", "new", "old", "white", "black", "blue"], mass: true },
    { jp: "{先生|せんせい}", rom: "sensei", en: "teacher", eu: "irakasle", adj: ["kind", "kind2", "famous", "cool"], person: true },
    { jp: "{学生|がくせい}", rom: "gakusei", en: "student", eu: "ikasle", adj: ["kind", "kind2", "famous", "cool", "cute"], person: true },
    { jp: "{店員|てんいん}", rom: "ten’in", en: "shop assistant", eu: "dendari", adj: ["kind", "kind2", "cool"], person: true }
  ];
  NOUN.push(
    { jp: "チーズケーキ", rom: "chīzukēki", en: "cheesecake", eu: "gazta-tarta", adj: ["tasty", "sweet", "cheap", "exp", "big", "small"] },
    { jp: "ドーナツ", rom: "dōnatsu", en: "donut", eu: "donut", adj: ["tasty", "sweet", "cheap", "small", "big"] },
    { jp: "カップケーキ", rom: "kappukēki", en: "cupcake", eu: "cupcake", adj: ["tasty", "sweet", "cheap", "small", "cute"] },
    { jp: "パイ", rom: "pai", en: "pie", eu: "tarta", adj: ["tasty", "sweet", "cheap", "exp", "big", "small"] },
    { jp: "クッキー", rom: "kukkī", en: "cookie", eu: "galleta", adj: ["tasty", "sweet", "cheap", "small", "cute"] },
    { jp: "いちご", rom: "ichigo", en: "strawberry", eu: "marrubi", adj: ["tasty", "sweet", "cheap", "exp", "big", "small", "cute"] },
    { jp: "{抹茶|まっちゃ}", rom: "matcha", en: "matcha", eu: "matcha", adj: ["tasty", "sweet", "cheap", "exp", "green"], mass: true },
    { jp: "ケーキ{屋|や}", rom: "kēkiya", en: "cake shop", eu: "pastel-denda", adj: ["new", "old", "big", "small", "cheap", "exp", "famous", "lively", "pretty", "cute"] },
    { jp: "タクシー", rom: "takushī", en: "taxi", eu: "taxi", adj: ["new", "old", "cheap", "exp", "big", "small", "white", "black", "fast"] },
    { jp: "エレベーター", rom: "erebētā", en: "elevator", eu: "igogailu", adj: ["new", "old", "big", "small", "fast"] },
    { jp: "ごみ{箱|ばこ}", rom: "gomibako", en: "trash can", eu: "zakarrontzi", adj: ["new", "old", "big", "small", "white", "black", "green", "blue"] }
  );
  NOUN.push(
    { jp: "{電話|でんわ}", rom: "denwa", en: "phone", eu: "telefono", adj: ["new", "old", "cheap", "exp", "big", "small", "white", "black", "important"] },
    { jp: "{問題|もんだい}", rom: "mondai", en: "problem", eu: "arazo", adj: ["easy", "hard", "important", "big", "small", "new", "old"] },
    { jp: "{国|くに}", rom: "kuni", en: "country", eu: "herrialde", adj: ["big", "small", "new", "old", "famous", "pretty", "safe", "far"] },
    { jp: "カフェ", rom: "kafe", en: "café", eu: "kafetegi", adj: ["new", "old", "big", "small", "cheap", "exp", "famous", "lively", "pretty", "cute", "quiet", "near", "far"] },
    { jp: "{自販機|じはんき}", rom: "jihanki", en: "vending machine", eu: "makina saltzaile", adj: ["new", "old", "big", "small", "near", "far"] }
  );
  function addAdj(roms, a) { roms.forEach(function (r) { var n = find(NOUN, r); if (n && n.adj.indexOf(a) < 0) n.adj.push(a); }); }
  addAdj(["hoteru", "eki", "kōen", "mise", "konbini", "depāto", "daigaku", "kaisha", "resutoran", "kēkiya", "umi", "pūru"], "far");
  addAdj(["hoteru", "eki", "kōen", "mise", "konbini", "depāto", "daigaku", "kaisha", "resutoran", "kēkiya", "umi", "pūru"], "near");
  addAdj(["kōen", "eki", "machi", "basu", "densha", "kuruma", "hoteru"], "safe");
  addAdj(["sensei", "gakusei", "ten’in"], "serious");
  addAdj(["sensei", "hon", "kuruma", "denwa"], "important");
  addAdj(["shiken", "hon", "ryōri"], "easy");
  ["kēki", "chokorēto", "kokoa", "aisukurīmu"].forEach(function (r) { var n = find(NOUN, r); if (n && n.adj.indexOf("sweet") < 0) n.adj.push("sweet"); });
  ["kaban", "saifu", "bōshi", "kasa", "nekutai", "jaketto", "sukāto", "tīshatsu", "kuruma", "densha", "basu"].forEach(function (r) { var n = find(NOUN, r); if (n && n.adj.indexOf("green") < 0) n.adj.push("green"); });
  ["mise", "hoteru", "resutoran", "heya", "kōen", "pūru", "onsen", "machi", "eiga", "ongaku", "gēmu", "dorama", "hon"].forEach(function (r) { var n = find(NOUN, r); if (n && n.adj.indexOf("good") < 0) n.adj.push("good"); });
  var THING_ADJ = ["light", "good", "new", "old", "exp", "cheap", "fun", "cool", "pretty", "cute", "big", "small", "white", "black", "blue", "tasty", "wow", "famous", "hard", "fast", "sweet", "green", "easy", "important", "safe"];
  /* things you can like: pl = plural in English and Basque */
  var LIKE = [
    { jp: "{水|みず}", rom: "mizu", en: "water", eu: "ura" }, { jp: "お{茶|ちゃ}", rom: "ocha", en: "tea", eu: "tea" },
    { jp: "{音楽|おんがく}", rom: "ongaku", en: "music", eu: "musika" }, { jp: "{映画|えいが}", rom: "eiga", en: "movies", eu: "filmak", pl: true },
    { jp: "ヨガ", rom: "yoga", en: "yoga", eu: "yoga" }, { jp: "{柔道|じゅうどう}", rom: "jūdō", en: "judo", eu: "judoa" },
    { jp: "バレーボール", rom: "barēbōru", en: "volleyball", eu: "boleibola" }, { jp: "バスケットボール", rom: "basukettobōru", en: "basketball", eu: "saskibaloia" },
    { jp: "{野球|やきゅう}", rom: "yakyū", en: "baseball", eu: "beisbola" }, { jp: "サッカー", rom: "sakkā", en: "soccer", eu: "futbola" },
    { jp: "{空手|からて}", rom: "karate", en: "karate", eu: "karatea" }, { jp: "スポーツ", rom: "supōtsu", en: "sports", eu: "kirola" },
    { jp: "ピザ", rom: "piza", en: "pizza", eu: "pizza" }, { jp: "サンドイッチ", rom: "sandoicchi", en: "sandwiches", eu: "ogitartekoak", pl: true },
    { jp: "ケーキ", rom: "kēki", en: "cake", eu: "pastela" }, { jp: "{抹茶|まっちゃ}", rom: "matcha", en: "matcha", eu: "matcha" },
    { jp: "チーズケーキ", rom: "chīzukēki", en: "cheesecake", eu: "gazta-tarta" }, { jp: "いちご", rom: "ichigo", en: "strawberries", eu: "marrubiak", pl: true },
    { jp: "ドーナツ", rom: "dōnatsu", en: "donuts", eu: "donutak", pl: true }, { jp: "クッキー", rom: "kukkī", en: "cookies", eu: "galletak", pl: true }, { jp: "サラダ", rom: "sarada", en: "salad", eu: "entsalada" },
    { jp: "コーヒー", rom: "kōhī", en: "coffee", eu: "kafea" }, { jp: "ココア", rom: "kokoa", en: "cocoa", eu: "kakaoa" },
    { jp: "チョコレート", rom: "chokorēto", en: "chocolate", eu: "txokolatea" }, { jp: "パスタ", rom: "pasuta", en: "pasta", eu: "pasta" },
    { jp: "ご{飯|はん}", rom: "gohan", en: "rice", eu: "arroza" }, { jp: "お{菓子|かし}", rom: "okashi", en: "sweets", eu: "gozokiak", pl: true },
    { jp: "{弁当|べんとう}", rom: "bentō", en: "bento", eu: "bentoa" }, { jp: "ラーメン", rom: "rāmen", en: "ramen", eu: "ramena" },
    { jp: "{料理|りょうり}", rom: "ryōri", en: "cooking", eu: "sukaldaritza" },
    { jp: "ゲーム", rom: "gēmu", en: "games", eu: "jokoak", pl: true }, { jp: "ドラマ", rom: "dorama", en: "dramas", eu: "dramak", pl: true },
    { jp: "ファンタジー", rom: "fantajī", en: "fantasy", eu: "fantasia" }, { jp: "ホラー", rom: "horā", en: "horror", eu: "beldurrezkoa" },
    { jp: "マンガ", rom: "manga", en: "manga", eu: "manga" }, { jp: "{本|ほん}", rom: "hon", en: "books", eu: "liburuak", pl: true },
    { jp: "ピアノ", rom: "piano", en: "the piano", eu: "pianoa" }, { jp: "テレビ", rom: "terebi", en: "TV", eu: "telebista" },
    { jp: "ラジオ", rom: "rajio", en: "the radio", eu: "irratia" }, { jp: "{猫|ねこ}", rom: "neko", en: "cats", eu: "katuak", pl: true },
    { jp: "{犬|いぬ}", rom: "inu", en: "dogs", eu: "txakurrak", pl: true }, { jp: "{花火|はなび}", rom: "hanabi", en: "fireworks", eu: "suzko artifizialak", pl: true },
    { jp: "コンサート", rom: "konsāto", en: "concerts", eu: "kontzertuak", pl: true }, { jp: "カメラ", rom: "kamera", en: "cameras", eu: "kamerak", pl: true },
    { jp: "シャワー", rom: "shawā", en: "showers", eu: "dutxak", pl: true }, { jp: "{動画|どうが}", rom: "dōga", en: "videos", eu: "bideoak", pl: true },
    { jp: "{春|はる}", rom: "haru", en: "spring", eu: "udaberria" }, { jp: "{夏|なつ}", rom: "natsu", en: "summer", eu: "uda" },
    { jp: "{秋|あき}", rom: "aki", en: "autumn", eu: "udazkena" }, { jp: "{冬|ふゆ}", rom: "fuyu", en: "winter", eu: "negua" },
    { jp: "{雪|ゆき}", rom: "yuki", en: "snow", eu: "elurra" }, { jp: "{雨|あめ}", rom: "ame", en: "rain", eu: "euria" },
    { jp: "{晴|は}れ", rom: "hare", en: "sunny weather", eu: "eguraldi eguzkitsua" }, { jp: "{休|やす}み", rom: "yasumi", en: "holidays", eu: "oporrak", pl: true },
    { jp: "{海|うみ}", rom: "umi", en: "the sea", eu: "itsasoa" }, { jp: "{公園|こうえん}", rom: "kōen", en: "parks", eu: "parkeak", pl: true },
    { jp: "プール", rom: "pūru", en: "pools", eu: "igerilekuak", pl: true }, { jp: "{温泉|おんせん}", rom: "onsen", en: "hot springs", eu: "bainu termalak", pl: true },
    { jp: "{町|まち}", rom: "machi", en: "towns", eu: "herriak", pl: true }, { jp: "{世界|せかい}", rom: "sekai", en: "the world", eu: "mundua" },
    { jp: "{風船|ふうせん}", rom: "fūsen", en: "balloons", eu: "puxikak", pl: true }, { jp: "{傘|かさ}", rom: "kasa", en: "umbrellas", eu: "aterkiak", pl: true },
    { jp: "{電車|でんしゃ}", rom: "densha", en: "trains", eu: "trenak", pl: true }, { jp: "{地下鉄|ちかてつ}", rom: "chikatetsu", en: "the subway", eu: "metroa" },
    { jp: "メール", rom: "mēru", en: "emails", eu: "mezu elektronikoak", pl: true }, { jp: "{地図|ちず}", rom: "chizu", en: "maps", eu: "mapak", pl: true },
    { jp: "うどん", rom: "udon", en: "udon", eu: "udona" }, { jp: "そば", rom: "soba", en: "soba", eu: "soba" }, { jp: "{天|てん}ぷら", rom: "tenpura", en: "tempura", eu: "tenpura" },
    { jp: "おにぎり", rom: "onigiri", en: "onigiri", eu: "onigiria" }, { jp: "{味噌汁|みそしる}", rom: "misoshiru", en: "miso soup", eu: "miso zopa" },
    { jp: "アイスクリーム", rom: "aisukurīmu", en: "ice cream", eu: "izozkia" }, { jp: "{紅茶|こうちゃ}", rom: "kōcha", en: "black tea", eu: "te beltza" },
    { jp: "アイスコーヒー", rom: "aisu kōhī", en: "iced coffee", eu: "izotz-kafea" }, { jp: "{定食|ていしょく}", rom: "teishoku", en: "set meals", eu: "menu finkoak", pl: true },
    { jp: "レストラン", rom: "resutoran", en: "restaurants", eu: "jatetxeak", pl: true }, { jp: "{天|てん}{気|き}", rom: "tenki", en: "the weather", eu: "eguraldia" }, { jp: "ビール", rom: "bīru", en: "beer", eu: "garagardoa" }
  ];
  /* things you can want / buy: indefinite forms */
  var WANT = [
    { jp: "{水|みず}", rom: "mizu", en: "water", eu: "ura" }, { jp: "お{茶|ちゃ}", rom: "ocha", en: "tea", eu: "tea" },
    { jp: "ココア", rom: "kokoa", en: "cocoa", eu: "kakaoa" }, { jp: "コーヒー", rom: "kōhī", en: "coffee", eu: "kafea" },
    { jp: "Tシャツ", rom: "tīshatsu", en: "a T-shirt", eu: "kamiseta bat" }, { jp: "ジャケット", rom: "jaketto", en: "a jacket", eu: "jaka bat" },
    { jp: "スカート", rom: "sukāto", en: "a skirt", eu: "gona bat" }, { jp: "ネクタイ", rom: "nekutai", en: "a tie", eu: "gorbata bat" },
    { jp: "{風船|ふうせん}", rom: "fūsen", en: "a balloon", eu: "puxika bat" }, { jp: "{車|くるま}", rom: "kuruma", en: "a car", eu: "auto bat" },
    { jp: "ピアノ", rom: "piano", en: "a piano", eu: "piano bat" }, { jp: "かばん", rom: "kaban", en: "a bag", eu: "poltsa bat" },
    { jp: "{財布|さいふ}", rom: "saifu", en: "a wallet", eu: "diru-zorro bat" }, { jp: "{帽子|ぼうし}", rom: "bōshi", en: "a hat", eu: "kapela bat" },
    { jp: "{傘|かさ}", rom: "kasa", en: "an umbrella", eu: "aterki bat" }, { jp: "{服|ふく}", rom: "fuku", en: "clothes", eu: "arropa" },
    { jp: "{靴|くつ}", rom: "kutsu", en: "shoes", eu: "zapatak", pl: true }, { jp: "ピザ", rom: "piza", en: "a pizza", eu: "pizza bat" },
    { jp: "ケーキ", rom: "kēki", en: "a cake", eu: "pastel bat" }, { jp: "チーズケーキ", rom: "chīzukēki", en: "a cheesecake", eu: "gazta-tarta bat" },
    { jp: "カップケーキ", rom: "kappukēki", en: "a cupcake", eu: "cupcake bat" }, { jp: "クッキー", rom: "kukkī", en: "a cookie", eu: "galleta bat" }, { jp: "サラダ", rom: "sarada", en: "a salad", eu: "entsalada bat" },
    { jp: "{弁当|べんとう}", rom: "bentō", en: "a bento", eu: "bento bat" }, { jp: "パスタ", rom: "pasuta", en: "pasta", eu: "pasta" },
    { jp: "チョコレート", rom: "chokorēto", en: "chocolate", eu: "txokolatea" }, { jp: "お{菓子|かし}", rom: "okashi", en: "sweets", eu: "gozokiak", pl: true },
    { jp: "{昼|ひる}ご{飯|はん}", rom: "hirugohan", en: "lunch", eu: "bazkaria" }, { jp: "ラーメン", rom: "rāmen", en: "ramen", eu: "ramena" },
    { jp: "サンドイッチ", rom: "sandoicchi", en: "a sandwich", eu: "ogitarteko bat" }, { jp: "ゲーム", rom: "gēmu", en: "a game", eu: "joko bat" },
    { jp: "{辞書|じしょ}", rom: "jisho", en: "a dictionary", eu: "hiztegi bat" }, { jp: "{本|ほん}", rom: "hon", en: "a book", eu: "liburu bat" },
    { jp: "マンガ", rom: "manga", en: "a manga", eu: "manga bat" }, { jp: "ペン", rom: "pen", en: "a pen", eu: "boligrafo bat" },
    { jp: "{鉛筆|えんぴつ}", rom: "enpitsu", en: "a pencil", eu: "arkatz bat" }, { jp: "カメラ", rom: "kamera", en: "a camera", eu: "kamera bat" },
    { jp: "チケット", rom: "chiketto", en: "a ticket", eu: "sarrera bat" }, { jp: "{地図|ちず}", rom: "chizu", en: "a map", eu: "mapa bat" },
    { jp: "テレビ", rom: "terebi", en: "a television", eu: "telebista bat" }, { jp: "ラジオ", rom: "rajio", en: "a radio", eu: "irrati bat" },
    { jp: "モップ", rom: "moppu", en: "a mop", eu: "mopa bat" }, { jp: "{猫|ねこ}", rom: "neko", en: "a cat", eu: "katu bat" },
    { jp: "{犬|いぬ}", rom: "inu", en: "a dog", eu: "txakur bat" }, { jp: "{家|いえ}", rom: "ie", en: "a house", eu: "etxe bat" },
    { jp: "{休|やす}み", rom: "yasumi", en: "a holiday", eu: "oporrak", pl: true },
    { jp: "{紅茶|こうちゃ}", rom: "kōcha", en: "black tea", eu: "te beltza" }, { jp: "アイスコーヒー", rom: "aisu kōhī", en: "iced coffee", eu: "izotz-kafea" },
    { jp: "おにぎり", rom: "onigiri", en: "an onigiri", eu: "onigiri bat" }, { jp: "うどん", rom: "udon", en: "udon", eu: "udona" }, { jp: "そば", rom: "soba", en: "soba", eu: "soba" },
    { jp: "{天|てん}ぷら", rom: "tenpura", en: "tempura", eu: "tenpura" }, { jp: "{味噌汁|みそしる}", rom: "misoshiru", en: "miso soup", eu: "miso zopa" },
    { jp: "アイスクリーム", rom: "aisukurīmu", en: "ice cream", eu: "izozkia" }, { jp: "{定食|ていしょく}", rom: "teishoku", en: "a set meal", eu: "menu finko bat" }, { jp: "ビール", rom: "bīru", en: "a beer", eu: "garagardo bat" }
  ];

  /* hours (go pattern and the time pattern) and prices (numbers he knows: 10 to 100) */
  var HRS = [
    { jp: "{一時|いちじ}", rom: "ichiji", en: "one", eu: "ordu bata", euAt: "ordu batean", euIs: "Ordu bata da" },
    { jp: "{二時|にじ}", rom: "niji", en: "two", eu: "biak", euAt: "ordu bietan", euIs: "Biak dira" },
    { jp: "{三時|さんじ}", rom: "sanji", en: "three", eu: "hirurak", euAt: "hiruretan", euIs: "Hirurak dira" },
    { jp: "{四時|よじ}", rom: "yoji", en: "four", eu: "laurak", euAt: "lauretan", euIs: "Laurak dira" },
    { jp: "{五時|ごじ}", rom: "goji", en: "five", eu: "bostak", euAt: "bostetan", euIs: "Bostak dira" },
    { jp: "{六時|ろくじ}", rom: "rokuji", en: "six", eu: "seiak", euAt: "seietan", euIs: "Seiak dira" },
    { jp: "{七時|しちじ}", rom: "shichiji", en: "seven", eu: "zazpiak", euAt: "zazpietan", euIs: "Zazpiak dira" },
    { jp: "{八時|はちじ}", rom: "hachiji", en: "eight", eu: "zortziak", euAt: "zortzietan", euIs: "Zortziak dira" },
    { jp: "{九時|くじ}", rom: "kuji", en: "nine", eu: "bederatziak", euAt: "bederatzietan", euIs: "Bederatziak dira" },
    { jp: "{十時|じゅうじ}", rom: "jūji", en: "ten", eu: "hamarrak", euAt: "hamarretan", euIs: "Hamarrak dira" },
    { jp: "{十一時|じゅういちじ}", rom: "jūichiji", en: "eleven", eu: "hamaikak", euAt: "hamaiketan", euIs: "Hamaikak dira" },
    { jp: "{十二時|じゅうにじ}", rom: "jūniji", en: "twelve", eu: "hamabiak", euAt: "hamabietan", euIs: "Hamabiak dira" }
  ];
  var PRICES = [
    { n: 10, jp: "{十|じゅう}", rom: "jū" }, { n: 20, jp: "{二十|にじゅう}", rom: "nijū" }, { n: 30, jp: "{三十|さんじゅう}", rom: "sanjū" },
    { n: 40, jp: "{四十|よんじゅう}", rom: "yonjū" }, { n: 50, jp: "{五十|ごじゅう}", rom: "gojū" }, { n: 60, jp: "{六十|ろくじゅう}", rom: "rokujū" },
    { n: 70, jp: "{七十|ななじゅう}", rom: "nanajū" }, { n: 80, jp: "{八十|はちじゅう}", rom: "hachijū" }, { n: 90, jp: "{九十|きゅうじゅう}", rom: "kyūjū" },
    { n: 100, jp: "{百|ひゃく}", rom: "hyaku" }
  ];
  var PRICE_IT = [ /* eu = ergative singular: "Zenbat balio du pizzak?" */
    { jp: "これ", rom: "kore", en: "this", eu: "honek" }, { jp: "それ", rom: "sore", en: "that", eu: "horrek" }, { jp: "あれ", rom: "are", en: "that one over there", eu: "harek" },
    { jp: "ラーメン", rom: "rāmen", en: "ramen", eu: "ramenak" }, { jp: "コーヒー", rom: "kōhī", en: "coffee", eu: "kafeak" }, { jp: "ピザ", rom: "piza", en: "pizza", eu: "pizzak" },
    { jp: "ケーキ", rom: "kēki", en: "the cake", eu: "pastelak" }, { jp: "サンドイッチ", rom: "sandoicchi", en: "a sandwich", eu: "ogitartekoak" },
    { jp: "ココア", rom: "kokoa", en: "cocoa", eu: "kakaoak" }, { jp: "パスタ", rom: "pasuta", en: "pasta", eu: "pastak" },
    { jp: "チョコレート", rom: "chokorēto", en: "chocolate", eu: "txokolateak" }, { jp: "{弁当|べんとう}", rom: "bentō", en: "a bento", eu: "bentoak" },
    { jp: "{本|ほん}", rom: "hon", en: "a book", eu: "liburuak" }, { jp: "{傘|かさ}", rom: "kasa", en: "an umbrella", eu: "aterkiak" },
    { jp: "ペン", rom: "pen", en: "a pen", eu: "boligrafoak" }, { jp: "{鉛筆|えんぴつ}", rom: "enpitsu", en: "a pencil", eu: "arkatzak" },
    { jp: "チケット", rom: "chiketto", en: "a ticket", eu: "sarrerak" }, { jp: "ネクタイ", rom: "nekutai", en: "a tie", eu: "gorbatak" },
    { jp: "{辞書|じしょ}", rom: "jisho", en: "a dictionary", eu: "hiztegiak" }, { jp: "{地図|ちず}", rom: "chizu", en: "a map", eu: "mapak" },
    { jp: "カメラ", rom: "kamera", en: "a camera", eu: "kamerak" }, { jp: "かばん", rom: "kaban", en: "a bag", eu: "poltsak" },
    { jp: "{財布|さいふ}", rom: "saifu", en: "a wallet", eu: "diru-zorroak" }, { jp: "{帽子|ぼうし}", rom: "bōshi", en: "a hat", eu: "kapelak" },
    { jp: "Tシャツ", rom: "tīshatsu", en: "a T-shirt", eu: "kamisetak" }, { jp: "テレビ", rom: "terebi", en: "a television", eu: "telebistak" },
    { jp: "ラジオ", rom: "rajio", en: "a radio", eu: "irratiak" }, { jp: "ゲーム", rom: "gēmu", en: "a game", eu: "jokoak" },
    { jp: "うどん", rom: "udon", en: "udon", eu: "udonak" }, { jp: "そば", rom: "soba", en: "soba", eu: "sobak" }, { jp: "{天|てん}ぷら", rom: "tenpura", en: "tempura", eu: "tenpurak" },
    { jp: "おにぎり", rom: "onigiri", en: "an onigiri", eu: "onigiriak" }, { jp: "{味噌汁|みそしる}", rom: "misoshiru", en: "miso soup", eu: "miso zopak" },
    { jp: "アイスクリーム", rom: "aisukurīmu", en: "ice cream", eu: "izozkiak" }, { jp: "{紅茶|こうちゃ}", rom: "kōcha", en: "black tea", eu: "te beltzak" },
    { jp: "アイスコーヒー", rom: "aisu kōhī", en: "iced coffee", eu: "izotz-kafeak" }, { jp: "{定食|ていしょく}", rom: "teishoku", en: "a set meal", eu: "menu finkoak" }, { jp: "ビール", rom: "bīru", en: "a beer", eu: "garagardoak" }
  ];
  PRICE_IT.forEach(function (x) { if (x.rom === "kore" || x.rom === "sore" || x.rom === "are") x.ks = [x.rom]; });
  var PRICE_YEN = { ks: ["en"] };

  /* dates: months, today is Saturday / Sunday */
  var MON = [["一", "いち", "ichi", "January", "urtarrila"], ["二", "に", "ni", "February", "otsaila"], ["三", "さん", "san", "March", "martxoa"], ["四", "し", "shi", "April", "apirila"], ["五", "ご", "go", "May", "maiatza"], ["六", "ろく", "roku", "June", "ekaina"], ["七", "しち", "shichi", "July", "uztaila"], ["八", "はち", "hachi", "August", "abuztua"], ["九", "く", "ku", "September", "iraila"], ["十", "じゅう", "jū", "October", "urria"], ["十一", "じゅういち", "jūichi", "November", "azaroa"], ["十二", "じゅうに", "jūni", "December", "abendua"]];
  var DATES = MON.map(function (m) {
    return { k: "m" + m[2], ks: ["m" + m[2], "ima"], jp: "{今|いま}は{" + m[0] + "月|" + m[1] + "がつ}です", rom: "ima wa " + m[2] + "gatsu desu", en: "It is " + m[3] + " now.", enq: "Is it " + m[3] + " now?",
      eu: "Orain " + m[4] + " da.", euq: "Orain " + m[4] + " al da?" };
  }).concat([
    { ks: ["kyō", "doyōbi"], jp: "{今日|きょう}は{土曜日|どようび}です", rom: "kyō wa doyōbi desu", en: "Today is Saturday.", enq: "Is today Saturday?", eu: "Gaur larunbata da.", euq: "Gaur larunbata al da?" },
    { ks: ["kyō", "nichiyōbi", "hi"], jp: "{今日|きょう}は{日曜日|にちようび}です", rom: "kyō wa nichiyōbi desu", en: "Today is Sunday.", enq: "Is today Sunday?", eu: "Gaur igandea da.", euq: "Gaur igandea al da?" }
  ]);
  var REST = [
    { ks: ["kyō", "yasumi"], jp: "{今日|きょう}は{休|やす}みです", rom: "kyō wa yasumi desu", en: "Today is a day off.", enq: "Is today a day off?", eu: "Gaur jaieguna da.", euq: "Gaur jaieguna al da?" },
    { ks: ["raishū", "yasumi"], jp: "{来週|らいしゅう}は{休|やす}みです", rom: "raishū wa yasumi desu", en: "I am on holiday next week.", enq: "Are you on holiday next week?", eu: "Datorren astean oporretan nago.", euq: "Datorren astean oporretan al zaude?" },
    { ks: ["shūmatsu", "yasumi"], jp: "{週末|しゅうまつ}は{休|やす}みです", rom: "shūmatsu wa yasumi desu", en: "I am off at the weekend.", enq: "Are you off at the weekend?", eu: "Asteburuan libre nago.", euq: "Asteburuan libre al zaude?" },
    { ks: ["nichiyōbi", "yasumi"], jp: "{日曜日|にちようび}は{休|やす}みです", rom: "nichiyōbi wa yasumi desu", en: "Sunday is a day off.", enq: "Is Sunday a day off?", eu: "Igandea jaieguna da.", euq: "Igandea jaieguna al da?" },
    { ks: ["doyōbi", "yasumi"], jp: "{土曜日|どようび}は{休|やす}みです", rom: "doyōbi wa yasumi desu", en: "Saturday is a day off.", enq: "Is Saturday a day off?", eu: "Larunbata jaieguna da.", euq: "Larunbata jaieguna al da?" }
  ];
  var TIMES = [
    { k: "kyō", jp: "{今日|きょう}は", rom: "kyō wa", en: "today", eu: "gaur" }, { k: "raishū", jp: "{来週|らいしゅう}は", rom: "raishū wa", en: "next week", eu: "datorren astean" },
    { k: "shūmatsu", jp: "{週末|しゅうまつ}は", rom: "shūmatsu wa", en: "at the weekend", eu: "asteburuan" }, { k: "doyōbi", jp: "{土曜日|どようび}は", rom: "doyōbi wa", en: "on Saturday", eu: "larunbatean" },
    { k: "nichiyōbi", jp: "{日曜日|にちようび}は", rom: "nichiyōbi wa", en: "on Sunday", eu: "igandean" }
  ];
  var STATES = [{ k: "genki", jp: "{元気|げんき}", rom: "genki", en: "well", eu: "ondo" }, { k: "hima", jp: "ひま", rom: "hima", en: "free", eu: "libre" }];
  var NAT = [{ k: "-jin", ks: ["-jin", "nihon"], jp: "{日本人|にほんじん}", rom: "nihonjin", en: "Japanese", eu: "japoniarra" }, { k: "-jin2", ks: ["-jin", "amerika"], jp: "アメリカ{人|じん}", rom: "amerikajin", en: "American", eu: "estatubatuarra" }];
  /* weather: nouns and adjectives with today, or with a season */
  var WNOUN = [
    { ks: ["kyō", "ame"], jp: "{雨|あめ}", rom: "ame", en: "raining", eu: "euria ari du", euq: "euria ari al du" },
    { ks: ["kyō", "yuki"], jp: "{雪|ゆき}", rom: "yuki", en: "snowing", eu: "elurra ari du", euq: "elurra ari al du" },
    { ks: ["kyō", "hare"], jp: "{晴|は}れ", rom: "hare", en: "sunny", eu: "eguzkitsu dago", euq: "eguzkitsu al dago", sunny: true }
  ];
  var WADJ = [
    { k: "atsui", jp: "{暑|あつ}い", rom: "atsui", en: "hot", e1: "bero", e2: "beroa" },
    { k: "samui", jp: "{寒|さむ}い", rom: "samui", en: "cold", e1: "hotz", e2: "hotza" },
    { k: "atatakai", jp: "{暖|あたた}かい", rom: "atatakai", en: "warm", e1: "epel", e2: "epela" }
  ];
  var WSUBJ = [
    { k: "kyō", jp: "{今日|きょう}は", rom: "kyō wa", S: "It", s: "it", E: " today", eu: "Gaur", f: 1, adj: [0, 1, 2] },
    { k: "natsu", jp: "{夏|なつ}は", rom: "natsu wa", S: "Summer", s: "summer", E: "", eu: "Uda", f: 2, adj: [0] },
    { k: "fuyu", jp: "{冬|ふゆ}は", rom: "fuyu wa", S: "Winter", s: "winter", E: "", eu: "Negua", f: 2, adj: [1] },
    { k: "haru", jp: "{春|はる}は", rom: "haru wa", S: "Spring", s: "spring", E: "", eu: "Udaberria", f: 2, adj: [2] }
  ];
  var WALL = WNOUN.map(function (n) { return { t: "n", n: n, ks: n.ks }; });
  WALL.push({ t: "g", ks: ["kyō", "tenki", "ii"] }); WALL.push({ t: "g", ks: ["kyō", "tenki", "ii"] });
  WSUBJ.forEach(function (s) { s.adj.forEach(function (i) { WALL.push({ t: "a", s: s, a: WADJ[i], ks: [s.k, WADJ[i].k] }); }); });
  var WHOS = [
    { k: "kare", jp: "{彼|かれ}は", rom: "kare wa", en: "He", enq: "he", eu: "Hura", euq: "Hura" },
    { k: "kanojo", jp: "{彼女|かのじょ}は", rom: "kanojo wa", en: "She", enq: "she", eu: "Hura", euq: "Hura" },
    { k: "tomodachi", jp: "{友達|ともだち}は", rom: "tomodachi wa", en: "My friend", enq: "your friend", eu: "Nire laguna", euq: "Zure laguna" },
    { k: "ane", jp: "{姉|あね}は", rom: "ane wa", en: "My older sister", enq: "your older sister", eu: "Nire arreba nagusia", euq: "Zure arreba nagusia" },
    { k: "ani", jp: "{兄|あに}は", rom: "ani wa", en: "My older brother", enq: "your older brother", eu: "Nire anaia nagusia", euq: "Zure anaia nagusia" },
    { k: "otōsan", jp: "お{父|とう}さんは", rom: "otōsan wa", en: "The father", enq: "the father", eu: "Aita", euq: "Aita", fam: true },
    { k: "okāsan", jp: "お{母|かあ}さんは", rom: "okāsan wa", en: "The mother", enq: "the mother", eu: "Ama", euq: "Ama", fam: true },
    { k: "obasan", jp: "おばさんは", rom: "obasan wa", en: "The aunt", enq: "the aunt", eu: "Izeba", euq: "Izeba", fam: true },
    { k: "hito", jp: "あの{人|ひと}は", rom: "ano hito wa", en: "That person", enq: "that person", eu: "Pertsona hura", euq: "Pertsona hura" },
    { k: "kochira", jp: "こちらは", rom: "kochira wa", en: "This person", enq: "this person", eu: "Pertsona hau", euq: "Pertsona hau" }
  ];
  var PADJ = ["kind", "kind2", "cool", "cute", "famous", "wow", "pretty"];
  var AT = { /* place + で: where the action happens */
    kōen: { jp: "{公園|こうえん}で", rom: "kōen de", en: "in the park", eu: "parkean" }, umi: { jp: "{海|うみ}で", rom: "umi de", en: "in the sea", eu: "itsasoan" },
    pūru: { jp: "プールで", rom: "pūru de", en: "at the pool", eu: "igerilekuan" }, ie: { jp: "{家|いえ}で", rom: "ie de", en: "at home", eu: "etxean" },
    heya: { jp: "{部屋|へや}で", rom: "heya de", en: "in the room", eu: "gelan" }, hoteru: { jp: "ホテルで", rom: "hoteru de", en: "at the hotel", eu: "hotelean" },
    mise: { jp: "{店|みせ}で", rom: "mise de", en: "at the shop", eu: "dendan" }, konbini: { jp: "コンビニで", rom: "konbini de", en: "at the convenience store", eu: "konbinian" },
    depāto: { jp: "デパートで", rom: "depāto de", en: "at the department store", eu: "denda handian" }, kaisha: { jp: "{会社|かいしゃ}で", rom: "kaisha de", en: "at the office", eu: "bulegoan" },
    kafe: { jp: "カフェで", rom: "kafe de", en: "at the café", eu: "kafetegian" }, kēkiya: { jp: "ケーキ{屋|や}で", rom: "kēkiya de", en: "at the cake shop", eu: "pastel-dendan" }, resutoran: { jp: "レストランで", rom: "resutoran de", en: "at the restaurant", eu: "jatetxean" }, daigaku: { jp: "{大学|だいがく}で", rom: "daigaku de", en: "at the university", eu: "unibertsitatean" }, eki: { jp: "{駅|えき}で", rom: "eki de", en: "at the station", eu: "geltokian" }
  };
  var ATV = [ /* verb, places where it fits */
    { k: "hashirimasu", jp: "{走|はし}ります", rom: "hashirimasu", en: "run", eu: "korrika egiten", places: ["kōen"] },
    { k: "oyogimasu", jp: "{泳|およ}ぎます", rom: "oyogimasu", en: "swim", eu: "igeri egiten", places: ["pūru", "umi"] },
    { k: "tabemasu", jp: "{食|た}べます", rom: "tabemasu", en: "eat", eu: "jaten", places: ["ie", "heya", "hoteru", "mise", "depāto", "kaisha", "kōen", "resutoran", "kēkiya", "kafe"], obj: FOOD },
    { k: "yomimasu", jp: "{読|よ}みます", rom: "yomimasu", en: "read", eu: "irakurtzen", places: ["ie", "heya", "daigaku", "hoteru", "kōen", "kaisha", "kafe"], obj: READ },
    { k: "kaimasu", jp: "{買|か}います", rom: "kaimasu", en: "buy", eu: "erosten", places: ["mise", "konbini", "depāto", "eki"], obj: WANT }
  ];
  var COMPV = [
    { k: "dekakemasu" }, { k: "hanashimasu" }, { k: "kimasu" }, { k: "sumimasu" }
  ];
  var LIVE = [{ k: "machi", jp: "{町|まち}に", rom: "machi ni", en: "in a town", eu: "herri batean" }, { k: "ie", jp: "{家|いえ}に", rom: "ie ni", en: "in a house", eu: "etxe batean" }];
  var PHRASE_SKIP = { "to iimasu": 1, shusshin: 1, kudasai: 1, onegaishimasu: 1 };
  var PHRASES = ROWS.filter(function (r) { return r.cat === "phrases" && !PHRASE_SKIP[r.rom]; });

  /* words that have no entry above are still used by "this is …": food, things and clothes of the table */
  var EXPL = {};
  NOUN.forEach(function (n) { EXPL[n.rom] = 1; });
  var AUTO_THIS = ROWS.filter(function (r) { return /^(food|things|clothes)$/.test(r.cat) && !EXPL[r.rom] && !/^(en|hare|ame|yuki|hanabi|ryōri|okashi|fuku|kutsu|gohan|mēru|shawā|moppu|supōtsu|dōga|sekai|tenki|mono|waifai)$/.test(r.rom); })
    .map(function (r) { return { jp: r.jp, rom: r.rom, en: r.label, eu: r.label, auto: true }; });

  /* kinds of sentence and how many times each one is in the bag */
  var WK = { drink: 2, eat: 2, go: 4, sport: 2, like: 4, want: 2, job: 1, loc: 2, please: 2, read: 1, price: 2, time: 2, dem: 2, there: 1, open: 1, which: 1, noun: 4, weather: 3, buy: 2, at: 3, comp: 3, who: 3, thisis: 3, date: 2, rest: 1, state: 1, phrase: 2, nat: 1 };
  var bag = [], lastKind = "";
  function nextKind() {
    if (!bag.length) { Object.keys(WK).forEach(function (k) { for (var i = 0; i < WK[k]; i++) bag.push(k); }); shuffle(bag); }
    var i = bag.length - 1;
    if (bag[i] === lastKind) { for (var j = 0; j < i; j++) { if (bag[j] !== lastKind) { var t = bag[j]; bag[j] = bag[i]; bag[i] = t; break; } } }
    lastKind = bag.pop();
    return lastKind;
  }
  var PAIRS = [];
  NOUN.forEach(function (n) { n.adj.forEach(function (a) { PAIRS.push({ n: n, a: a, ks: [n.rom, ADJ[a].rom, n.rom + "/" + a, n.rom + "/" + a, n.rom + "/" + a] }); }); });
  var DEMADJ = THING_ADJ.map(function (a) { return { a: a, k: ADJ[a].rom }; });
  /* "there is …" (あります): thing, where it can be, eu = indefinite ("kutxazain bat dago") */
  var THERE = [
    { k: "ētīemu", jp: "ATM", rom: "ētīemu", en: "ATM", eu: "kutxazain bat", at: ["eki", "konbini", "depāto", "daigaku"] },
    { k: "erebētā", jp: "エレベーター", rom: "erebētā", en: "elevator", eu: "igogailu bat", at: ["hoteru", "depāto", "daigaku", "kaisha", "eki"] },
    { k: "gomibako", jp: "ごみ{箱|ばこ}", rom: "gomibako", en: "trash can", eu: "zakarrontzi bat", at: ["heya", "kōen", "eki", "konbini", "ie", "kaisha"] },
    { k: "waifai", jp: "ワイファイ", rom: "waifai", en: "Wi-Fi", eu: "Wi-Fi", at: ["hoteru", "heya", "resutoran", "konbini", "daigaku", "kaisha", "eki", "kafe"] },
    { k: "konsento", jp: "コンセント", rom: "konsento", en: "outlet", eu: "entxufe bat", at: ["heya", "hoteru", "kafe", "daigaku", "kaisha"] },
    { k: "denwa", jp: "{電話|でんわ}", rom: "denwa", en: "phone", eu: "telefono bat", at: ["hoteru", "heya", "ie", "kaisha", "eki"] },
    { k: "jihanki", jp: "{自販機|じはんき}", rom: "jihanki", en: "vending machine", eu: "makina saltzaile bat", at: ["eki", "kōen", "daigaku", "depāto", "kaisha"] },
    { k: "koin rokkā", jp: "コインロッカー", rom: "koin rokkā", en: "coin locker", eu: "txanpon-armairu bat", at: ["eki", "depāto", "daigaku"] },
    { k: "kaidan", jp: "{階段|かいだん}", rom: "kaidan", en: "stairs", eu: "eskailerak", eup: "eskailerarik", pl: true, at: ["eki", "depāto", "hoteru", "daigaku", "kaisha"] },
    { k: "deguchi", jp: "{出口|でぐち}", rom: "deguchi", en: "exit", eu: "irteera bat", at: ["eki", "depāto", "kōen", "daigaku"] },
    { k: "otearai", jp: "お{手洗|てあら}い", rom: "otearai", en: "restroom", eu: "komun bat", at: ["depāto", "eki", "kōen", "konbini", "resutoran", "hoteru", "daigaku"] },
    { k: "kēkiya", jp: "ケーキ{屋|や}", rom: "kēkiya", en: "cake shop", eu: "pastel-denda bat", at: ["depāto", "eki"] }
  ];
  var OPENP = ["mise", "depāto", "resutoran", "kaisha", "daigaku", "kēkiya"].map(function (r) { return find(LOCN, r); });

  function make(q) {
    var kind = nextKind();
    var f, jp, rom, enS, euS, NOF = { jp: "", rom: "", pre: "", suf: "", eu: "" };
    /* about one statement in six with a verb says no (ます becomes ません); never in questions, never with always/often/every day */
    var ng = !q && /^(drink|eat|buy|go|sport|read|at)$/.test(kind) && Math.random() < 0.25;
    function F() { f = ng ? NOF : bal(FREQ); return f; }
    function deg() { return bal(DEG, "d:"); }
    if (kind === "drink") {
      var d = bal(DRINK); F(); used["nomimasu"] = (used["nomimasu"] || 0) + 1;
      jp = f.jp + d.jp + "を{飲|の}みます"; rom = f.rom + d.rom + " o nomimasu";
      enS = f.pre + "drink " + d.en + f.suf;
      euS = f.eu + " " + d.eu + " edaten" + (q ? " al duzu" : " dut");
    } else if (kind === "there") {
      var th = bal(THERE), tp = bal(th.at.map(function (r) { return { k: r, a: AT[r] }; })).a;
      used["ni"] = (used["ni"] || 0) + 1;
      if (!q && Math.random() < 0.25) { /* there is no … */
        used["arimasen"] = (used["arimasen"] || 0) + 1;
        var b0 = (th.eu || "").replace(/ bat$/, "");
        return { jp: tp.jp.replace(/で$/, "に") + th.jp + "がありません。",
          rom: cap(tp.rom.replace(/ de$/, " ni") + " " + th.rom + " ga arimasen."),
          en: (th.pl ? "There are no " : "There is no ") + th.en + " " + tp.en + ".",
          eu: cap(tp.eu) + " ez dago " + (th.eup || b0 + (/[aeiou]$/.test(b0) ? "rik" : "ik")) + "." };
      }
      used["arimasu"] = (used["arimasu"] || 0) + 1;
      return { jp: tp.jp.replace(/で$/, "に") + th.jp + "が" + (q ? "ありますか" : "あります") + "。",
        rom: cap(tp.rom.replace(/ de$/, " ni") + " " + th.rom + " ga arimasu" + (q ? " ka?" : ".")),
        en: (q ? (th.pl ? "Are there " : "Is there ") : (th.pl ? "There are " : "There is ")) + (th.pl ? th.en : art(th.en)) + " " + tp.en + (q ? "?" : "."),
        eu: cap(tp.eu) + " " + th.eu + (q ? (th.pl ? " al daude?" : " al dago?") : (th.pl ? " daude." : " dago.")) };
    } else if (kind === "open") {
      var op = bal(OPENP), oh = bal(HRS);
      used["akimasu"] = (used["akimasu"] || 0) + 1; used["ni"] = (used["ni"] || 0) + 1;
      if (!q && Math.random() < 0.25) {
        return { jp: op.jp + "は" + oh.jp + "に{開|あ}きません。", rom: cap(op.rom + " wa " + oh.rom + " ni akimasen."),
          en: cap(op.en) + " does not open at " + oh.en + ".", eu: cap(op.eu) + " ez da " + oh.euAt + " irekitzen." };
      }
      return { jp: op.jp + "は" + oh.jp + "に{開|あ}きます" + (q ? "か" : "") + "。",
        rom: cap(op.rom + " wa " + oh.rom + " ni akimasu" + (q ? " ka?" : ".")),
        en: q ? "Does " + op.en + " open at " + oh.en + "?" : cap(op.en) + " opens at " + oh.en + ".",
        eu: cap(op.eu) + " " + oh.euAt + (q ? " irekitzen al da?" : " irekitzen da.") };
    } else if (kind === "which") {
      var wn = bal(NOUN), wd = bal(DEMN, "dn:");
      used["dono"] = (used["dono"] || 0) + 1;
      return { jp: "どの" + wn.jp + "ですか。" + wd.jp + wn.jp + "です。",
        rom: "Dono " + wn.rom + " desu ka? " + cap(wd.rom) + " " + wn.rom + " desu.",
        en: "Which " + wn.en + " is it? " + cap(wd.en) + " " + wn.en + wd.enx + ".",
        eu: "Zein " + wn.eu + " da? " + cap(wn.eu) + " " + wd.eu + " da." };
    } else if (kind === "price") {
      var it0 = bal(PRICE_IT), pr = bal(PRICES), about = !q && Math.random() < 0.25;
      if (Math.random() < 0.2) { /* in total */
        used["zenbu de"] = (used["zenbu de"] || 0) + 1; used["en"] = (used["en"] || 0) + 1;
        return { jp: "{全部|ぜんぶ}で" + (q ? "いくらですか" : pr.jp + "{円|えん}です") + "。",
          rom: cap("zenbu de " + (q ? "ikura desu ka?" : pr.rom + " en desu.")),
          en: q ? "How much is it in total?" : "It is " + pr.n + " yen in total.",
          eu: q ? "Zenbat da guztira?" : "Guztira " + pr.n + " yen da." };
      }
      if (about) { used["gurai"] = (used["gurai"] || 0) + 1; }
      used["en"] = (used["en"] || 0) + 1;
      return { jp: it0.jp + "は" + (q ? "いくらですか" : pr.jp + "{円|えん}" + (about ? "ぐらい" : "") + "です") + "。",
        rom: cap(it0.rom + " wa " + (q ? "ikura desu ka?" : pr.rom + " en" + (about ? " gurai" : "") + " desu.")),
        en: q ? "How much is " + it0.en + "?" : cap(it0.en) + " is " + (about ? "about " : "") + pr.n + " yen.",
        eu: q ? "Zenbat balio du " + it0.eu + "?" : cap(it0.eu) + " " + pr.n + " yen" + (about ? " inguru" : "") + " balio du." };
    } else if (kind === "time") {
      var hh = bal(HRS), ab = !q && Math.random() < 0.3;
      if (ab) { used["goro"] = (used["goro"] || 0) + 1; }
      used["ima"] = (used["ima"] || 0) + 1;
      return { jp: "{今|いま}、" + (q ? "{何時|なんじ}ですか" : hh.jp + (ab ? "ごろ" : "") + "です") + "。",
        rom: cap("ima, " + (q ? "nanji desu ka?" : hh.rom + (ab ? " goro" : "") + " desu.")),
        en: q ? "What time is it now?" : "It is " + (ab ? "about " : "") + hh.en + " o'clock now.",
        eu: q ? "Zer ordu da orain?" : "Orain, " + (ab ? hh.eu + " aldera da." : hh.euIs.charAt(0).toLowerCase() + hh.euIs.slice(1) + ".") };
    } else if (kind === "please") {
      var pl = bal(DRINK.concat(FOOD)), kd = Math.random() < 0.5;
      used[kd ? "kudasai" : "onegaishimasu"] = (used[kd ? "kudasai" : "onegaishimasu"] || 0) + 1;
      return { jp: pl.jp + "を" + (kd ? "ください" : "お{願|ねが}いします") + "。",
        rom: cap(pl.rom + " o " + (kd ? "kudasai." : "onegaishimasu.")),
        en: cap(pl.en) + ", please.", eu: cap(pl.eu) + ", mesedez." };
    } else if (kind === "read") {
      var rd = bal(READ); F();
      jp = f.jp + rd.jp + "を{読|よ}みます"; rom = f.rom + rd.rom + " o yomimasu";
      enS = f.pre + "read " + rd.en + f.suf;
      euS = f.eu + " " + rd.eu + " irakurtzen" + (q ? (rd.pl ? " al dituzu" : " al duzu") : (rd.pl ? " ditut" : " dut"));
      used["yomimasu"] = (used["yomimasu"] || 0) + 1;
    } else if (kind === "eat") {
      var fd = bal(FOOD); F(); used["tabemasu"] = (used["tabemasu"] || 0) + 1;
      jp = f.jp + fd.jp + "を{食|た}べます"; rom = f.rom + fd.rom + " o tabemasu";
      enS = f.pre + "eat " + fd.en + f.suf;
      euS = f.eu + " " + fd.eu + " jaten" + (q ? (fd.pl ? " al dituzu" : " al duzu") : (fd.pl ? " ditut" : " dut"));
    } else if (kind === "buy") {
      var by = bal(WANT); F();
      jp = f.jp + by.jp + "を{買|か}います"; rom = f.rom + by.rom + " o kaimasu";
      enS = f.pre + "buy " + by.en + f.suf;
      euS = f.eu + " " + by.eu + " erosten" + (q ? (by.pl ? " al dituzu" : " al duzu") : (by.pl ? " ditut" : " dut"));
      used["kaimasu"] = (used["kaimasu"] || 0) + 1;
    } else if (kind === "go") {
      var hr = Math.random() < 0.2 ? bal(HRS) : null, goro = hr && Math.random() < 0.3;
      if (goro) { used["goro"] = (used["goro"] || 0) + 1; }
      var w = hr ? { jp: hr.jp + (goro ? "ごろ、" : "に"), rom: hr.rom + (goro ? " goro," : " ni"), en: (goro ? "at about " : "at ") + hr.en, eu: goro ? hr.eu + " aldera" : hr.euAt } : bal(WHEN, "w:");
      var wi = bal(WITH, "wi:"), h = bal(HOW, "h:"), p = bal(PLACE);
      used["ikimasu"] = (used["ikimasu"] || 0) + 1;
      jp = w.jp + wi.jp + h.jp + p.jp + "へ{行|い}きます";
      rom = w.rom + " " + (wi.rom ? wi.rom + " " : "") + (h.rom ? h.rom + " " : "") + p.rom + " e ikimasu";
      enS = (p.home ? "go home" : "go to " + p.en) + (h.en ? " " + h.en : "") + (wi.en ? " " + wi.en : "") + " " + w.en;
      euS = w.eu + " " + (wi.eu ? wi.eu + " " : "") + (h.eu ? h.eu + " " : "") + p.eu + " joaten" + (q ? " al zara" : " naiz");
    } else if (kind === "at") {
      var v = bal(ATV, "v:"), plc = AT[bal(v.places.map(function (x) { return { k: x, ks: [AT[x].rom.replace(" de", "")] }; }), "p:").k], ob = v.obj ? bal(v.obj) : null;
      var ff = Math.random() < 0.6 ? F() : NOF;
      jp = ff.jp + plc.jp + (ob ? ob.jp + "を" : "") + v.jp; rom = ff.rom + plc.rom + " " + (ob ? ob.rom + " o " : "") + v.rom;
      var oen = ob ? " " + ob.en : "", oeu = ob ? ob.eu + " " : "";
      enS = ff.pre + v.en + oen + " " + plc.en + ff.suf;
      euS = (ff.eu ? ff.eu + " " : "") + plc.eu + " " + oeu + v.eu + (v.k === "hashirimasu" || v.k === "oyogimasu" ? (q ? " al duzu" : " dut") : (q ? (ob && ob.pl ? " al dituzu" : " al duzu") : (ob && ob.pl ? " ditut" : " dut")));
      if (v.k === "tabemasu" || v.k === "kaimasu" || v.k === "yomimasu") { /* already counted in v */ }
    } else if (kind === "comp") {
      var cv = bal(COMPV, "v:"), cw = bal(WHEN, "w:"), cpl = bal(PLACE);
      if (cv.k === "dekakemasu") {
        var c1 = bal(WITH, "wi:");
        jp = cw.jp + c1.jp + "{出|で}かけます"; rom = cw.rom + " " + (c1.rom ? c1.rom + " " : "") + "dekakemasu";
        enS = "go out" + (c1.en ? " " + c1.en : "") + " " + cw.en;
        euS = cw.eu + " " + (c1.eu ? c1.eu + " " : "") + "kanpora ateratzen" + (q ? " al zara" : " naiz");
      } else if (cv.k === "hanashimasu") {
        var c2 = bal(WITH.filter(function (x) { return x.jp && !x.alone; }), "wi:"), fq = Math.random() < 0.6 ? F() : NOF;
        jp = fq.jp + c2.jp + "{話|はな}します"; rom = fq.rom + c2.rom + " hanashimasu";
        enS = fq.pre + "talk " + c2.en + fq.suf;
        euS = (fq.eu ? fq.eu + " " : "") + c2.eu + " hitz egiten" + (q ? " al duzu" : " dut");
      } else if (cv.k === "sumimasu") {
        var c4 = bal(WITH), lv = bal(LIVE);
        jp = c4.jp + lv.jp + "{住|す}みます"; rom = (c4.rom ? c4.rom + " " : "") + lv.rom + " sumimasu";
        enS = "live " + lv.en + (c4.en ? " " + c4.en : "");
        euS = (c4.eu ? c4.eu + " " : "") + lv.eu + " bizi" + (q ? " al zara" : " naiz");
      } else {
        var c3 = bal(WITH, "wi:");
        jp = cw.jp + c3.jp + cpl.jp + "へ{来|き}ます"; rom = cw.rom + " " + (c3.rom ? c3.rom + " " : "") + cpl.rom + " e kimasu";
        enS = (cpl.home ? "come home" : "come to " + cpl.en) + (c3.en ? " " + c3.en : "") + " " + cw.en;
        euS = cw.eu + " " + (c3.eu ? c3.eu + " " : "") + cpl.eu + " etortzen" + (q ? " al zara" : " naiz");
      }
    } else if (kind === "sport") {
      var s = bal(SPORT); F();
      jp = f.jp + s.jp + "をします"; rom = f.rom + s.rom + " o shimasu";
      enS = f.pre + s.en + f.suf;
      euS = f.eu + " " + s.eu + (q ? " al duzu" : " dut");
      used["shimasu"] = (used["shimasu"] || 0) + 1;
    } else if (kind === "loc") {
      var lp = bal(LOCN), lw = bal(LOCW);
      used["doko"] = (used["doko"] || 0) + 1;
      return { jp: lp.jp + "は" + (q ? "どこですか" : lw.jp + "です") + "。",
        rom: cap(lp.rom + " wa " + (q ? "doko desu ka?" : lw.rom + " desu.")),
        en: q ? "Where is " + lp.en + "?" : cap(lp.en) + " is " + lw.en + ".",
        eu: q ? "Non dago " + lp.eu + "?" : cap(lp.eu) + " " + lw.eu + " dago." };
    } else if (kind === "job") {
      var j = bal(JOBS), ans = q && Math.random() < 0.6, yes = Math.random() < 0.5, mo = !q && Math.random() < 0.25;
      if (mo) { used["mo"] = (used["mo"] || 0) + 1; }
      var aj = !ans ? "" : yes ? "はい、" + j.jp + "です。" : "いいえ、" + j.jp + "じゃないです。";
      var ar = !ans ? "" : yes ? " Hai, " + j.rom + " desu." : " Iie, " + j.rom + " janai desu.";
      var ae = !ans ? "" : yes ? " No, I am a " + j.en + "." : " No, I am not a " + j.en + ".";
      if (ans && yes) ae = " Yes, I am a " + j.en + ".";
      var au = !ans ? "" : yes ? " Bai, " + j.eu + " naiz." : " Ez, ez naiz " + j.eu + ".";
      return { jp: (q ? "あなたは" : mo ? "{私|わたし}も" : "{私|わたし}は") + j.jp + "です" + (q ? "か" : "") + "。" + aj,
        rom: (q ? "Anata wa " + j.rom + " desu ka?" : (mo ? "Watashi mo " : "Watashi wa ") + j.rom + " desu.") + ar,
        en: (q ? "Are you a " + j.en + "?" : "I am a " + j.en + (mo ? " too" : "") + ".") + ae,
        eu: (q ? cap(j.eu) + " al zara?" : (mo ? "Ni ere " + j.eu + " naiz." : cap(j.eu) + " naiz.")) + au };
    } else if (kind === "who") {
      var ws = bal(WHOS), dg = deg();
      if (Math.random() < 0.5) {
        var wj = bal(JOBS);
        return { jp: ws.jp + wj.jp + "です" + (q ? "か" : "") + "。", rom: cap(ws.rom + " " + wj.rom + " desu" + (q ? " ka?" : ".")),
          en: q ? "Is " + ws.enq + " " + art(wj.en) + "?" : ws.en + " is " + art(wj.en) + ".",
          eu: q ? ws.euq + " " + wj.eu + " al da?" : ws.eu + " " + wj.eu + " da." };
      }
      var wa = ADJ[bal(PADJ.filter(function (a) { return !(ws.fam && (a === "cute" || a === "pretty")); }).map(function (a) { return { k: ADJ[a].rom, a: a }; })).a];
      return { jp: ws.jp + dg.jp + wa.jp + "です" + (q ? "か" : "") + "。", rom: cap(ws.rom + " " + dg.rom + wa.rom + " desu" + (q ? " ka?" : ".")),
        en: q ? "Is " + ws.enq + " " + dg.en + wa.en + "?" : ws.en + " is " + dg.en + wa.en + ".",
        eu: q ? ws.euq + " " + dg.eu + wa.eu + " al da?" : ws.eu + " " + dg.eu + wa.eu + " da." };
    } else if (kind === "weather") {
      var wx = bal(WALL), ne = !q && Math.random() < 0.3, dw = deg();
      if (ne) { used["ne"] = (used["ne"] || 0) + 1; }
      if (wx.t === "g") {
        return { jp: "{今日|きょう}は{天|てん}{気|き}が" + dw.jp + "いいです" + (q ? "か" : ne ? "ね" : "") + "。", rom: cap("kyō wa tenki ga " + dw.rom + "ii desu" + (q ? " ka?" : ne ? " ne." : ".")),
          en: q ? "Is the weather " + dw.en + "good today?" : "The weather is " + dw.en + "good today" + (ne ? ", isn't it?" : "."),
          eu: q ? "Gaur eguraldia " + dw.eu + "ona al da?" : "Gaur eguraldia " + dw.eu + "ona da" + (ne ? ", ezta?" : ".") };
      }
      if (wx.t === "n") {
        var wn = wx.n;
        return { jp: "{今日|きょう}は" + wn.jp + "です" + (q ? "か" : ne ? "ね" : "") + "。", rom: cap("kyō wa " + wn.rom + " desu" + (q ? " ka?" : ne ? " ne." : ".")),
          en: q ? "Is it " + wn.en + " today?" : "It is " + wn.en + " today" + (ne ? ", isn't it?" : "."),
          eu: q ? "Gaur " + wn.euq + "?" : "Gaur " + wn.eu + (ne ? ", ezta?" : ".") };
      }
      var sb = wx.s, ad = wx.a;
      return { jp: sb.jp + dw.jp + ad.jp + "です" + (q ? "か" : ne ? "ね" : "") + "。", rom: cap(sb.rom + " " + dw.rom + ad.rom + " desu" + (q ? " ka?" : ne ? " ne." : ".")),
        en: q ? "Is " + sb.s + " " + dw.en + ad.en + sb.E + "?" : sb.S + " is " + dw.en + ad.en + sb.E + (ne ? ", isn't it?" : "."),
        eu: sb.f === 1 ? (q ? sb.eu + " " + dw.eu + ad.e1 + " al dago?" : sb.eu + " " + dw.eu + ad.e1 + " dago" + (ne ? ", ezta?" : "."))
                       : (q ? sb.eu + " " + dw.eu + ad.e2 + " al da?" : sb.eu + " " + dw.eu + ad.e2 + " da" + (ne ? ", ezta?" : ".")) };
    } else if (kind === "date") {
      var dt = bal(DATES);
      return { jp: dt.jp + (q ? "か" : "") + "。", rom: cap(dt.rom + (q ? " ka?" : ".")), en: q ? dt.enq : dt.en, eu: q ? dt.euq : dt.eu };
    } else if (kind === "rest") {
      var rs = bal(REST);
      return { jp: rs.jp + (q ? "か" : "") + "。", rom: cap(rs.rom + (q ? " ka?" : ".")), en: q ? rs.enq : rs.en, eu: q ? rs.euq : rs.eu };
    } else if (kind === "state") {
      var tt = bal(TIMES, "t:"), st = bal(STATES);
      return { jp: tt.jp + st.jp + "です" + (q ? "か" : "") + "。", rom: cap(tt.rom + " " + st.rom + " desu" + (q ? " ka?" : ".")),
        en: q ? "Are you " + st.en + " " + tt.en + "?" : "I am " + st.en + " " + tt.en + ".",
        eu: cap(tt.eu + " " + st.eu + (q ? " al zaude?" : " nago.")) };
    } else if (kind === "nat") {
      var nt = bal(NAT), na = q && Math.random() < 0.6, ny = Math.random() < 0.5;
      var nj = !na ? "" : ny ? "はい、" + nt.jp + "です。" : "いいえ、" + nt.jp + "じゃないです。";
      var nr = !na ? "" : ny ? " Hai, " + nt.rom + " desu." : " Iie, " + nt.rom + " janai desu.";
      var ne2 = !na ? "" : ny ? " Yes, I am " + nt.en + "." : " No, I am not " + nt.en + ".";
      var nu = !na ? "" : ny ? " Bai, " + nt.eu + " naiz." : " Ez, ez naiz " + nt.eu + ".";
      return { jp: (q ? "あなたは" : "{私|わたし}は") + nt.jp + "です" + (q ? "か" : "") + "。" + nj, rom: (q ? "Anata wa " : "Watashi wa ") + nt.rom + " desu" + (q ? " ka?" : ".") + nr,
        en: (q ? "Are you " + nt.en + "?" : "I am " + nt.en + ".") + ne2, eu: (q ? cap(nt.eu) + " al zara?" : cap(nt.eu) + " naiz.") + nu };
    } else if (kind === "phrase") {
      var ph = bal(PHRASES.map(function (r) { return { k: r.rom, r: r }; })).r;
      return { jp: ph.jp + "。", rom: cap(ph.rom) + ".", en: cap(ph.mean), eu: cap(ph.mean) };
    } else if (kind === "like" || kind === "want") {
      var it = bal(kind === "like" ? LIKE : WANT);
      var kw = kind === "like" ? { jp: "{好|す}き", rom: "suki", en: "like", eu: " gustatzen" + (q ? (it.pl ? " al zaizkizu" : " al zaizu") : (it.pl ? " zaizkit" : " zait")) }
                                : { jp: "{欲|ほ}しい", rom: "hoshii", en: "want", eu: " nahi" + (q ? (it.pl ? " al dituzu" : " al duzu") : (it.pl ? " ditut" : " dut")) };
      used[kind === "like" ? "suki" : "hoshii"] = (used[kind === "like" ? "suki" : "hoshii"] || 0) + 1;
      var la = q && kind === "like" && Math.random() < 0.6, ly = Math.random() < 0.5; /* question + answer, the no-answer uses じゃないです */
      var lj = !la ? "" : ly ? "はい、{好|す}きです。" : "いいえ、{好|す}きじゃないです。";
      var lr = !la ? "" : ly ? " Hai, suki desu." : " Iie, suki janai desu.";
      var le = !la ? "" : ly ? " Yes, I like it." : " No, I don't like it.";
      var lu = !la ? "" : ly ? (" Bai, gustatzen " + (it.pl ? "zaizkit." : "zait.")) : (" Ez, ez " + (it.pl ? "zaizkit" : "zait") + " gustatzen.");
      if (la && it.pl) le = ly ? " Yes, I like them." : " No, I don't like them.";
      return { jp: it.jp + "が" + kw.jp + "です" + (q ? "か" : "") + "。" + lj, rom: cap(it.rom + " ga " + kw.rom + " desu" + (q ? " ka?" : ".")) + lr,
        en: (q ? "Do you " + kw.en + " " + it.en + "?" : "I " + kw.en + " " + it.en + ".") + le,
        eu: cap(it.eu + kw.eu) + (q ? "?" : ".") + lu };
    } else if (kind === "dem") {
      var dm = bal(DEM, "dm:"), da = bal(DEMADJ), a = ADJ[da.a], dd = deg();
      jp = dm.jp + "は" + dd.jp + a.jp + "です"; rom = dm.rom + " wa " + dd.rom + a.rom + " desu";
      return { jp: jp + (q ? "か" : "") + "。", rom: cap(rom + (q ? " ka?" : ".")),
        en: q ? "Is " + dm.en + " " + dd.en + a.en + "?" : cap(dm.en) + " is " + dd.en + a.en + ".",
        eu: cap(dm.eu + " " + dd.eu + a.eu + (q ? " al da?" : " da.")) };
    } else if (kind === "thisis") {
      var tn = bal(NOUN.filter(function (n) { return !n.person; }).concat(AUTO_THIS), ""), tdm = bal(DEM, "dm:");
      var tans = q && Math.random() < 0.5, tyes = Math.random() < 0.5;
      var tEn = tn.auto ? art(tn.en) : (tn.mass ? tn.en : art(tn.en)), tEu = tn.auto ? tn.eu : tn.eu + " bat";
      var tj = !tans ? "" : tyes ? "はい、" + tn.jp + "です。" : "いいえ、" + tn.jp + "じゃないです。";
      var tr = !tans ? "" : tyes ? " Hai, " + tn.rom + " desu." : " Iie, " + tn.rom + " janai desu.";
      var te = !tans ? "" : tyes ? " Yes, it is " + tEn + "." : " No, it is not " + tEn + ".";
      var tu = !tans ? "" : tyes ? " Bai, " + tEu + " da." : " Ez, ez da " + tEu + ".";
      return { jp: tdm.jp + "は" + tn.jp + "です" + (q ? "か" : "") + "。" + tj, rom: cap(tdm.rom + " wa " + tn.rom + " desu" + (q ? " ka?" : ".")) + tr,
        en: (q ? "Is " + tdm.en + " " + tEn + "?" : cap(tdm.en) + " is " + tEn + ".") + te,
        eu: cap(tdm.eu + " " + tEu + (q ? " al da?" : " da.")) + tu };
    } else { /* noun: this shop is new */
      var pr2 = bal(PAIRS), n = pr2.n, a2 = ADJ[pr2.a], dn = bal(DEMN, "dn:"), dg2 = deg();
      jp = dn.jp + n.jp + "は" + dg2.jp + a2.jp + "です"; rom = dn.rom + " " + n.rom + " wa " + dg2.rom + a2.rom + " desu";
      var thing = dn.en + " " + n.en + dn.enx;
      return { jp: jp + (q ? "か" : "") + "。", rom: cap(rom + (q ? " ka?" : ".")),
        en: q ? "Is " + thing + " " + dg2.en + a2.en + "?" : cap(thing) + " is " + dg2.en + a2.en + ".",
        eu: cap(n.eu + " " + dn.eu + " " + dg2.eu + a2.eu + (q ? " al da?" : " da.")) };
    }
    if (ng && /ます$/.test(jp) && !/毎|よく|いつも|時々/.test(jp)) {
      var mm = /^(.*) (dut|ditut|naiz)$/.exec(euS.replace(/^\s+/, ""));
      if (mm) {
        return { jp: jp.replace(/ます$/, "ません") + "。", rom: cap(rom.replace(/masu$/, "masen") + "."),
          en: "I don't " + enS + ".", eu: cap("ez " + mm[2] + " " + mm[1]) + "." };
      }
    }
    return { jp: jp + (q ? "か" : "") + "。", rom: cap(rom + (q ? " ka?" : ".")),
      en: q ? "Do you " + enS + "?" : "I " + enS + ".",
      eu: cap(euS) + (q ? "?" : ".") };
  }

  var gjp = document.getElementById("gen-jp"), grom = document.getElementById("gen-rom"), gtr = document.getElementById("gen-tr");
  var gdir = document.getElementById("gen-dir"), btnTr = document.getElementById("gen-tr-b");
  function applyMode() {
    var rev = gdir.value === "mj"; /* mj: read the translation, try to say it in Japanese */
    gjp.hidden = rev; gtr.hidden = !rev; grom.hidden = true;
    btnTr.textContent = btnTr.getAttribute(rev ? "data-jp" : "data-tr");
  }
  function newSentence() {
    var s = make(Math.random() < 0.3);
    gjp.innerHTML = R(s.jp); grom.textContent = s.rom; gtr.textContent = eu ? s.eu : s.en;
    applyMode();
  }
  document.getElementById("gen-new").addEventListener("click", newSentence);
  document.getElementById("gen-rom-b").addEventListener("click", function () { grom.hidden = !grom.hidden; });
  btnTr.addEventListener("click", function () {
    if (gdir.value === "mj") gjp.hidden = !gjp.hidden; else gtr.hidden = !gtr.hidden;
  });
  gdir.addEventListener("change", applyMode);
  newSentence();

  /* ---------- conversations: short dialogues built with the same fair picker as the sentences ---------- */
  var IADJ = { "new": 1, old: 1, exp: 1, cheap: 1, big: 1, small: 1, white: 1, black: 1, blue: 1, tasty: 1, fun: 1, hard: 1, wide: 1, kind: 1, fast: 1, light: 1, good: 1, sweet: 1, far: 1, near: 1 };
  function neg(a) { if (a.rom === "ii") return { jp: "よくない", rom: "yokunai" }; return { jp: a.jp.replace(/い$/, "くない"), rom: a.rom.replace(/i$/, "kunai") }; }
  function ln(w, jp, rom, en, eu) { return { w: w, jp: jp, rom: rom, en: en, eu: eu }; }
  function rj(arr) { return arr.map(cap).join(" "); }
  function find(list, rom) { for (var i = 0; i < list.length; i++) if (list[i].rom === rom) return list[i]; return null; }
  var CITEMS = [];
  PRICE_IT.forEach(function (p) {
    var w = find(WANT, p.rom), n = find(NOUN, p.rom);
    if (!w || !n) return;
    var al = n.adj.filter(function (a) { return IADJ[a]; });
    if (al.length) CITEMS.push({ ks: [p.rom, "kaimasu"], p: p, w: w, n: n, al: al });
  });
  var CFOOD = FOOD.filter(function (x) { var n = find(NOUN, x.rom); return n && n.adj.indexOf("tasty") >= 0; });
  var CPLACE = PLACE.filter(function (x) { var n = find(NOUN, x.rom); return n && n.adj.length && find(LOCN, x.rom); });
  var SEASONS = WHEN.filter(function (x) { return /^(haru|natsu|aki|fuyu)$/.test(x.k); });
  var CWEEK = WHEN.filter(function (x) { return !/^(haru|natsu|aki|fuyu)$/.test(x.k); });
  var CKINDS = { shop: 3, meet: 2, lunch: 2, ask: 2, sport: 2, weather: 2, cafe: 2, day: 1, plan: 2, there: 1, open: 1 };
  var cbag = [], clast = "";
  function nextConv() {
    if (!cbag.length) { Object.keys(CKINDS).forEach(function (k) { for (var i = 0; i < CKINDS[k]; i++) cbag.push(k); }); shuffle(cbag); }
    var i = cbag.length - 1;
    if (cbag[i] === clast) { for (var j = 0; j < i; j++) if (cbag[j] !== clast) { var t = cbag[j]; cbag[j] = cbag[i]; cbag[i] = t; break; } }
    clast = cbag.pop(); return clast;
  }
  function conv() {
    var kind = nextConv(), A = "A", B = "B", yes = Math.random() < 0.6;
    var yenN = function (pr) { used["en"] = (used["en"] || 0) + 1; return pr; };
    if (kind === "shop") {
      var se = bal(SEASONS), pl = bal(CPLACE), ci = bal(CITEMS), fq = bal(FREQ), pr = yenN(bal(PRICES)), ad = ADJ[bal(ci.al.map(function (a) { return { k: ADJ[a].rom, a: a }; })).a], ng = neg(ad), dd = bal(DEG);
      used["doko"] = (used["doko"] || 0) + 1; used["kaimasu"] = (used["kaimasu"] || 0) + 1; used["ikimasu"] = (used["ikimasu"] || 0) + 1;
      var it = ci.n, w = ci.w;
      return [
        ln(A, se.jp + "どこへ{行|い}きますか。", se.rom + " doko e ikimasu ka?", "Where do you go " + se.en + "?", cap(se.eu) + " nora joaten zara?"),
        ln(B, fq.jp + pl.jp + "へ{行|い}きます。" + w.jp + "も{買|か}います。", rj([fq.rom + pl.rom + " e ikimasu.", w.rom + " mo kaimasu."]),
          "I " + fq.pre + (pl.home ? "go home" : "go to " + pl.en) + fq.suf + ". I also buy " + w.en + ".",
          cap(fq.eu + " " + pl.eu + " joaten naiz. " + w.eu + " ere erosten dut.")),
        ln(A, ci.p.jp + "はいくらですか。", ci.p.rom + " wa ikura desu ka?", "How much is " + (it.mass ? "" : "the ") + it.en + "?", "Zenbat balio du " + ci.p.eu + "?"),
        ln(B, pr.jp + "{円|えん}です。", pr.rom + " en desu.", "It is " + pr.n + " yen.", pr.n + " yen balio du."),
        ln(A, "その" + it.jp + "は" + ad.jp + "ですか。", "Sono " + it.rom + " wa " + ad.rom + " desu ka?", "Is that " + it.en + " " + ad.en + "?", cap(it.eu) + " hori " + ad.eu + " al da?"),
        yes ? ln(B, "はい、" + dd.jp + ad.jp + "です。", "Hai, " + dd.rom + ad.rom + " desu.", "Yes, it is " + dd.en + ad.en + ".", "Bai, " + dd.eu + ad.eu + " da.")
            : ln(B, "いいえ、" + ng.jp + "です。", "Iie, " + ng.rom + " desu.", "No, it is not " + ad.en + ".", "Ez, ez da " + ad.eu + ".")
      ];
    }
    if (kind === "there") {
      var cth = bal(THERE), ctp = bal(cth.at.map(function (r) { return { k: r, a: AT[r] }; })).a, cpl2 = !!cth.pl;
      used["ni"] = (used["ni"] || 0) + 1; used["sumimasen"] = (used["sumimasen"] || 0) + 1; used["arigatō"] = (used["arigatō"] || 0) + 1;
      used[yes ? "arimasu" : "arimasen"] = (used[yes ? "arimasu" : "arimasen"] || 0) + 1;
      return [
        ln(A, "すみません。" + ctp.jp.replace(/で$/, "に") + cth.jp + "がありますか。", rj(["sumimasen.", ctp.rom.replace(/ de$/, " ni") + " " + cth.rom + " ga arimasu ka?"]),
          "Excuse me. " + (cpl2 ? "Are there " + cth.en : "Is there " + art(cth.en)) + " " + ctp.en + "?", "Barkatu. " + cap(ctp.eu) + " " + cth.eu + " al " + (cpl2 ? "daude?" : "dago?")),
        yes ? ln(B, "はい、あります。", "Hai, arimasu.", "Yes, there " + (cpl2 ? "are." : "is."), "Bai, " + (cpl2 ? "badaude." : "badago."))
            : ln(B, "いいえ、ありません。", "Iie, arimasen.", "No, there " + (cpl2 ? "aren't." : "isn't."), "Ez, ez dago."),
        ln(A, yes ? "ありがとう。" : "そうですか。ありがとう。", yes ? "Arigatō." : "Sō desu ka. Arigatō.", yes ? "Thank you." : "I see. Thank you.", yes ? "Eskerrik asko." : "Ah, ulertzen dut. Eskerrik asko.")
      ];
    }
    if (kind === "open") {
      var cop = bal(OPENP), coh = bal(HRS);
      used["akimasu"] = (used["akimasu"] || 0) + 1; used["ni"] = (used["ni"] || 0) + 1; used["nanji"] = (used["nanji"] || 0) + 1; used["sumimasen"] = (used["sumimasen"] || 0) + 1; used["arigatō"] = (used["arigatō"] || 0) + 1;
      return [
        ln(A, "すみません。" + cop.jp + "は{何時|なんじ}に{開|あ}きますか。", rj(["sumimasen.", cop.rom + " wa nanji ni akimasu ka?"]), "Excuse me. What time does " + cop.en + " open?", "Barkatu. Zer ordutan irekitzen da " + cop.eu + "?"),
        ln(B, coh.jp + "に{開|あ}きます。", cap(coh.rom) + " ni akimasu.", "It opens at " + coh.en + ".", cap(coh.euAt) + " irekitzen da."),
        ln(A, "そうですか。ありがとう。", "Sō desu ka. Arigatō.", "I see. Thank you.", "Ah, ulertzen dut. Eskerrik asko.")
      ];
    }
    if (kind === "meet") {
      var j1 = bal(JOBS), j2 = bal(JOBS), nt = bal(NAT), same = j1.rom === j2.rom;
      used["hajimemashite"] = (used["hajimemashite"] || 0) + 1;
      return [
        ln(A, "はじめまして。{私|わたし}は" + j1.jp + "です。", rj(["hajimemashite.", "watashi wa " + j1.rom + " desu."]), "Nice to meet you. I am " + art(j1.en) + ".", "Plazer handia. " + cap(j1.eu) + " naiz."),
        ln(B, "はじめまして。{私|わたし}" + (same ? "も" : "は") + j2.jp + "です。あなたは" + nt.jp + "ですか。", rj(["hajimemashite.", "watashi " + (same ? "mo " : "wa ") + j2.rom + " desu.", "anata wa " + nt.rom + " desu ka?"]),
          "Nice to meet you. I am " + (same ? "also " : "") + art(j2.en) + ". Are you " + nt.en + "?", "Plazer handia. " + (same ? "Ni ere " + j2.eu + " naiz. " : cap(j2.eu) + " naiz. ") + cap(nt.eu) + " al zara?"),
        yes ? ln(A, "はい、" + nt.jp + "です。", "Hai, " + nt.rom + " desu.", "Yes, I am " + nt.en + ".", "Bai, " + nt.eu + " naiz.")
            : ln(A, "いいえ、" + nt.jp + "じゃないです。", "Iie, " + nt.rom + " janai desu.", "No, I am not " + nt.en + ".", "Ez, ez naiz " + nt.eu + ".")
      ];
    }
    if (kind === "lunch") {
      var hr = bal(HRS), fd = bal(CFOOD), dg = bal(DEG), pf = fd.pl, an = ADJ.tasty;
      used["hirugohan"] = (used["hirugohan"] || 0) + 1; used["tabemasu"] = (used["tabemasu"] || 0) + 1;
      return [
        ln(A, "{今|いま}、{何時|なんじ}ですか。", "Ima, nanji desu ka?", "What time is it now?", "Zer ordu da orain?"),
        ln(B, "{今|いま}、" + hr.jp + "です。", "Ima, " + hr.rom + " desu.", "It is " + hr.en + " o'clock now.", "Orain, " + hr.euIs.charAt(0).toLowerCase() + hr.euIs.slice(1) + "."),
        ln(A, "{昼|ひる}ご{飯|はん}に、" + fd.jp + "を{食|た}べますか。", "Hirugohan ni, " + fd.rom + " o tabemasu ka?", "Do you eat " + fd.en + " for lunch?", "Bazkaltzeko " + fd.eu + " jaten " + (pf ? "al dituzu?" : "al duzu?")),
        ln(B, "はい、" + fd.jp + "を{食|た}べます。", "Hai, " + fd.rom + " o tabemasu.", "Yes, I eat " + fd.en + ".", "Bai, " + fd.eu + " jaten " + (pf ? "ditut." : "dut.")),
        ln(A, fd.jp + "はおいしいですか。", cap(fd.rom) + " wa oishii desu ka?", "Is " + (pf ? "" : "the ") + fd.en + " delicious?", cap(fd.eu) + (pf ? " goxoak al dira?" : " goxoa al da?")),
        ln(B, "はい、" + dg.jp + "おいしいです。", "Hai, " + dg.rom + "oishii desu.", "Yes, it is " + dg.en + "delicious.", "Bai, " + dg.eu + "goxoa da.")
      ];
    }
    if (kind === "ask") {
      var lp = bal(LOCN), lw = bal(LOCW), et = Math.random() < 0.4;
      if (et) used["ēto"] = (used["ēto"] || 0) + 1;
      used["doko"] = (used["doko"] || 0) + 1; used["sumimasen"] = (used["sumimasen"] || 0) + 1; used["arigatō"] = (used["arigatō"] || 0) + 1;
      return [
        ln(A, "すみません。" + lp.jp + "はどこですか。", rj(["sumimasen.", lp.rom + " wa doko desu ka?"]), "Excuse me. Where is " + lp.en + "?", "Barkatu. Non dago " + lp.eu + "?"),
        (et ? ln(B, "ええと、" + lp.jp + "は" + lw.jp + "です。", "Ēto, " + lp.rom + " wa " + lw.rom + " desu.", "Um… " + lp.en + " is " + lw.en + ".", "Ea… " + lp.eu + " " + lw.eu + " dago.") : ln(B, lp.jp + "は" + lw.jp + "です。", cap(lp.rom) + " wa " + lw.rom + " desu.", cap(lp.en) + " is " + lw.en + ".", cap(lp.eu) + " " + lw.eu + " dago.")),
        ln(A, "ありがとう。", "Arigatō.", "Thank you.", "Eskerrik asko.")
      ];
    }
    if (kind === "sport") {
      var wk = bal(CWEEK), sp = bal(SPORT), lk = find(LIKE, sp.rom);
      used["nani"] = (used["nani"] || 0) + 1; used["shimasu"] = (used["shimasu"] || 0) + 1; used["suki"] = (used["suki"] || 0) + 1;
      var rows = [
        ln(A, wk.jp + "{何|なに}をしますか。", wk.rom + " nani o shimasu ka?", "What do you do " + wk.en + "?", cap(wk.eu) + " zer egiten duzu?"),
        ln(B, sp.jp + "をします。", cap(sp.rom) + " o shimasu.", "I " + sp.en + ".", cap(sp.eu) + " dut."),
        ln(A, lk.jp + "が{好|す}きですか。", cap(lk.rom) + " ga suki desu ka?", "Do you like " + lk.en + "?", cap(lk.eu) + " gustatzen al " + (lk.pl ? "zaizkizu?" : "zaizu?"))
      ];
      if (yes) { rows.push(ln(B, "はい、{好|す}きです。", "Hai, suki desu.", lk.pl ? "Yes, I like them." : "Yes, I like it.", "Bai, gustatzen " + (lk.pl ? "zaizkit." : "zait."))); rows.push(ln(A, "{私|わたし}も{好|す}きです。", "Watashi mo suki desu.", "I like it too.", "Niri ere gustatzen zait.")); }
      else rows.push(ln(B, "いいえ、{好|す}きじゃないです。", "Iie, suki janai desu.", lk.pl ? "No, I don't like them." : "No, I don't like it.", "Ez, ez " + (lk.pl ? "zaizkit" : "zait") + " gustatzen."));
      return rows;
    }
    if (kind === "weather") {
      var wa = bal(WADJ), ot = bal(WADJ.filter(function (x) { return x.k !== wa.k; })), ss = bal(WSUBJ.filter(function (x) { return x.f === 2; })), dg2 = bal(DEG), sa = ss.adj.length ? WADJ[ss.adj[0]] : wa;
      used["kyō"] = (used["kyō"] || 0) + 1; used["ne"] = (used["ne"] || 0) + 1;
      return [
        ln(A, "{今日|きょう}は" + wa.jp + "ですか。", "Kyō wa " + wa.rom + " desu ka?", "Is it " + wa.en + " today?", "Gaur " + wa.e1 + " al dago?"),
        yes ? ln(B, "はい、" + dg2.jp + wa.jp + "です。", "Hai, " + dg2.rom + wa.rom + " desu.", "Yes, it is " + dg2.en + wa.en + ".", "Bai, " + dg2.eu + wa.e1 + " dago.")
            : ln(B, "いいえ、" + ot.jp + "です。", "Iie, " + ot.rom + " desu.", "No, it is " + ot.en + ".", "Ez, " + ot.e1 + " dago."),
        ln(A, ss.jp + sa.jp + "ですね。", cap(ss.rom) + " " + sa.rom + " desu ne.", ss.S + " is " + sa.en + ", isn't it?", ss.eu + " " + sa.e2 + " da, ezta?"),
        ln(B, "はい、そうです。", "Hai, sō desu.", "Yes, that is right.", "Bai, hala da.")
      ];
    }
    if (kind === "cafe") {
      var dr = bal(DRINK.concat(FOOD)), p3 = yenN(bal(PRICES)), ja = Math.random() < 0.4;
      if (ja) used["jā"] = (used["jā"] || 0) + 1;
      used["kudasai"] = (used["kudasai"] || 0) + 1; used["sumimasen"] = (used["sumimasen"] || 0) + 1; used["arigatō"] = (used["arigatō"] || 0) + 1;
      return [
        ln(A, "すみません。", "Sumimasen.", "Excuse me.", "Barkatu."),
        ln(B, "はい。", "Hai.", "Yes?", "Bai."),
        (ja ? ln(A, "じゃあ、" + dr.jp + "をください。", "Jā, " + dr.rom + " o kudasai.", "Well then, " + dr.en + ", please.", "Beno orduan, " + dr.eu + ", mesedez.") : ln(A, dr.jp + "をください。", cap(dr.rom) + " o kudasai.", cap(dr.en) + ", please.", cap(dr.eu) + ", mesedez.")),
        ln(B, "はい、" + p3.jp + "{円|えん}です。", "Hai, " + p3.rom + " en desu.", "Sure. It is " + p3.n + " yen.", "Bai, " + p3.n + " yen da."),
        ln(A, "ありがとう。", "Arigatō.", "Thank you.", "Eskerrik asko.")
      ];
    }
    if (kind === "day") {
      var dy = bal([{ k: "doyōbi", jp: "{土曜日|どようび}", rom: "doyōbi", en: "Saturday", eu: "larunbata" }, { k: "nichiyōbi", jp: "{日曜日|にちようび}", rom: "nichiyōbi", en: "Sunday", eu: "igandea" }]);
      used["kyō"] = (used["kyō"] || 0) + 1; used["yasumi"] = (used["yasumi"] || 0) + 1;
      return [
        ln(A, "{今日|きょう}は{何曜日|なんようび}ですか。", "Kyō wa nan’yōbi desu ka?", "What day is it today?", "Gaur zer egun da?"),
        ln(B, "{今日|きょう}は" + dy.jp + "です。", "Kyō wa " + dy.rom + " desu.", "Today is " + dy.en + ".", "Gaur " + dy.eu + " da."),
        ln(A, dy.jp + "は{休|やす}みですか。", cap(dy.rom) + " wa yasumi desu ka?", "Is " + dy.en + " a day off?", cap(dy.eu) + " jaieguna al da?"),
        yes ? ln(B, "はい、{休|やす}みです。", "Hai, yasumi desu.", "Yes, it is a day off.", "Bai, jaieguna da.") : ln(B, "いいえ、{休|やす}みじゃないです。", "Iie, yasumi janai desu.", "No, it is not a day off.", "Ez, ez da jaieguna.")
      ];
    }
    /* plan: holiday */
    var pw = bal(WITH), pp = bal(CPLACE), pn = find(NOUN, pp.rom), lo = find(LOCN, pp.rom), pa = ADJ[bal(pn.adj.map(function (a) { return { k: ADJ[a].rom, a: a }; })).a], dg3 = bal(DEG);
    var rw = bal([{ k: "raishū", jp: "{来週|らいしゅう}", rom: "raishū", en: "next week", eu: "datorren astean" }, { k: "shūmatsu", jp: "{週末|しゅうまつ}", rom: "shūmatsu", en: "the weekend", eu: "asteburuan" }]);
    used["yasumi"] = (used["yasumi"] || 0) + 1; used["doko"] = (used["doko"] || 0) + 1; used["ikimasu"] = (used["ikimasu"] || 0) + 1;
    return [
      ln(A, rw.jp + "は{休|やす}みですか。", cap(rw.rom) + " wa yasumi desu ka?", rw.k === "raishū" ? "Are you off next week?" : "Are you off at the weekend?", cap(rw.eu) + " libre al zaude?"),
      ln(B, "はい、{休|やす}みです。", "Hai, yasumi desu.", "Yes, I am off.", "Bai, libre nago."),
      ln(A, "{休|やす}みに、どこへ{行|い}きますか。", "Yasumi ni, doko e ikimasu ka?", "Where do you go on your days off?", "Oporretan nora joaten zara?"),
      ln(B, pw.jp + pp.jp + "へ{行|い}きます。", (pw.rom ? pw.rom + " " : "") + pp.rom + " e ikimasu.", "I go to " + pp.en + (pw.en ? " " + pw.en : "") + ".", cap((pw.eu ? pw.eu + " " : "") + pp.eu + " joaten naiz.")),
      ln(A, lo.jp + "は" + dg3.jp + pa.jp + "ですか。", cap(lo.rom) + " wa " + dg3.rom + pa.rom + " desu ka?", "Is " + lo.en + " " + dg3.en + pa.en + "?", cap(lo.eu) + " " + dg3.eu + pa.eu + " al da?"),
      ln(B, "はい、" + pa.jp + "です。", "Hai, " + pa.rom + " desu.", "Yes, it is " + pa.en + ".", "Bai, " + pa.eu + " da.")
    ];
  }

  var cjp = document.getElementById("conv-jp"), crom = document.getElementById("conv-rom"), ctr = document.getElementById("conv-tr");
  if (cjp) {
    var cdir = document.getElementById("conv-dir"), cbtn = document.getElementById("conv-tr-b");
    var cur = [];
    function cApply() {
      var rev = cdir.value === "mj";
      cjp.hidden = rev; ctr.hidden = !rev; crom.hidden = true;
      cbtn.textContent = cbtn.getAttribute(rev ? "data-jp" : "data-tr");
    }
    function cFill(box, f, html) {
      box.innerHTML = "";
      cur.forEach(function (l) {
        var d = document.createElement("div"); d.className = "cv-l";
        var b = document.createElement("b"); b.textContent = l.w; d.appendChild(b);
        var s = document.createElement("span"); if (html) s.innerHTML = f(l); else s.textContent = f(l); d.appendChild(s);
        box.appendChild(d);
      });
    }
    function newConv() {
      cur = conv();
      cFill(cjp, function (l) { return R(l.jp); }, true);
      cFill(crom, function (l) { return l.rom; });
      cFill(ctr, function (l) { return eu ? l.eu : l.en; });
      cApply();
    }
    document.getElementById("conv-new").addEventListener("click", newConv);
    document.getElementById("conv-rom-b").addEventListener("click", function () { crom.hidden = !crom.hidden; });
    cbtn.addEventListener("click", function () { if (cdir.value === "mj") cjp.hidden = !cjp.hidden; else ctr.hidden = !ctr.hidden; });
    cdir.addEventListener("change", cApply);
    root.jpConv = function () { return conv(); }; /* only read by the tests */
    newConv();
  }

  /* ---------- test: questions from everything he has studied (words, kanji, kana, particles) ---------- */
  var qz = document.getElementById("quiz");
  if (qz) {
    var L = function (en, eus) { return eu ? eus : en; };
    var CATS = [{ k: "words", t: L("Words", "Hitzak") }, { k: "kanji", t: L("Kanji", "Kanjiak") }, { k: "kana", t: L("Kana", "Kanak") }, { k: "part", t: L("Particles", "Partikulak") }];
    function sample(arr, n, not) { var a = shuffle(arr.filter(function (x) { return not ? not(x) : true; })); return a.slice(0, n); }
    function plainText(h) { var d = document.createElement("div"); d.innerHTML = h; [].forEach.call(d.querySelectorAll("rt"), function (x) { x.remove(); }); return d.textContent; }
    function mkOpts(right, wrong, html) { /* right: one value; wrong: three distinct values */
      var o = [{ v: right, ok: true, html: html }].concat(wrong.map(function (w) { return { v: w, ok: false, html: html }; }));
      return shuffle(o);
    }
    var WP = ROWS.filter(function (r) { return r.label && plainText(r.jp).indexOf("〜") < 0; });
    function qWord(r) {
      var same = WP.filter(function (x) { return x.rom !== r.rom && x.label !== r.label; }), near = same.filter(function (x) { return x.cat === r.cat; });
      var pool = near.length >= 3 ? near : same, seen = {}, wr = [];
      shuffle(pool.slice()).forEach(function (x) { if (wr.length < 3 && !seen[x.label]) { seen[x.label] = 1; wr.push(x); } });
      if (Math.random() < 0.5) return { cat: "words", prompt: r.jp, ph: true, q: L("What does this mean?", "Zer esan nahi du honek?"), opts: mkOpts(r.label, wr.map(function (x) { return x.label; })), a: r.label, note: r.rom };
      var sj = {}; wr = wr.filter(function (x) { return !sj[x.jp] && x.jp !== r.jp && (sj[x.jp] = 1); });
      if (wr.length < 3) return qWord(r);
      return { cat: "words", prompt: r.label, q: L("How do you say it?", "Nola esaten da?"), opts: mkOpts(r.jp, wr.map(function (x) { return x.jp; }), true), a: r.jp, ah: true, note: r.rom };
    }
    function rds(s) { return s.split(", ").map(function (x) { return x.replace(/\s*\(.*$/, ""); }).filter(function (x) { return /^[ぁ-ゖー]+$/.test(x); }); }
    var KR = {}; KANJI.forEach(function (k) { KR[k.k] = rds(k.kun).concat(rds(k.on)); });
    function qKanji(k) {
      var me = function (x) { return eu ? x.eu : x.en; }, t = Math.floor(Math.random() * 3), others = KANJI.filter(function (x) { return x.k !== k.k; });
      if (t === 0) {
        var w = sample(others, 3, function (x) { return me(x) !== me(k); });
        return { cat: "kanji", prompt: k.k, big: true, q: L("What does this kanji mean?", "Zer esan nahi du kanji honek?"), opts: mkOpts(me(k), w.map(me)), a: me(k), note: k.kun + " · " + k.on };
      }
      if (t === 1) {
        var mine = KR[k.k], r = pick(mine), pool = [];
        KANJI.forEach(function (x) { KR[x.k].forEach(function (y) { if (mine.indexOf(y) < 0 && pool.indexOf(y) < 0) pool.push(y); }); });
        return { cat: "kanji", prompt: k.k, big: true, q: L("Which one is a reading of this kanji?", "Zein da kanji honen irakurketa bat?"), opts: mkOpts(r, sample(pool, 3), false), a: r, note: k.kun + " · " + k.on };
      }
      var w2 = sample(others, 3, function (x) { return me(x) !== me(k); });
      return { cat: "kanji", prompt: me(k), q: L("Which kanji is this?", "Zein da kanji hau?"), opts: mkOpts(k.k, w2.map(function (x) { return x.k; }), false), a: k.k, big: false, optBig: true, note: k.kun + " · " + k.on };
    }
    var KA = [];
    ["hira", "kata"].forEach(function (sc) { ["", "-dk", "-cb"].forEach(function (sf) {
      var g = document.getElementById("kana-" + sc + sf); if (!g) return;
      [].forEach.call(g.querySelectorAll(".c:not(.gap)"), function (c) { var j = c.querySelector(".j"), r = c.querySelector(".r"); if (j && r && j.textContent.trim()) KA.push({ sc: sc, j: j.textContent.trim(), r: r.textContent.trim() }); });
    }); });
    function qKana(c) {
      var nm = c.sc === "hira" ? L("hiragana", "hiragana") : L("katakana", "katakana"), same = KA.filter(function (x) { return x.sc === c.sc && x.r !== c.r; }), us2 = {};
      if (Math.random() < 0.5) {
        var us = {}, w = shuffle(KA.filter(function (x) { return x.r !== c.r; })).filter(function (x) { return !us[x.r] && (us[x.r] = 1); }).slice(0, 3).map(function (x) { return x.r; });
        return { cat: "kana", prompt: c.j, big: true, q: L("Which sound is this " + nm + " character?", "Zein soinu du " + nm + " karaktere honek?"), opts: mkOpts(c.r, w), a: c.r, note: "" };
      }
      return { cat: "kana", prompt: c.r, q: L("Which " + nm + " character is this sound?", "Zein " + nm + " karaktere da soinu hau?"), opts: mkOpts(c.j, shuffle(same).filter(function (x) { return !(us2[x.r]) && (us2[x.r] = 1); }).slice(0, 3).map(function (x) { return x.j; }), false), a: c.j, optBig: true, note: "" };
    }
    var PT = ["は", "が", "を", "に", "へ", "で", "と", "も", "か"], BL = "<span class=\"blank\">　</span>";
    var DEPS = [["{公園|こうえん}", "{走|はし}ります", "I run in the park.", "Parkean korrika egiten dut."], ["プール", "{泳|およ}ぎます", "I swim at the pool.", "Igerilekuan igeri egiten dut."],
      ["{地下鉄|ちかてつ}", "{行|い}きます", "I go by subway.", "Metroz joaten naiz."], ["{電車|でんしゃ}", "{行|い}きます", "I go by train.", "Trenez joaten naiz."], ["{車|くるま}", "{行|い}きます", "I go by car.", "Autoz joaten naiz."], ["{家|いえ}", "{食|た}べます", "I eat at home.", "Etxean jaten dut."]];
    var PK = ["wo", "he", "de", "ga", "wa", "mo", "to", "ni", "ka"], pbag = [];
    function qPart() {
      if (!pbag.length) pbag = shuffle(PK.slice());
      var kd = pbag.pop(), ans, jp, en, eus, bad;
      if (kd === "wo") {
        var t = Math.floor(Math.random() * 3), it = t === 0 ? pick(DRINK) : t === 1 ? pick(FOOD) : pick(READ);
        ans = "を"; jp = it.jp + "§" + (t === 0 ? "{飲|の}みます" : t === 1 ? "{食|た}べます" : "{読|よ}みます");
        en = "I " + (t === 0 ? "drink " : t === 1 ? "eat " : "read ") + it.en + "."; eus = cap(it.eu) + " " + (t === 0 ? "edaten " : t === 1 ? "jaten " : "irakurtzen ") + (it.pl ? "ditut." : "dut.");
      } else if (kd === "he") {
        var p = pick(PLACE); ans = "へ"; jp = p.jp + "§{行|い}きます"; en = p.home ? "I go home." : "I go to " + p.en + "."; eus = cap(p.eu) + " joaten naiz.";
      } else if (kd === "de") { var d = pick(DEPS); ans = "で"; jp = d[0] + "§" + d[1]; en = d[2]; eus = d[3]; }
      else if (kd === "ga") {
        var l = pick(LIKE), w = Math.random() < 0.7; ans = "が";
        jp = w ? l.jp + "§{好|す}きです" : "§" + "";
        if (!w) { var wn = pick(WANT); jp = wn.jp + "§{欲|ほ}しいです"; en = "I want " + wn.en + "."; eus = cap(wn.eu) + " nahi " + (wn.pl ? "ditut." : "dut."); }
        else { en = "I like " + l.en + "."; eus = cap(l.eu) + " gustatzen " + (l.pl ? "zaizkit." : "zait."); }
      } else if (kd === "wa") {
        ans = "は"; if (Math.random() < 0.5) { jp = "これ§いくらですか"; en = "How much is this?"; eus = "Zenbat balio du honek?"; } else { var jb = pick(JOBS); jp = "{私|わたし}§" + jb.jp + "です"; en = "I am a " + jb.en + "."; eus = cap(jb.eu) + " naiz."; }
      } else if (kd === "mo") { var jb2 = pick(JOBS); ans = "も"; jp = "{私|わたし}§" + jb2.jp + "です"; en = "I am a " + jb2.en + ", too."; eus = "Ni ere " + jb2.eu + " naiz."; }
      else if (kd === "to") {
        var ws = WITH.filter(function (x) { return x.jp && !x.alone; }), wi = pick(ws), pl = pick(PLACE); ans = "と";
        jp = wi.jp.replace(/と$/, "§") + pl.jp + "へ{行|い}きます"; en = (pl.home ? "I go home " : "I go to " + pl.en + " ") + wi.en + "."; eus = cap(wi.eu) + " " + pl.eu + " joaten naiz.";
      } else if (kd === "ni") {
        var wh = pick(WHEN.filter(function (x) { return /に$/.test(x.jp); })), pl2 = pick(PLACE); ans = "に";
        jp = wh.jp.replace(/に$/, "§") + pl2.jp + "へ{行|い}きます"; en = (pl2.home ? "I go home " : "I go to " + pl2.en + " ") + wh.en + "."; eus = cap(wh.eu) + " " + pl2.eu + " joaten naiz.";
      } else { var dr = pick(DRINK); ans = "か"; jp = dr.jp + "を{飲|の}みます§"; en = "Do you drink " + dr.en + "?"; eus = cap(dr.eu) + " edaten al duzu?"; }
      bad = shuffle(["を", "が", "で", "へ", "は", "も"].filter(function (x) { return x !== ans && !(ans === "に" && x === "へ") && !(ans === "へ" && x === "に") && !(ans === "は" && x === "も") && !(ans === "も" && x === "は") && !(ans === "が" && x === "は"); })).slice(0, 3);
      return { cat: "part", prompt: R(jp).replace("§", BL), ph: true, q: L("Which particle goes in the blank?", "Zein partikula doa hutsunean?"), hint: eu ? eus : en, opts: mkOpts(ans, bad), a: ans, note: "" };
    }
    var KOPTS = { words: function () { return qWord(pick(WP)); }, kanji: function () { return qKanji(pick(KANJI)); }, kana: function () { return qKana(pick(KA)); }, part: qPart };
    function build(scope, n) {
      var qs = [], seen = {}, tries = 0;
      while (qs.length < n && tries++ < n * 40) {
        var c = scope[qs.length % scope.length], q = KOPTS[c](), key = c + "|" + plainText(String(q.prompt)) + "|" + q.q;
        if (seen[key]) continue; seen[key] = 1; qs.push(q);
      }
      return shuffle(qs);
    }
    root.jpQuiz = function (scope, n) { return build(scope, n); }; /* only read by the tests */

    var qState = { scope: ["words", "kanji", "kana", "part"], n: 20 };
    function clear() { qz.innerHTML = ""; }
    function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
    function showSetup(last) {
      clear();
      if (last) qz.appendChild(last);
      var bar = el("div", "fc-bar q-set");
      CATS.forEach(function (c) {
        var lb = el("label"), cb = document.createElement("input"); cb.type = "checkbox"; cb.checked = qState.scope.indexOf(c.k) > -1;
        cb.addEventListener("change", function () { qState.scope = CATS.map(function (x) { return x.k; }).filter(function (k) { var i = qz.querySelector("input[data-k=" + k + "]"); return i && i.checked; }); st.disabled = !qState.scope.length; });
        cb.setAttribute("data-k", c.k); lb.appendChild(cb); lb.appendChild(document.createTextNode(" " + c.t)); bar.appendChild(lb);
      });
      var nl = el("label"); nl.appendChild(document.createTextNode(L("Questions", "Galderak") + " ")); var sel = document.createElement("select");
      [10, 20, 30, 50].forEach(function (v) { var o = el("option", "", v); o.value = v; if (v === qState.n) o.selected = true; sel.appendChild(o); });
      sel.addEventListener("change", function () { qState.n = +sel.value; }); nl.appendChild(sel); bar.appendChild(nl); qz.appendChild(bar);
      var b2 = el("div", "fc-bar"), st = el("button", "kana-toggle", L("Start test", "Hasi proba")); st.type = "button";
      st.addEventListener("click", function () { startTest(); }); b2.appendChild(st); qz.appendChild(b2);
    }
    var run = null;
    function startTest() { run = { qs: build(qState.scope, qState.n), i: 0, score: 0, by: {}, wrong: [] }; CATS.forEach(function (c) { run.by[c.k] = [0, 0]; }); showQ(); }
    function optNode(o, q) { var b = el("button", "qo" + (q.optBig ? " big" : "")); b.type = "button"; if (o.html) b.innerHTML = o.v; else b.textContent = o.v; return b; }
    function showQ() {
      clear(); var q = run.qs[run.i];
      qz.appendChild(el("div", "q-prog", (run.i + 1) + " / " + run.qs.length + " · " + CATS.filter(function (c) { return c.k === q.cat; })[0].t));
      qz.appendChild(el("div", "q-ask", q.q));
      var pr = el("div", "q-prompt" + (q.big ? " big" : "")); pr.setAttribute("lang", q.cat === "words" && !q.ph ? (eu ? "eu" : "en") : "ja");
      if (q.ph || q.cat === "part") pr.innerHTML = q.prompt; else pr.textContent = q.prompt; qz.appendChild(pr);
      if (q.hint) qz.appendChild(el("div", "q-hint", q.hint));
      var og = el("div", "q-opts"), fb = el("div", "q-fb"), nx = el("button", "kana-toggle", run.i + 1 < run.qs.length ? L("Next", "Hurrengoa") : L("See result", "Ikusi emaitza")); nx.type = "button"; nx.hidden = true;
      og.setAttribute("lang", "ja");
      q.opts.forEach(function (o) {
        var b = optNode(o, q); if (!o.html && (q.cat === "words" && q.ph || q.cat === "part" && false)) b.setAttribute("lang", eu ? "eu" : "en");
        if (q.cat === "words" && q.ph || q.cat === "kana" && q.prompt.length && /[a-z]/i.test(q.opts[0].v) || (q.cat === "kanji" && !q.optBig && q.opts[0].v.length > 1 && /[a-z]/i.test(q.opts[0].v))) b.setAttribute("lang", eu ? "eu" : "en");
        b.addEventListener("click", function () {
          if (og.getAttribute("data-done")) return; og.setAttribute("data-done", "1");
          [].forEach.call(og.children, function (c, i) { c.disabled = true; if (q.opts[i].ok) c.classList.add("good"); });
          b.classList.add(o.ok ? "good" : "bad");
          run.by[q.cat][1]++;
          if (o.ok) { run.score++; run.by[q.cat][0]++; fb.textContent = "✓ " + (q.note ? q.note : ""); } else { run.wrong.push(q); fb.textContent = "✗ " + (q.note ? q.note : ""); }
          nx.hidden = false; nx.focus();
        });
        og.appendChild(b);
      });
      qz.appendChild(og); qz.appendChild(fb);
      var bar = el("div", "fc-bar"); nx.addEventListener("click", function () { run.i++; if (run.i < run.qs.length) showQ(); else showResult(); }); bar.appendChild(nx); qz.appendChild(bar);
    }
    function showResult() {
      clear(); var pct = Math.round(run.score * 100 / run.qs.length);
      qz.appendChild(el("div", "q-score", run.score + " / " + run.qs.length + " (" + pct + "%)"));
      var ul = el("ul", "q-by");
      CATS.forEach(function (c) { var v = run.by[c.k]; if (!v[1]) return; var li = el("li"); li.appendChild(el("span", "", c.t)); var bar = el("span", "q-bar"), f = el("span", "q-barf"); f.style.width = Math.round(v[0] * 100 / v[1]) + "%"; bar.appendChild(f); li.appendChild(bar); li.appendChild(el("span", "", v[0] + " / " + v[1])); ul.appendChild(li); });
      qz.appendChild(ul);
      if (run.wrong.length) {
        qz.appendChild(el("div", "q-ask", L("To review", "Berrikusteko")));
        var wl = el("ul", "q-wrong"); wl.setAttribute("lang", "ja");
        run.wrong.forEach(function (q) { var li = el("li"), a = el("span", "q-wp"); if (q.ph || q.cat === "part") a.innerHTML = q.prompt; else a.textContent = q.prompt; li.appendChild(a); li.appendChild(document.createTextNode(" → ")); var b = el("b"); if (q.ah) b.innerHTML = q.a; else b.textContent = q.a; li.appendChild(b); wl.appendChild(li); });
        qz.appendChild(wl);
      }
      var bar2 = el("div", "fc-bar"), again = el("button", "kana-toggle", L("New test", "Proba berria")); again.type = "button"; again.addEventListener("click", function () { showSetup(); }); bar2.appendChild(again); qz.appendChild(bar2);
    }
    showSetup();
  }

  /* Progress: my own word count comes from the vocabulary tables */
  var prog = document.getElementById("progress");
  if (prog) {
    var nw = document.querySelectorAll("#vocabulary tbody tr[data-cat]").length, nk = KANJI.length; /* kanji he knows: the cards above */
    [].forEach.call(prog.querySelectorAll(".bars[data-kind]"), function (ul) {
      var k = ul.getAttribute("data-kind"), v = k === "w" ? nw : nk, mx = +ul.getAttribute("data-max");
      ul.querySelector(".me .bv").textContent = v;
      ul.querySelector(".me .bf").style.width = Math.max(0.6, v * 100 / mx) + "%";
    });
    [].forEach.call(prog.querySelectorAll(".tonf li[data-kind]"), function (li) {
      var ul = li.parentNode, w = li.getAttribute("data-kind") === "w", v = w ? nw : nk, r = +ul.getAttribute(w ? "data-n5w" : "data-n5k");
      li.querySelector(".bf").style.width = Math.max(0.6, v * 100 / r) + "%";
      li.querySelector(".bv").textContent = v + " / " + r + " \u00b7 " + Math.min(100, Math.round(v * 100 / r)) + "%";
    });
    var lv = nw >= 800 && nk >= 100 ? "N5" : prog.getAttribute("data-lv");
    document.getElementById("lvl-sum").innerHTML = prog.getAttribute("data-sum").replace("{lv}", lv).replace("{cefr}", nw >= 800 && nk >= 100 ? "A1" : prog.getAttribute("data-cefr")).replace("{w}", nw).replace("{k}", nk);
  }

  /* Reader: colours the words that are in my lists (all in the browser, nothing is saved or sent) */
  var rdIn = document.getElementById("rd-in");
  if (rdIn) {
    var rdOut = document.getElementById("rd-out"), rdStat = document.getElementById("rd-stat"), rdBox = document.getElementById("reader");
    var CJK = /[㐀-鿿]/, KANA = /[぀-ヿ]/;
    var forms = [], seenForm = {};
    function plainOf(cell) { var c = cell.cloneNode(true); [].forEach.call(c.querySelectorAll("rt"), function (x) { x.remove(); }); return c.textContent.replace(/[〜~\s]/g, ""); }
    function add(plain, html, tip) {
      if (!plain || (plain.length === 1 && !CJK.test(plain))) return;
      forms.push({ f: plain, html: html, tip: tip });
      /* text copied from this page carries the furigana after each kanji (好すき, お茶ちゃ): also accept the forms with their readings */
      var tmp = document.createElement("span"); tmp.innerHTML = html;
      [false, true].forEach(function (short) {
        var s = "";
        [].forEach.call(tmp.childNodes, function (nd) {
          if (nd.nodeType === 3) { s += nd.textContent; return; }
          var rt = nd.querySelector ? nd.querySelector("rt") : null;
          if (!rt) { s += nd.textContent; return; }
          var base = "", r = rt.textContent;
          [].forEach.call(nd.childNodes, function (c) { if (c !== rt) base += c.textContent; });
          if (short) { /* the kana that the base and the reading share at the start and end are not repeated */
            var a = 0, z = 0;
            while (a < base.length && a < r.length && base.charAt(a) === r.charAt(a) && KANA.test(base.charAt(a))) a++;
            while (z < base.length - a && z < r.length - a && base.charAt(base.length - 1 - z) === r.charAt(r.length - 1 - z) && KANA.test(base.charAt(base.length - 1 - z))) z++;
            r = r.slice(a, r.length - z);
          }
          s += base + r;
        });
        s = s.replace(/[〜~\s]/g, "");
        if (s !== plain && !seenForm[s]) { seenForm[s] = 1; forms.push({ f: s, html: html, tip: tip }); }
      });
    }
    var rowSel = "#vocabulary tbody tr, #numbers tbody tr, #basics table.vocab:not(.ex):not(.fam):not(.parts) tbody tr, #basics table.qw tbody tr";
    [].forEach.call(document.querySelectorAll(rowSel), function (tr) {
      var jp = tr.querySelector(".jp"), rom = tr.querySelector(".rom");
      if (!jp || !rom) return;
      var meanEl = tr.querySelector(".mean"), mean = meanEl ? meanEl.textContent : tr.children[0].textContent;
      var plain = plainOf(jp), tip = rom.textContent + " · " + mean;
      if (plain.indexOf("・") > -1) { plain.split("・").forEach(function (w) { add(w, w, tip); }); return; }
      add(plain, jp.innerHTML, tip);
      var cat = tr.getAttribute("data-cat"), noteEl = tr.querySelector(".note");
      var isV = cat === "verbs", isA = cat === "adj" && noteEl && /^i-adj/.test(noteEl.textContent);
      if (isV && tr.getAttribute("data-dict")) { /* polite form in the table: also recognise its stem and the plain (dictionary) form */
        var pst = plain.replace(/ます$/, "");
        if (pst !== plain && (CJK.test(pst) || pst.length > 1)) {
          var pc = jp.cloneNode(true), pw = document.createTreeWalker(pc, NodeFilter.SHOW_TEXT), pl = null, pn;
          while ((pn = pw.nextNode())) { if (!pn.parentNode.closest("rt")) pl = pn; }
          if (pl && /ます$/.test(pl.textContent)) { pl.textContent = pl.textContent.replace(/ます$/, ""); add(pst, pc.innerHTML, plain + " — " + tip); }
        }
        var dc = jp.cloneNode(true), dw = document.createTreeWalker(dc, NodeFilter.SHOW_TEXT), dl = null, dn;
        while ((dn = dw.nextNode())) { if (!dn.parentNode.closest("rt")) dl = dn; }
        var dk = tr.getAttribute("data-dict");
        if (dl) {
          dl.textContent = dk;
          var base = plainOf(dc);
          add(base, dc.innerHTML, base + " — " + tip);
          var dstem = base.slice(0, -1);
          if (base.length > 1 && (CJK.test(dstem) || dstem.length > 1)) {
            var sc = dc.cloneNode(true), sw = document.createTreeWalker(sc, NodeFilter.SHOW_TEXT), sl = null, sn;
            while ((sn = sw.nextNode())) { if (!sn.parentNode.closest("rt")) sl = sn; }
            if (sl && sl.textContent.length > 0) { sl.textContent = sl.textContent.slice(0, -1); add(dstem, sc.innerHTML, base + " — " + tip); }
          }
        }
        return;
      }
      if ((isV || isA) && plain.length > 1 && KANA.test(plain.charAt(plain.length - 1))) {
        var stem = plain.slice(0, -1);
        if (CJK.test(stem) || stem.length > 1) {
          var c = jp.cloneNode(true), w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT), last = null, n;
          while ((n = w.nextNode())) { if (!n.parentNode.closest("rt")) last = n; }
          if (last && last.textContent.length > 0) { last.textContent = last.textContent.slice(0, -1); add(stem, c.innerHTML, plain + " — " + tip); }
        }
      }
    });
    /* grammar he already knows: particles and endings (only lit up right after another recognised word, or after kanji / katakana) */
    var GRAM = [
      ["は", "wa", "topic marker (what we talk about)", "gai-marka (hizketagaia)"],
      ["が", "ga", "subject marker (also with 好き and 欲しい)", "subjektu-marka (好き eta 欲しい-rekin ere)"],
      ["を", "o", "object marker (what the action is done to)", "objektu-marka (ekintzaren gaia)"],
      ["に", "ni", "at, in, to (time and place)", "-an, -ra (ordua eta lekua)"],
      ["へ", "e", "to, towards (destination)", "-ra (norabidea)"],
      ["で", "de", "by, at, with (means or place of an action)", "-z, -n (bitartekoa edo ekintzaren lekua)"],
      ["と", "to", "with; and", "-rekin; eta"],
      ["の", "no", "of, 's", "-ren"],
      ["か", "ka", "question marker", "galdera-marka"],
      ["です", "desu", "is, am, are (polite)", "da, naiz, zara (adeitsua)"],
      ["ます", "masu", "polite verb ending", "aditz-amaiera adeitsua"],
      ["じゃないです", "janai desu", "is not (polite)", "ez da (adeitsua)"],
      ["ではありません", "dewa arimasen", "is not (more formal)", "ez da (formalagoa)"],
      ["くないです", "kunai desu", "is not (i-adjective, polite)", "ez da (i-adjektiboa, adeitsua)"],
      ["ないです", "nai desu", "is not (よくないです = is not good)", "ez da (よくないです = ez da ona)"],
      ["ません", "masen", "not (polite verb ending)", "ez (aditzaren amaiera adeitsua)"],
      ["はい", "hai", "yes", "bai"],
      ["いいえ", "iie", "no", "ez"],
      ["も", "mo", "also, too", "ere"],
      ["ね", "ne", "isn't it? (asks for agreement)", "ezta? (adostasuna eskatzen du)"],
      ["そうです", "sō desu", "that is right", "hala da"],
      ["そうですか", "sō desu ka", "is that so? / I see", "benetan? / ulertzen dut"],
      ["しません", "shimasen", "does not do (polite)", "ez du egiten (adeitsua)"]
    ];
    var FREE = { "はい": 1, "いいえ": 1, "そうです": 1, "そうですか": 1 };
    GRAM.forEach(function (g) { forms.push({ f: g[0], html: g[0], tip: g[1] + " · " + (eu ? g[3] : g[2]), gram: !FREE[g[0]], alone: !!FREE[g[0]] }); });
    /* words that appear in the sentences and conversations but have no row of their own */
    [["何", "<ruby>何<rt>なに</rt></ruby>", "nani · what", "nani · zer"], ["何", "<ruby>何<rt>なん</rt></ruby>", "nan · what", "nan · zer"],
     ["日本人", "<ruby>日本人<rt>にほんじん</rt></ruby>", "nihonjin · Japanese person", "nihonjin · japoniarra"],
     ["アメリカ人", "アメリカ<ruby>人<rt>じん</rt></ruby>", "amerikajin · American person", "amerikajin · estatubatuarra"],
     ["日本", "<ruby>日本<rt>にほん</rt></ruby>", "nihon · Japan", "nihon · Japonia"], ["アメリカ", "アメリカ", "amerika · America (USA)", "amerika · Amerika (AEB)"]
    ].forEach(function (x) { add(x[0], x[1], eu ? x[3] : x[2]); });
    forms.sort(function (a, b) { return b.f.length - a.f.length; });
    var NUMK = "一二三四五六七八九十百千万円時分半";
    function lone(t, i, f) { /* a single kanji inside a longer kanji word is not a match (numbers with 円, 時, 分 are fine: 八十円) */
      if (f.length !== 1 || !CJK.test(f)) return false;
      var a = t.charAt(i - 1), b = t.charAt(i + 1), num = NUMK.indexOf(f) > -1;
      return (i > 0 && CJK.test(a) && !(num && NUMK.indexOf(a) > -1)) || (CJK.test(b) && !(num && NUMK.indexOf(b) > -1));
    }
    var KATA = /[゠-ヿ]/;
    function render() {
      var t = rdIn.value, i = 0, buf = "", count = 0, seen = {}, lastEnd = -1;
      rdOut.textContent = "";
      function flush() { if (buf) { rdOut.appendChild(document.createTextNode(buf)); buf = ""; } }
      while (i < t.length) {
        var hit = null;
        for (var k = 0; k < forms.length; k++) {
          var fk = forms[k];
          if (t.substr(i, fk.f.length) !== fk.f || lone(t, i, fk.f)) continue;
          if (fk.alone && (/[぀-ヿ㐀-鿿]/.test(t.charAt(i - 1)) || /[぀-ヿ㐀-鿿]/.test(t.charAt(i + fk.f.length)))) continue;
          if (fk.gram && !(i === lastEnd || (i > 0 && (CJK.test(t.charAt(i - 1)) || KATA.test(t.charAt(i - 1)))))) continue;
          hit = fk; break;
        }
        if (hit) {
          flush();
          var sp = document.createElement("span");
          sp.className = "kw"; sp.tabIndex = 0; sp.setAttribute("data-tip", hit.tip); sp.innerHTML = hit.html;
          rdOut.appendChild(sp); count++; seen[hit.f] = 1; i += hit.f.length; lastEnd = i;
        } else { buf += t.charAt(i); i++; }
      }
      flush();
      rdStat.textContent = t ? rdBox.getAttribute("data-stat").replace("{n}", count).replace("{d}", Object.keys(seen).length) : "";
    }
    rdIn.addEventListener("input", render);
    document.getElementById("rd-clear").addEventListener("click", function () { rdIn.value = ""; render(); rdIn.focus(); });
  }
})();
