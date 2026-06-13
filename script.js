/* ============================================================
   注音小學堂 - script.js
   主程式邏輯（模組化架構）
   作者：注音小學堂開發團隊
   架構說明：可擴充為國語/英文/數學學習平台
   ============================================================ */

'use strict';

/* ============================================================
   【資料層】注音符號完整資料庫
   ============================================================ */
const ZHUYIN_DATA = {
  // 聲母（21個）
  consonants: [
    { char:'ㄅ', name:'ㄅ（玻）', roman:'b',  tip:'雙唇輕合，然後用氣衝開，不震動聲帶。', mouth:'雙唇閉合→爆破', examples:['爸爸🧑','包子🥟','白兔🐰'], category:'consonant' },
    { char:'ㄆ', name:'ㄆ（坡）', roman:'p',  tip:'雙唇閉合，帶強烈氣流爆破，不震動聲帶。', mouth:'雙唇閉合→強氣', examples:['葡萄🍇','蘋果🍎','瓶子🍶'], category:'consonant' },
    { char:'ㄇ', name:'ㄇ（摸）', roman:'m',  tip:'雙唇閉合，氣流從鼻子出來，震動聲帶。', mouth:'雙唇閉合→鼻音', examples:['貓咪🐱','蘑菇🍄','媽媽👩'], category:'consonant' },
    { char:'ㄈ', name:'ㄈ（佛）', roman:'f',  tip:'上齒輕咬下唇，氣流摩擦而出。', mouth:'上齒咬下唇→摩擦', examples:['飛機✈️','風箏🪁','蜂蜜🍯'], category:'consonant' },
    { char:'ㄉ', name:'ㄉ（得）', roman:'d',  tip:'舌尖抵上齒背，爆破後離開，不震動聲帶。', mouth:'舌尖上抵→爆破', examples:['弟弟👦','蛋糕🎂','燈籠🏮'], category:'consonant' },
    { char:'ㄊ', name:'ㄊ（特）', roman:'t',  tip:'舌尖抵上齒，帶氣流爆破，不震動聲帶。', mouth:'舌尖上抵→強氣', examples:['太陽☀️','兔子🐰','糖果🍬'], category:'consonant' },
    { char:'ㄋ', name:'ㄋ（訥）', roman:'n',  tip:'舌尖抵上齒背，氣流從鼻子出來，震動聲帶。', mouth:'舌尖上抵→鼻音', examples:['牛牛🐄','鳥巢🪺','奶奶👵'], category:'consonant' },
    { char:'ㄌ', name:'ㄌ（勒）', roman:'l',  tip:'舌尖抵上齒背，氣流從舌側流出，震動聲帶。', mouth:'舌尖上抵→側音', examples:['老虎🐯','梨子🍐','龍蝦🦞'], category:'consonant' },
    { char:'ㄍ', name:'ㄍ（哥）', roman:'g',  tip:'舌根抵軟顎爆破，不震動聲帶。', mouth:'舌根軟顎→爆破', examples:['哥哥🧑','狗狗🐶','西瓜🍉'], category:'consonant' },
    { char:'ㄎ', name:'ㄎ（科）', roman:'k',  tip:'舌根抵軟顎，帶氣流爆破，不震動聲帶。', mouth:'舌根軟顎→強氣', examples:['恐龍🦕','蝌蚪🐸','看書📚'], category:'consonant' },
    { char:'ㄏ', name:'ㄏ（喝）', roman:'h',  tip:'舌根靠近軟顎，氣流摩擦而出。', mouth:'舌根靠軟顎→摩擦', examples:['河馬🦛','蝴蝶🦋','花朵🌸'], category:'consonant' },
    { char:'ㄐ', name:'ㄐ（基）', roman:'j',  tip:'舌面前部抵硬顎前部，不帶氣流。', mouth:'舌面前抵→摩擦', examples:['雞蛋🥚','橘子🍊','積木🧱'], category:'consonant' },
    { char:'ㄑ', name:'ㄑ（欺）', roman:'q',  tip:'舌面前部靠近硬顎，帶強氣流。', mouth:'舌面前靠→強摩擦', examples:['球球⚽','鉛筆✏️','蜻蜓🦗'], category:'consonant' },
    { char:'ㄒ', name:'ㄒ（希）', roman:'x',  tip:'舌面前部靠近硬顎，氣流輕輕摩擦出來。', mouth:'舌面前靠→輕摩擦', examples:['西瓜🍉','小熊🐻','星星⭐'], category:'consonant' },
    { char:'ㄓ', name:'ㄓ（知）', roman:'zh', tip:'舌尖翹起抵硬顎前，爆破後摩擦，不帶氣。', mouth:'翹舌尖→爆擦', examples:['蜘蛛🕷️','豬豬🐷','竹子🎋'], category:'consonant' },
    { char:'ㄔ', name:'ㄔ（嗤）', roman:'ch', tip:'舌尖翹起抵硬顎前，帶強氣流爆擦。', mouth:'翹舌尖→強爆擦', examples:['車子🚗','草莓🍓','翅膀🐦'], category:'consonant' },
    { char:'ㄕ', name:'ㄕ（詩）', roman:'sh', tip:'舌尖翹起靠近硬顎前，輕輕摩擦。', mouth:'翹舌尖→輕摩擦', examples:['獅子🦁','手指👈','書包🎒'], category:'consonant' },
    { char:'ㄖ', name:'ㄖ（日）', roman:'r',  tip:'舌尖翹起靠近硬顎，震動聲帶摩擦。', mouth:'翹舌尖→震聲摩擦', examples:['日記📔','熱狗🌭','肉包🥙'], category:'consonant' },
    { char:'ㄗ', name:'ㄗ（資）', roman:'z',  tip:'舌尖抵上齒背，爆破後摩擦，不帶氣。', mouth:'舌尖齒背→爆擦', examples:['蚱蜢🦗','自行車🚲','紫色💜'], category:'consonant' },
    { char:'ㄘ', name:'ㄘ（雌）', roman:'c',  tip:'舌尖抵上齒背，帶強氣爆擦。', mouth:'舌尖齒背→強爆擦', examples:['蔥花🌿','彩虹🌈','草地🌿'], category:'consonant' },
    { char:'ㄙ', name:'ㄙ（絲）', roman:'s',  tip:'舌尖靠近上齒背，氣流從縫隙摩擦出來。', mouth:'舌尖齒縫→輕摩擦', examples:['蜗牛🐌','沙灘🏖️','松鼠🐿️'], category:'consonant' },
  ],

  // 介音（3個）
  medials: [
    { char:'ㄧ', name:'ㄧ（衣）', roman:'i', tip:'嘴巴展開微笑，舌頭平放，發出「一」的音。', mouth:'展唇→舌平', examples:['衣服👕','椅子🪑','魚魚🐟'], category:'medial' },
    { char:'ㄨ', name:'ㄨ（烏）', roman:'u', tip:'嘴唇噘起成圓形，發出「嗚」的音。', mouth:'圓唇→舌後', examples:['烏鴉🐦','屋子🏠','蜈蚣🐛'], category:'medial' },
    { char:'ㄩ', name:'ㄩ（迂）', roman:'ü', tip:'嘴唇噘圓，舌頭向前，發出「迂」的音。', mouth:'圓唇前舌→混合', examples:['魚缸🐠','雨傘☔','玉米🌽'], category:'medial' },
  ],

  // 韻母（13個）
  vowels: [
    { char:'ㄚ', name:'ㄚ（啊）', roman:'a',  tip:'嘴巴張大，舌頭放低，發出響亮的「啊」聲。', mouth:'大張嘴→舌低', examples:['啊！😲','阿嬤👵','鴨子🦆'], category:'vowel' },
    { char:'ㄛ', name:'ㄛ（喔）', roman:'o',  tip:'嘴唇稍圓，舌頭後縮，發出「喔」的圓音。', mouth:'圓唇→舌後縮', examples:['喔！😮','波浪🌊','螺絲🔩'], category:'vowel' },
    { char:'ㄜ', name:'ㄜ（鵝）', roman:'e',  tip:'嘴唇稍開，舌頭放中間，發出「鵝」的音。', mouth:'半開唇→舌中', examples:['鵝鵝🦢','河邊🏞️','惡魔😈'], category:'vowel' },
    { char:'ㄝ', name:'ㄝ（誒）', roman:'ê',  tip:'嘴唇稍開展，舌頭放中前，發出「誒」的音。', mouth:'展唇→舌中前', examples:['誒！😄','耶！🙌','椰子🥥'], category:'vowel' },
    { char:'ㄞ', name:'ㄞ（哀）', roman:'ai', tip:'從「ㄚ」滑向「ㄧ」，嘴巴由大變小。', mouth:'大張→展唇滑音', examples:['愛心❤️','蟹蟹🦀','賽跑🏃'], category:'vowel' },
    { char:'ㄟ', name:'ㄟ（欸）', roman:'ei', tip:'從「ㄝ」滑向「ㄧ」，嘴巴由半開變展。', mouth:'半開→展唇滑音', examples:['欸！😏','賠錢💰','飛鳥🐦'], category:'vowel' },
    { char:'ㄠ', name:'ㄠ（熬）', roman:'ao', tip:'從「ㄚ」滑向「ㄨ」，嘴巴由大變圓。', mouth:'大張→圓唇滑音', examples:['貓咪🐱','草莓🍓','老鼠🐭'], category:'vowel' },
    { char:'ㄡ', name:'ㄡ（歐）', roman:'ou', tip:'從「ㄛ」滑向「ㄨ」，嘴巴由圓變更圓。', mouth:'圓唇→更圓滑音', examples:['歐洲🌍','手套🧤','狗狗🐶'], category:'vowel' },
    { char:'ㄢ', name:'ㄢ（安）', roman:'an', tip:'從「ㄚ」滑到「ㄋ」，以鼻音結尾。', mouth:'大張→鼻音結尾', examples:['安全🔒','盤子🍽️','藍色💙'], category:'vowel' },
    { char:'ㄣ', name:'ㄣ（恩）', roman:'en', tip:'從中開口滑到舌尖鼻音，以「ㄋ」鼻音結尾。', mouth:'中開→前鼻音', examples:['恩情💝','笨蛋🥚','人字✌️'], category:'vowel' },
    { char:'ㄤ', name:'ㄤ（昂）', roman:'ang',tip:'從「ㄚ」滑到後鼻音「ㄥ」。', mouth:'大張→後鼻音', examples:['糖果🍬','螃蟹🦀','芒果🥭'], category:'vowel' },
    { char:'ㄥ', name:'ㄥ（鞥）', roman:'eng',tip:'舌根抵軟顎，發出後鼻音「ㄥ」。', mouth:'舌根後→後鼻音', examples:['風箏🪁','燈泡💡','鶯歌🎵'], category:'vowel' },
    { char:'ㄦ', name:'ㄦ（兒）', roman:'er', tip:'舌尖翹起，發出兒化音「兒」。', mouth:'翹舌尖→捲舌', examples:['耳朵👂','兒子👦','二胡🎻'], category:'vowel' },
  ]
};

// 所有注音符號合併陣列
const ALL_ZHUYIN = [
  ...ZHUYIN_DATA.consonants,
  ...ZHUYIN_DATA.medials,
  ...ZHUYIN_DATA.vowels
];

/* ============================================================
   AI拼音機 - 常用拼音結果資料庫
   ============================================================ */
const PINYIN_RESULTS = {
  'ㄅㄧㄢ': { char:'邊', emoji:'↔️' },
  'ㄅㄧㄣ': { char:'賓', emoji:'🎩' },
  'ㄅㄨ':   { char:'布', emoji:'🧵' },
  'ㄅㄚ':   { char:'八', emoji:'8️⃣' },
  'ㄅㄛ':   { char:'波', emoji:'🌊' },
  'ㄅㄞ':   { char:'白', emoji:'⬜' },
  'ㄆㄧㄣ': { char:'拼', emoji:'🧩' },
  'ㄆㄧㄠ': { char:'漂', emoji:'🌊' },
  'ㄆㄧ':   { char:'皮', emoji:'🫧' },
  'ㄆㄨ':   { char:'鋪', emoji:'🛏️' },
  'ㄇㄧㄠ': { char:'喵', emoji:'🐱' },
  'ㄇㄧ':   { char:'米', emoji:'🍚' },
  'ㄇㄚ':   { char:'媽', emoji:'👩' },
  'ㄇㄛ':   { char:'摸', emoji:'🤚' },
  'ㄇㄠ':   { char:'貓', emoji:'🐱' },
  'ㄇㄢ':   { char:'慢', emoji:'🐢' },
  'ㄈㄥ':   { char:'風', emoji:'💨' },
  'ㄈㄟ':   { char:'飛', emoji:'✈️' },
  'ㄈㄨ':   { char:'福', emoji:'🧧' },
  'ㄈㄚ':   { char:'發', emoji:'💰' },
  'ㄉㄧ':   { char:'弟', emoji:'👦' },
  'ㄉㄨ':   { char:'讀', emoji:'📖' },
  'ㄉㄚ':   { char:'大', emoji:'🔎' },
  'ㄉㄠ':   { char:'刀', emoji:'🔪' },
  'ㄉㄧㄝ': { char:'爹', emoji:'👨' },
  'ㄊㄧ':   { char:'踢', emoji:'⚽' },
  'ㄊㄨ':   { char:'兔', emoji:'🐰' },
  'ㄊㄠ':   { char:'桃', emoji:'🍑' },
  'ㄋㄧ':   { char:'你', emoji:'👉' },
  'ㄋㄚ':   { char:'拿', emoji:'🤲' },
  'ㄋㄧㄠ': { char:'鳥', emoji:'🐦' },
  'ㄌㄧ':   { char:'梨', emoji:'🍐' },
  'ㄌㄠ':   { char:'老', emoji:'👴' },
  'ㄌㄨ':   { char:'路', emoji:'🛤️' },
  'ㄌㄩ':   { char:'綠', emoji:'💚' },
  'ㄍㄨ':   { char:'鼓', emoji:'🥁' },
  'ㄍㄠ':   { char:'高', emoji:'🏔️' },
  'ㄍㄨㄚ': { char:'瓜', emoji:'🍉' },
  'ㄎㄜ':   { char:'可', emoji:'✅' },
  'ㄎㄨ':   { char:'哭', emoji:'😢' },
  'ㄏㄨ':   { char:'虎', emoji:'🐯' },
  'ㄏㄠ':   { char:'好', emoji:'👍' },
  'ㄏㄨㄚ': { char:'花', emoji:'🌸' },
  'ㄐㄧ':   { char:'雞', emoji:'🐔' },
  'ㄐㄩ':   { char:'句', emoji:'📝' },
  'ㄐㄧㄢ': { char:'劍', emoji:'⚔️' },
  'ㄑㄧ':   { char:'七', emoji:'7️⃣' },
  'ㄑㄩ':   { char:'去', emoji:'🚶' },
  'ㄒㄧ':   { char:'西', emoji:'🌅' },
  'ㄒㄩ':   { char:'需', emoji:'📋' },
  'ㄓㄨ':   { char:'豬', emoji:'🐷' },
  'ㄓㄤ':   { char:'長', emoji:'📏' },
  'ㄔㄜ':   { char:'車', emoji:'🚗' },
  'ㄔㄥ':   { char:'城', emoji:'🏰' },
  'ㄕㄨ':   { char:'書', emoji:'📚' },
  'ㄕㄣ':   { char:'身', emoji:'🧍' },
  'ㄖㄨ':   { char:'如', emoji:'✨' },
  'ㄗㄨ':   { char:'組', emoji:'👥' },
  'ㄗㄟ':   { char:'賊', emoji:'🕵️' },
  'ㄘㄠ':   { char:'草', emoji:'🌿' },
  'ㄙㄨ':   { char:'速', emoji:'⚡' },
  'ㄙㄤ':   { char:'桑', emoji:'🍃' },
};

/* ============================================================
   【工具函式】
   ============================================================ */
const Utils = {
  /** 播放注音發音（使用瀏覽器 SpeechSynthesis API） */
  speak(text, rate = 0.8) {
    if (!('speechSynthesis' in window)) {
      App.showToast('⚠️ 您的瀏覽器不支援語音功能');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'zh-TW';
    utter.rate = rate;
    utter.pitch = 1.2;
    // 嘗試使用中文聲音
    const voices = window.speechSynthesis.getVoices();
    const zhVoice = voices.find(v => v.lang.startsWith('zh'));
    if (zhVoice) utter.voice = zhVoice;
    window.speechSynthesis.speak(utter);
  },

  /** 隨機取陣列元素 */
  random(arr) { return arr[Math.floor(Math.random() * arr.length)]; },

  /** 陣列洗牌 */
  shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  /** 格式化時間（秒→分:秒） */
  formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}分${s.toString().padStart(2,'0')}秒`;
  }
};

/* ============================================================
   【儲存層】LocalStorage 封裝
   ============================================================ */
const Store = {
  KEY: 'zhuyin_data_v1',

  /** 讀取全部資料 */
  load() {
    try {
      return JSON.parse(localStorage.getItem(this.KEY)) || this.defaults();
    } catch { return this.defaults(); }
  },

  /** 儲存全部資料 */
  save(data) {
    localStorage.setItem(this.KEY, JSON.stringify(data));
  },

  /** 預設資料結構 */
  defaults() {
    return {
      score: 0,
      todayDate: '',
      todayTime: 0,          // 今日學習秒數
      totalPractice: 0,      // 總練習次數
      totalCorrect: 0,       // 答對次數
      totalAnswered: 0,      // 總答題次數
      lastLogin: '',
      loginStreak: 0,
      questProgress: 0,      // 已完成關卡數（0~6）
      badges: [],            // 已獲得徽章
      leaderboard: [],       // 排行榜紀錄
      bestScores: { match: 0, memory: 0, quiz: 0 }
    };
  },

  /** 增加分數 */
  addScore(n) {
    const d = this.load();
    d.score += n;
    this.save(d);
    document.getElementById('totalScore').textContent = d.score;
    FX.showStars(n);
    Badges.check(d);
    return d.score;
  },

  /** 更新今日時間 */
  addTime(sec) {
    const d = this.load();
    const today = new Date().toDateString();
    if (d.todayDate !== today) { d.todayDate = today; d.todayTime = 0; }
    d.todayTime += sec;
    this.save(d);
  },

  /** 記錄答題 */
  recordAnswer(correct) {
    const d = this.load();
    d.totalAnswered++;
    if (correct) d.totalCorrect++;
    d.totalPractice++;
    this.save(d);
  }
};

/* ============================================================
   【特效層】動畫特效
   ============================================================ */
const FX = {
  /** 彩帶爆炸 */
  confetti(count = 80) {
    const container = document.getElementById('confetti-container');
    container.innerHTML = '';
    const colors = ['#FF6B9D','#FFD93D','#6BCB77','#4ECDC4','#A78BFA','#FF8C42'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.cssText = `
        left: ${Math.random() * 100}%;
        background: ${Utils.random(colors)};
        animation-duration: ${1.5 + Math.random() * 2}s;
        animation-delay: ${Math.random() * .8}s;
        transform: rotate(${Math.random() * 360}deg);
        border-radius: ${Math.random() > .5 ? '50%' : '2px'};
        width: ${8 + Math.random() * 8}px;
        height: ${8 + Math.random() * 8}px;
      `;
      container.appendChild(el);
    }
    setTimeout(() => { container.innerHTML = ''; }, 3500);
  },

  /** 星星飛出動畫 */
  showStars(points) {
    if (points <= 0) return;
    const container = document.getElementById('star-container');
    for (let i = 0; i < Math.min(points / 10, 5); i++) {
      const el = document.createElement('div');
      el.className = 'star-piece';
      el.textContent = '⭐';
      el.style.cssText = `
        left: ${30 + Math.random() * 40}%;
        top: ${40 + Math.random() * 20}%;
        animation-delay: ${i * .15}s;
      `;
      container.appendChild(el);
    }
    setTimeout(() => { container.innerHTML = ''; }, 2000);
  },

  /** 正確答題特效 */
  correct(el) {
    el.style.animation = 'pulse .4s ease';
    setTimeout(() => { el.style.animation = ''; }, 500);
  }
};

/* ============================================================
   【成就系統】徽章
   ============================================================ */
const BADGES_DEF = [
  { id:'beginner',   name:'注音新手',   icon:'🥉', desc:'學習第一個注音', cond: d => d.totalPractice >= 1 },
  { id:'learner',    name:'拼音高手',   icon:'🥈', desc:'累積分數100以上', cond: d => d.score >= 100 },
  { id:'master',     name:'注音大師',   icon:'🥇', desc:'累積分數500以上', cond: d => d.score >= 500 },
  { id:'king',       name:'拼音王者',   icon:'👑', desc:'累積分數1000以上',cond: d => d.score >= 1000 },
  { id:'questhero',  name:'闖關英雄',   icon:'🏆', desc:'完成全部六關',    cond: d => d.questProgress >= 6 },
  { id:'daily',      name:'每日勤學',   icon:'📅', desc:'連續登入3天',     cond: d => d.loginStreak >= 3 },
];

const Badges = {
  check(data) {
    const newBadges = [];
    for (const b of BADGES_DEF) {
      if (!data.badges.includes(b.id) && b.cond(data)) {
        data.badges.push(b.id);
        newBadges.push(b);
      }
    }
    if (newBadges.length) {
      Store.save(data);
      newBadges.forEach(b => {
        App.showToast(`🏅 解鎖成就：${b.icon} ${b.name}！`);
        FX.confetti(40);
      });
    }
    this.render();
  },

  render() {
    const data = Store.load();
    const container = document.getElementById('badge-display');
    if (!container) return;
    container.innerHTML = '';
    BADGES_DEF.forEach(b => {
      const el = document.createElement('div');
      el.className = 'badge-item' + (data.badges.includes(b.id) ? '' : ' badge-locked');
      el.innerHTML = `<span class="badge-icon">${b.icon}</span><span class="badge-name">${b.name}</span>`;
      el.title = b.desc;
      container.appendChild(el);
    });
  }
};

/* ============================================================
   【App核心】頁面導覽與初始化
   ============================================================ */
const App = {
  currentPage: 'home',
  pageHistory: [],
  startTime: Date.now(),

  /** 初始化 */
  init() {
    this.checkDailyLogin();
    this.loadScore();
    this.registerSW();
    Badges.render();
    Learn.init();
    Combine.init();
    AiCombo.init();
    Quest.init();
    Parent.init();
    this.startTimeTracker();
  },

  /** 導覽到頁面 */
  navigate(page) {
    const prev = document.getElementById(`page-${this.currentPage}`);
    const next = document.getElementById(`page-${page}`);
    if (!next) return;

    if (prev) prev.classList.remove('active');
    next.classList.add('active');

    this.pageHistory.push(this.currentPage);
    this.currentPage = page;

    // 更新底部導覽狀態
    document.querySelectorAll('.bnav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.page === page);
    });

    // 顯示/隱藏返回按鈕
    const backBtn = document.getElementById('backBtn');
    backBtn.style.display = page === 'home' ? 'none' : 'block';

    // 更新頂部標題
    const titles = {
      home: '📚 注音小學堂',
      learn: '🎵 學注音',
      combine: '🔤 拼音練習',
      'ai-combo': '🤖 AI拼音機',
      games: '🎮 遊戲練習',
      quest: '🏆 闖關模式',
      parent: '👨‍👩‍👧 家長專區'
    };
    document.getElementById('topTitle').textContent = titles[page] || '注音小學堂';

    // 各頁面進入時初始化
    if (page === 'parent') Parent.refresh();
    if (page === 'games')  Games.refreshBest();
    if (page === 'quest')  Quest.renderMap();

    window.scrollTo(0, 0);
  },

  /** 返回上一頁 */
  goBack() {
    const prev = this.pageHistory.pop() || 'home';
    this.pageHistory.pop(); // 避免重複堆疊
    this.navigate(prev);
  },

  /** 切換深色模式 */
  toggleDark() {
    const body = document.body;
    const isDark = body.dataset.theme === 'dark';
    body.dataset.theme = isDark ? 'light' : 'dark';
    document.querySelector('.dark-toggle').textContent = isDark ? '🌙' : '☀️';
  },

  /** 顯示 Toast 提示 */
  showToast(msg, duration = 2500) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.style.display = 'block';
    toast.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => { toast.style.display = 'none'; }, 300);
    }, duration);
  },

  /** 讀取分數顯示 */
  loadScore() {
    const d = Store.load();
    document.getElementById('totalScore').textContent = d.score;
  },

  /** 每日登入獎勵 */
  checkDailyLogin() {
    const d = Store.load();
    const today = new Date().toDateString();
    if (d.lastLogin !== today) {
      // 檢查連續登入
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      d.loginStreak = (d.lastLogin === yesterday) ? (d.loginStreak + 1) : 1;
      d.lastLogin = today;
      d.score += 20;
      Store.save(d);
      document.getElementById('daily-bonus-banner').style.display = 'flex';
      document.getElementById('totalScore').textContent = d.score;
    }
  },

  /** 計時器（記錄學習時間）*/
  startTimeTracker() {
    setInterval(() => {
      Store.addTime(5);
    }, 5000);
  },

  /** 註冊 Service Worker */
  registerSW() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }
};

/* ============================================================
   【學注音模組】注音符號學習
   ============================================================ */
const Learn = {
  current: null,
  filter: 'all',

  init() {
    this.renderGrid('all');
    this.initTracing();
  },

  /** 渲染注音格子 */
  renderGrid(category) {
    this.filter = category;
    const grid = document.getElementById('zhuyin-grid');
    grid.innerHTML = '';

    let list = ALL_ZHUYIN;
    if (category !== 'all') {
      list = ALL_ZHUYIN.filter(z => z.category === category);
    }

    list.forEach(z => {
      const card = document.createElement('button');
      card.className = `zhuyin-card cat-${z.category}`;
      card.setAttribute('role', 'listitem');
      card.setAttribute('aria-label', `${z.char} ${z.name}`);
      card.innerHTML = `<span class="zc-char">${z.char}</span><span class="zc-roman">${z.roman}</span>`;
      card.onclick = () => this.openModal(z);
      grid.appendChild(card);
    });
  },

  /** 顯示分類 */
  showCategory(cat, btn) {
    document.querySelectorAll('#page-learn .tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    this.renderGrid(cat);
  },

  /** 開啟注音詳細彈窗 */
  openModal(zhuyin) {
    this.current = zhuyin;
    document.getElementById('modal-char').textContent = zhuyin.char;
    document.getElementById('modal-name').textContent = zhuyin.name;
    document.getElementById('modal-cat').innerHTML = `<span>${{consonant:'聲母', medial:'介音', vowel:'韻母'}[zhuyin.category]}</span>`;
    document.getElementById('modal-tip').innerHTML = `💡 <strong>發音技巧：</strong>${zhuyin.tip}`;
    document.getElementById('modal-mouth').textContent = `👄 嘴型：${zhuyin.mouth}`;

    // 範例詞語
    const exBox = document.getElementById('modal-examples');
    exBox.innerHTML = '';
    zhuyin.examples.forEach(ex => {
      const [text, emoji] = ex.split(/(?=[\u{1F300}-\u{1FFFF}]|[\u2600-\u26FF]|[\u2700-\u27BF])/u);
      const chip = document.createElement('div');
      chip.className = 'example-chip';
      chip.innerHTML = `<span>${text}</span>${emoji ? `<span class="example-emoji">${emoji}</span>` : ''}`;
      exBox.appendChild(chip);
    });

    // 描紅背景字
    document.getElementById('tracing-bg').textContent = zhuyin.char;
    Tracing.clear();

    document.getElementById('zhuyin-modal').style.display = 'flex';
    this.playCurrentSound();

    // 記錄練習
    Store.addScore(5);
    Store.recordAnswer(true);
    Store.load(); // trigger badge check
    Badges.check(Store.load());
  },

  /** 關閉彈窗 */
  closeModal(e) {
    if (!e || e.target === document.getElementById('zhuyin-modal')) {
      document.getElementById('zhuyin-modal').style.display = 'none';
      window.speechSynthesis.cancel();
    }
  },

  /** 播放當前注音發音 */
  playCurrentSound() {
    if (this.current) {
      Utils.speak(this.current.name.split('（')[0]);
    }
  },

  /** 初始化描紅畫布 */
  initTracing() {
    const canvas = document.getElementById('tracing-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let drawing = false;
    let lastX = 0, lastY = 0;

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const src = e.touches ? e.touches[0] : e;
      return {
        x: (src.clientX - rect.left) * (canvas.width / rect.width),
        y: (src.clientY - rect.top) * (canvas.height / rect.height)
      };
    };

    const startDraw = (e) => {
      e.preventDefault();
      drawing = true;
      const pos = getPos(e);
      lastX = pos.x; lastY = pos.y;
      ctx.beginPath();
      ctx.arc(lastX, lastY, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#FF6B9D';
      ctx.fill();
    };

    const draw = (e) => {
      if (!drawing) return;
      e.preventDefault();
      const pos = getPos(e);
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(pos.x, pos.y);
      ctx.strokeStyle = '#FF6B9D';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
      lastX = pos.x; lastY = pos.y;
    };

    const stopDraw = () => { drawing = false; };

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDraw);
    canvas.addEventListener('mouseleave', stopDraw);
    canvas.addEventListener('touchstart', startDraw, { passive: false });
    canvas.addEventListener('touchmove', draw, { passive: false });
    canvas.addEventListener('touchend', stopDraw);
  }
};

/* ============================================================
   【描紅模組】
   ============================================================ */
const Tracing = {
  clear() {
    const canvas = document.getElementById('tracing-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  },

  checkScore() {
    const canvas = document.getElementById('tracing-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let pixels = 0;
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] > 0) pixels++;
    }
    if (pixels < 100) {
      App.showToast('✏️ 還沒畫喔！請試著描繪注音符號！');
      return;
    }
    const score = Math.min(10, Math.floor(pixels / 200));
    Store.addScore(score);
    App.showToast(`⭐ 描紅得了 ${score} 分！繼續加油！`);
    FX.showStars(score);
  }
};

/* ============================================================
   【結合韻 & 三拼音模組】
   ============================================================ */
const Combine = {
  selectedC: 'ㄅ',
  selectedM: 'ㄧ',
  selectedV: 'ㄢ',

  init() {
    this.renderRhymes();
    this.renderTripleSelectors();
    this.updateTripleDemo();
  },

  showTab(tab, btn) {
    document.querySelectorAll('#page-combine .tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('rhyme-section').style.display = tab === 'rhyme' ? 'block' : 'none';
    document.getElementById('triple-section').style.display = tab === 'triple' ? 'block' : 'none';
  },

  renderRhymes() {
    const grid = document.getElementById('rhyme-grid');
    if (!grid) return;
    const rhymeInfo = {
      'ㄚ':{ tip:'張大嘴', img:'😲' }, 'ㄛ':{ tip:'嘴型圓', img:'😮' },
      'ㄜ':{ tip:'嘴半開', img:'😶' }, 'ㄝ':{ tip:'微展唇', img:'😄' },
      'ㄞ':{ tip:'ㄚ→ㄧ滑', img:'😍' }, 'ㄟ':{ tip:'ㄝ→ㄧ滑', img:'🤩' },
      'ㄠ':{ tip:'ㄚ→ㄨ滑', img:'😸' }, 'ㄡ':{ tip:'ㄛ→ㄨ滑', img:'🐮' },
      'ㄢ':{ tip:'ㄚ+鼻音', img:'🦁' }, 'ㄣ':{ tip:'ㄝ+鼻音', img:'🦊' },
      'ㄤ':{ tip:'ㄚ+後鼻', img:'🐘' }, 'ㄥ':{ tip:'後鼻音', img:'🦒' },
      'ㄦ':{ tip:'捲舌音', img:'🐿️' }
    };
    ZHUYIN_DATA.vowels.forEach(v => {
      const info = rhymeInfo[v.char] || { tip:'', img:'🎵' };
      const card = document.createElement('button');
      card.className = 'rhyme-card';
      card.innerHTML = `<div class="rhyme-char">${v.char}</div><div class="rhyme-img">${info.img}</div><div class="rhyme-tip">${info.tip}</div>`;
      card.onclick = () => {
        Utils.speak(v.name.split('（')[0]);
        Store.addScore(3);
        App.showToast(`🎵 ${v.char}：${v.name}`);
      };
      grid.appendChild(card);
    });
  },

  renderTripleSelectors() {
    this._renderSel('sel-consonant', ZHUYIN_DATA.consonants, 'C');
    this._renderSel('sel-medial',    ZHUYIN_DATA.medials,    'M');
    this._renderSel('sel-vowel',     ZHUYIN_DATA.vowels,     'V');
  },

  _renderSel(id, list, type) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = '';
    const none = document.createElement('button');
    none.className = 'sel-btn' + (type === 'M' && this.selectedM === '' ? ' active' : '');
    none.textContent = '(無)';
    none.onclick = () => this._select(type, '', none, el);
    if (type !== 'C') el.appendChild(none);

    list.forEach(z => {
      const btn = document.createElement('button');
      btn.className = 'sel-btn';
      const val = { C: this.selectedC, M: this.selectedM, V: this.selectedV };
      if (z.char === val[type]) btn.classList.add('active');
      btn.textContent = z.char;
      btn.onclick = () => this._select(type, z.char, btn, el);
      el.appendChild(btn);
    });
  },

  _select(type, char, btn, container) {
    container.querySelectorAll('.sel-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    if (type === 'C') this.selectedC = char;
    if (type === 'M') this.selectedM = char;
    if (type === 'V') this.selectedV = char;
    this.updateTripleDemo();
  },

  updateTripleDemo() {
    document.getElementById('step-c').textContent = this.selectedC || '_';
    document.getElementById('step-m').textContent = this.selectedM || '_';
    document.getElementById('step-v').textContent = this.selectedV || '_';
  },

  async playTriple() {
    const c = this.selectedC, m = this.selectedM, v = this.selectedV;
    const combined = c + m + v;
    const box = document.getElementById('triple-anim');

    const steps = [
      { text: c, label: '聲母' },
      { text: c + m, label: '聲母+介音' },
      { text: combined, label: '三拼音' }
    ].filter(s => s.text);

    box.innerHTML = '';
    for (let i = 0; i < steps.length; i++) {
      await new Promise(r => setTimeout(r, i * 700));
      box.innerHTML = `<div style="font-size:2rem;font-weight:900;color:var(--sky)">${steps[i].text}</div><div style="font-size:.8rem;color:var(--text-lt)">${steps[i].label}</div>`;
      Utils.speak(steps[i].text);
    }

    await new Promise(r => setTimeout(r, 800));
    const result = PINYIN_RESULTS[combined];
    if (result) {
      box.innerHTML = `<div style="font-size:2.5rem;font-weight:900;color:var(--pink)">${combined}</div><div style="font-size:2rem">${result.char}</div><div style="font-size:1.8rem">${result.emoji}</div>`;
      Utils.speak(result.char);
    } else {
      box.innerHTML = `<div style="font-size:2rem;font-weight:900;color:var(--sky)">${combined}</div>`;
      Utils.speak(combined);
    }
    Store.addScore(5);
  }
};

/* ============================================================
   【AI 拼音組合機模組】
   ============================================================ */
const AiCombo = {
  selectedC: 'ㄇ',
  selectedM: 'ㄧ',
  selectedV: 'ㄠ',

  init() {
    this._renderScroll('ai-consonant-scroll', ZHUYIN_DATA.consonants, 'C', 'ㄇ');
    this._renderScroll('ai-medial-scroll',    [...[{char:'(無)',name:''}], ...ZHUYIN_DATA.medials], 'M', 'ㄧ');
    this._renderScroll('ai-vowel-scroll',     ZHUYIN_DATA.vowels, 'V', 'ㄠ');
  },

  _renderScroll(id, list, type, defaultVal) {
    const el = document.getElementById(id);
    if (!el) return;
    list.forEach(z => {
      const btn = document.createElement('button');
      btn.className = 'sel-btn' + (z.char === defaultVal ? ' active' : '');
      btn.textContent = z.char;
      btn.onclick = () => {
        el.querySelectorAll('.sel-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (type === 'C') this.selectedC = z.char;
        if (type === 'M') this.selectedM = z.char === '(無)' ? '' : z.char;
        if (type === 'V') this.selectedV = z.char;
        this.updateDisplay();
      };
      el.appendChild(btn);
    });
  },

  updateDisplay() {
    const combined = this.selectedC + this.selectedM + this.selectedV;
    document.getElementById('ai-zhuyin').textContent = combined;
    const result = PINYIN_RESULTS[combined];
    if (result) {
      document.getElementById('ai-char').textContent = result.char;
      document.getElementById('ai-emoji').textContent = result.emoji;
    } else {
      document.getElementById('ai-char').textContent = combined;
      document.getElementById('ai-emoji').textContent = '🎵';
    }
  },

  generate() {
    const combined = this.selectedC + this.selectedM + this.selectedV;
    const result = PINYIN_RESULTS[combined];
    if (result) {
      Utils.speak(result.char);
      App.showToast(`🎵 ${combined} = ${result.char} ${result.emoji}`);
    } else {
      Utils.speak(combined);
      App.showToast(`🎵 ${combined}`);
    }
    Store.addScore(3);
    this.updateDisplay();
  }
};

/* ============================================================
   【遊戲模組】三種遊戲
   ============================================================ */
const Games = {
  activeGame: null,
  timers: [],

  // ── 配對遊戲資料 ──
  matchPairs: [
    { zhuyin:'ㄅ', word:'爸爸', emoji:'🧑' },
    { zhuyin:'ㄆ', word:'葡萄', emoji:'🍇' },
    { zhuyin:'ㄇ', word:'貓咪', emoji:'🐱' },
    { zhuyin:'ㄈ', word:'飛機', emoji:'✈️' },
    { zhuyin:'ㄉ', word:'弟弟', emoji:'👦' },
    { zhuyin:'ㄊ', word:'兔子', emoji:'🐰' },
    { zhuyin:'ㄋ', word:'牛牛', emoji:'🐄' },
    { zhuyin:'ㄌ', word:'老虎', emoji:'🐯' },
  ],

  start(type) {
    this.activeGame = type;
    document.getElementById('game-menu').style.display = 'none';
    this.timers.forEach(clearInterval);
    this.timers = [];

    if (type === 'match')  this.initMatch();
    if (type === 'memory') this.initMemory();
    if (type === 'quiz')   this.initQuiz();
  },

  end() {
    this.timers.forEach(clearInterval);
    this.timers = [];
    ['match','memory','quiz'].forEach(g => {
      const el = document.getElementById(`game-${g}`);
      if (el) el.style.display = 'none';
    });
    document.getElementById('game-menu').style.display = 'grid';
    this.activeGame = null;
    this.refreshBest();
  },

  refreshBest() {
    const d = Store.load();
    ['match','memory','quiz'].forEach(g => {
      const el = document.getElementById(`best-${g}`);
      if (el) el.textContent = d.bestScores[g] || 0;
    });
  },

  saveBest(type, score) {
    const d = Store.load();
    if (score > (d.bestScores[type] || 0)) {
      d.bestScores[type] = score;
      Store.save(d);
    }
  },

  // ── 配對遊戲 ──
  initMatch() {
    document.getElementById('game-match').style.display = 'block';
    let score = 0, timeLeft = 60;
    const pairs = Utils.shuffle(this.matchPairs).slice(0, 5);
    const shuffledWords = Utils.shuffle([...pairs]);

    document.getElementById('match-score').textContent = 0;
    document.getElementById('match-time').textContent = timeLeft;

    const board = document.getElementById('match-board');
    board.innerHTML = `
      <div class="match-col" id="match-left"></div>
      <div class="match-col" id="match-right"></div>
    `;

    // 左側：注音
    pairs.forEach((p, i) => {
      const el = document.createElement('div');
      el.className = 'match-item';
      el.textContent = p.zhuyin;
      el.dataset.index = i;
      el.setAttribute('draggable', true);
      el.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text', i);
        el.classList.add('dragging');
      });
      el.addEventListener('dragend', () => el.classList.remove('dragging'));
      document.getElementById('match-left').appendChild(el);
    });

    // 右側：詞語
    shuffledWords.forEach((p, i) => {
      const el = document.createElement('div');
      el.className = 'match-item';
      el.innerHTML = `${p.emoji} ${p.word}`;
      el.dataset.word = p.word;
      el.addEventListener('dragover', e => { e.preventDefault(); el.classList.add('drop-target'); });
      el.addEventListener('dragleave', () => el.classList.remove('drop-target'));
      el.addEventListener('drop', e => {
        e.preventDefault();
        el.classList.remove('drop-target');
        const fromIdx = parseInt(e.dataTransfer.getData('text'));
        const correct = pairs[fromIdx].word === p.word;
        if (correct) {
          score += 20;
          document.getElementById('match-score').textContent = score;
          el.classList.add('correct');
          // 找到對應左側並標記
          const leftItems = document.querySelectorAll('#match-left .match-item');
          leftItems[fromIdx]?.classList.add('correct');
          Store.addScore(20);
          App.showToast('✅ 配對正確！+20分');
          Store.recordAnswer(true);
        } else {
          el.classList.add('wrong');
          setTimeout(() => el.classList.remove('wrong'), 500);
          Store.recordAnswer(false);
          App.showToast('❌ 再試一次！');
        }
      });
      document.getElementById('match-right').appendChild(el);
    });

    // 計時器
    const t = setInterval(() => {
      timeLeft--;
      document.getElementById('match-time').textContent = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(t);
        this.saveBest('match', score);
        App.showToast(`⏱ 時間到！本局得 ${score} 分`);
        setTimeout(() => this.end(), 1500);
      }
    }, 1000);
    this.timers.push(t);
  },

  // ── 記憶翻牌 ──
  initMemory() {
    document.getElementById('game-memory').style.display = 'block';
    const pairs = Utils.shuffle(ZHUYIN_DATA.consonants).slice(0, 8);
    const cards = Utils.shuffle([
      ...pairs.map(p => ({ type: 'zhuyin', value: p.char, match: p.char })),
      ...pairs.map(p => ({ type: 'example', value: p.examples[0].replace(/[^\u4e00-\u9fa5]/g,''), match: p.char }))
    ]);

    let flipped = [], matched = 0, flipCount = 0, lock = false;
    document.getElementById('flip-count').textContent = 0;
    document.getElementById('memory-matches').textContent = 0;

    const board = document.getElementById('memory-board');
    board.innerHTML = '';

    cards.forEach((card, i) => {
      const el = document.createElement('div');
      el.className = 'memory-card';
      el.innerHTML = `
        <div class="card-front">？</div>
        <div class="card-back">${card.type === 'zhuyin' ? card.value : card.value[0]}</div>
      `;
      el.onclick = () => {
        if (lock || el.classList.contains('flipped') || el.classList.contains('matched')) return;
        el.classList.add('flipped');
        flipCount++;
        document.getElementById('flip-count').textContent = flipCount;
        flipped.push({ el, card, i });

        if (flipped.length === 2) {
          lock = true;
          const [a, b] = flipped;
          if (a.card.match === b.card.match && a.i !== b.i) {
            // 配對成功
            matched++;
            document.getElementById('memory-matches').textContent = matched;
            a.el.classList.add('matched');
            b.el.classList.add('matched');
            Store.addScore(30);
            App.showToast('🎉 配對成功！+30分');
            Store.recordAnswer(true);
            flipped = [];
            lock = false;
            if (matched === 8) {
              const s = Math.max(0, 240 - flipCount * 5);
              this.saveBest('memory', s);
              FX.confetti();
              App.showToast(`🏆 全部完成！得分：${s}`);
              setTimeout(() => this.end(), 2500);
            }
          } else {
            Store.recordAnswer(false);
            setTimeout(() => {
              a.el.classList.remove('flipped');
              b.el.classList.remove('flipped');
              flipped = [];
              lock = false;
            }, 1000);
          }
        }
      };
      board.appendChild(el);
    });
  },

  // ── 選擇題 ──
  quizData: null,
  quizIdx: 0,
  quizScore: 0,

  initQuiz() {
    document.getElementById('game-quiz').style.display = 'block';
    this.quizIdx = 0;
    this.quizScore = 0;
    this.quizData = this._genQuizQuestions(10);
    this.renderQuizQuestion();
  },

  _genQuizQuestions(n) {
    const qs = [];
    const pool = Utils.shuffle(ZHUYIN_DATA.consonants);
    for (let i = 0; i < n; i++) {
      const correct = pool[i % pool.length];
      const wrong = Utils.shuffle(ZHUYIN_DATA.consonants.filter(z => z.char !== correct.char)).slice(0, 3);
      const example = correct.examples[0].split(/(?=[\u{1F300}-\u{1FFFF}]|[\u2600-\u26FF]|[\u2700-\u27BF])/u)[0];
      qs.push({
        question: `「${example}」的第一個音是？`,
        emoji: correct.examples[0].replace(/[^\u{1F300}-\u{1FFFF}\u2600-\u27BF]/gu, ''),
        correct: correct.char,
        options: Utils.shuffle([correct.char, ...wrong.map(w => w.char)])
      });
    }
    return qs;
  },

  renderQuizQuestion() {
    const q = this.quizData[this.quizIdx];
    const box = document.getElementById('quiz-box');
    document.getElementById('quiz-num').textContent = this.quizIdx + 1;
    document.getElementById('quiz-score').textContent = this.quizScore;

    box.innerHTML = `
      <div class="quiz-char-big">${q.emoji}</div>
      <div class="quiz-question">${q.question}</div>
      <div class="quiz-options" id="quiz-opts"></div>
      <div class="quiz-feedback" id="quiz-fb"></div>
    `;

    const opts = document.getElementById('quiz-opts');
    q.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.textContent = opt;
      btn.onclick = () => this.answerQuiz(opt, q.correct);
      opts.appendChild(btn);
    });
  },

  answerQuiz(chosen, correct) {
    const opts = document.querySelectorAll('.quiz-opt');
    const fb = document.getElementById('quiz-fb');
    opts.forEach(btn => {
      btn.disabled = true;
      if (btn.textContent === correct) btn.classList.add('correct');
      if (btn.textContent === chosen && chosen !== correct) btn.classList.add('wrong');
    });

    if (chosen === correct) {
      this.quizScore += 10;
      fb.innerHTML = '⭐ 答對了！+10分';
      fb.style.color = 'var(--mint)';
      Store.addScore(10);
      Store.recordAnswer(true);
      Utils.speak('答對了！');
    } else {
      fb.innerHTML = `❌ 正確答案是 ${correct}`;
      fb.style.color = '#ff4d4d';
      Store.recordAnswer(false);
    }

    document.getElementById('quiz-score').textContent = this.quizScore;

    setTimeout(() => {
      this.quizIdx++;
      if (this.quizIdx < this.quizData.length) {
        this.renderQuizQuestion();
      } else {
        this.saveBest('quiz', this.quizScore);
        if (this.quizScore >= 80) {
          FX.confetti();
          App.showToast(`🏆 測驗完成！得分：${this.quizScore}/100 太棒了！`);
        } else {
          App.showToast(`📝 測驗完成！得分：${this.quizScore}/100 繼續加油！`);
        }
        setTimeout(() => this.end(), 2000);
      }
    }, 1500);
  }
};

/* ============================================================
   【闖關模式模組】
   ============================================================ */
const QUEST_LEVELS = [
  {
    id: 1, name: '認識聲母', desc: '學習21個聲母', icon: '🐣', color: '#FF6B9D',
    questions: () => Quest._genLearnQ(ZHUYIN_DATA.consonants, 5)
  },
  {
    id: 2, name: '認識介音', desc: '學習3個介音', icon: '🌱', color: '#4ECDC4',
    questions: () => Quest._genLearnQ(ZHUYIN_DATA.medials, 3)
  },
  {
    id: 3, name: '認識韻母', desc: '學習13個韻母', icon: '🌟', color: '#A78BFA',
    questions: () => Quest._genLearnQ(ZHUYIN_DATA.vowels, 5)
  },
  {
    id: 4, name: '雙拼音', desc: '聲母+韻母組合', icon: '🔥', color: '#FF8C42',
    questions: () => Quest._genComboQ(2)
  },
  {
    id: 5, name: '三拼音', desc: '聲母+介音+韻母', icon: '⚡', color: '#FFD93D',
    questions: () => Quest._genComboQ(3)
  },
  {
    id: 6, name: '總測驗', desc: '綜合考驗全部', icon: '👑', color: '#6BCB77',
    questions: () => Quest._genFinalQ(8)
  }
];

const Quest = {
  currentLevel: null,
  qIdx: 0,
  qScore: 0,
  questions: [],

  init() { this.renderMap(); },

  renderMap() {
    const map = document.getElementById('quest-map');
    if (!map) return;
    map.innerHTML = '';
    const d = Store.load();

    QUEST_LEVELS.forEach((lv, i) => {
      const isUnlocked = d.questProgress >= i;
      const isCompleted = d.questProgress > i;
      const isActive = d.questProgress === i;

      const btn = document.createElement('button');
      btn.className = `quest-level-btn ${isUnlocked ? 'unlocked' : 'locked'} ${isCompleted ? 'completed' : ''} ${isActive ? 'active-level' : ''}`;
      btn.style.setProperty('--lv-color', lv.color);
      if (isUnlocked) btn.onclick = () => this.startLevel(lv);

      btn.innerHTML = `
        <div class="ql-num" style="background:${lv.color}20;color:${lv.color}">${isCompleted ? '✅' : lv.icon}</div>
        <div class="ql-info">
          <div class="ql-name">第${i+1}關：${lv.name}</div>
          <div class="ql-desc">${lv.desc}</div>
        </div>
        <div class="ql-badge">${isCompleted ? '🏅' : isActive ? '▶' : '🔒'}</div>
      `;
      map.appendChild(btn);

      if (i < QUEST_LEVELS.length - 1) {
        const connector = document.createElement('div');
        connector.className = 'quest-connector';
        map.appendChild(connector);
      }
    });
  },

  startLevel(lv) {
    this.currentLevel = lv;
    this.qIdx = 0;
    this.qScore = 0;
    this.questions = lv.questions();

    document.getElementById('quest-map').style.display = 'none';
    document.getElementById('quest-stage').style.display = 'block';
    document.getElementById('qs-title').textContent = `第${lv.id}關：${lv.name}`;
    document.getElementById('qs-score').textContent = 0;

    this.renderQuestQ();
  },

  renderQuestQ() {
    const q = this.questions[this.qIdx];
    const total = this.questions.length;

    // 進度條
    document.getElementById('qs-progress-fill').style.width = `${(this.qIdx / total) * 100}%`;

    const box = document.getElementById('quest-question-box');
    box.innerHTML = `
      <div class="quiz-char-big">${q.emoji || '🎯'}</div>
      <div class="quiz-question">${q.question}</div>
      <div class="quiz-options" id="qs-opts"></div>
      <div class="quiz-feedback" id="qs-fb"></div>
    `;

    const opts = document.getElementById('qs-opts');
    q.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.textContent = opt;
      btn.onclick = () => this.answerQ(opt, q.correct);
      opts.appendChild(btn);
    });
  },

  answerQ(chosen, correct) {
    const opts = document.querySelectorAll('#qs-opts .quiz-opt');
    const fb = document.getElementById('qs-fb');
    opts.forEach(btn => {
      btn.disabled = true;
      if (btn.textContent === correct) btn.classList.add('correct');
      if (btn.textContent === chosen && chosen !== correct) btn.classList.add('wrong');
    });

    if (chosen === correct) {
      this.qScore += 15;
      document.getElementById('qs-score').textContent = this.qScore;
      fb.innerHTML = '⭐ 答對了！+15分';
      fb.style.color = 'var(--mint)';
      Store.addScore(15);
      Store.recordAnswer(true);
    } else {
      fb.innerHTML = `❌ 正確是：${correct}`;
      fb.style.color = '#ff4d4d';
      Store.recordAnswer(false);
    }

    setTimeout(() => {
      this.qIdx++;
      if (this.qIdx < this.questions.length) {
        this.renderQuestQ();
      } else {
        this.completeLevel();
      }
    }, 1200);
  },

  completeLevel() {
    const d = Store.load();
    if (d.questProgress <= this.currentLevel.id - 1) {
      d.questProgress = this.currentLevel.id;
      Store.save(d);
    }

    document.getElementById('quest-stage').style.display = 'none';
    document.getElementById('quest-map').style.display = 'flex';

    if (this.currentLevel.id === 6) {
      // 全部通關
      document.getElementById('quest-complete').style.display = 'flex';
      document.getElementById('qc-msg').textContent = `恭喜完成所有關卡！得了 ${this.qScore} 分！`;
      FX.confetti(120);
      Utils.speak('恭喜你！成為注音小勇士！');
      Badges.check(Store.load());
    } else {
      FX.confetti(60);
      App.showToast(`🎉 第${this.currentLevel.id}關通過！+${this.qScore}分！`);
    }
    this.renderMap();
  },

  exitStage() {
    document.getElementById('quest-stage').style.display = 'none';
    document.getElementById('quest-map').style.display = 'flex';
  },

  restart() {
    document.getElementById('quest-complete').style.display = 'none';
    this.renderMap();
  },

  // 產生辨認題（圖片→注音）
  _genLearnQ(pool, count) {
    const shuffled = Utils.shuffle(pool).slice(0, count);
    return shuffled.map(z => {
      const wrong = Utils.shuffle(pool.filter(x => x.char !== z.char)).slice(0, 3);
      const example = z.examples[0];
      const word = example.replace(/[^\u4e00-\u9fa5]/g, '');
      const emoji = example.replace(/[\u4e00-\u9fa5]/g, '');
      return {
        question: `「${word}」的注音是？`,
        emoji: emoji || '🎯',
        correct: z.char,
        options: Utils.shuffle([z.char, ...wrong.map(w => w.char)])
      };
    });
  },

  // 產生拼音組合題
  _genComboQ(type) {
    const combos = Object.entries(PINYIN_RESULTS)
      .filter(([k]) => type === 3 ? k.length >= 3 : k.length === 2)
      .slice(0, 6);
    return combos.map(([k, v]) => {
      const allChars = Object.values(PINYIN_RESULTS).map(r => r.char);
      const wrong = Utils.shuffle(allChars.filter(c => c !== v.char)).slice(0, 3);
      return {
        question: `「${k}」拼出的字是？`,
        emoji: v.emoji,
        correct: v.char,
        options: Utils.shuffle([v.char, ...wrong])
      };
    });
  },

  // 總測驗
  _genFinalQ(count) {
    const all = [
      ...this._genLearnQ(ZHUYIN_DATA.consonants, 3),
      ...this._genLearnQ(ZHUYIN_DATA.vowels, 2),
      ...this._genComboQ(2),
      ...this._genComboQ(3),
    ];
    return Utils.shuffle(all).slice(0, count);
  }
};

/* ============================================================
   【家長模組】學習報告
   ============================================================ */
const Parent = {
  init()    { this.refresh(); },
  refresh() {
    const d = Store.load();

    // 今日學習時間
    const today = new Date().toDateString();
    const todaySec = d.todayDate === today ? d.todayTime : 0;
    document.getElementById('stat-time').textContent = Utils.formatTime(todaySec);
    document.getElementById('stat-practice').textContent = `${d.totalPractice} 次`;

    // 答對率
    const acc = d.totalAnswered > 0 ? Math.round((d.totalCorrect / d.totalAnswered) * 100) : 0;
    document.getElementById('stat-accuracy').textContent = `${acc}%`;

    // 闖關進度
    document.getElementById('stat-quest').textContent = `${d.questProgress}/6`;

    // 徽章
    const bg = document.getElementById('parent-badges');
    bg.innerHTML = '';
    BADGES_DEF.forEach(b => {
      const el = document.createElement('div');
      el.className = 'badge-item' + (d.badges.includes(b.id) ? '' : ' badge-locked');
      el.innerHTML = `<span class="badge-icon">${b.icon}</span><span class="badge-name">${b.name}</span>`;
      bg.appendChild(el);
    });

    // 排行榜
    this.renderLeaderboard(d);
  },

  renderLeaderboard(d) {
    const lb = document.getElementById('leaderboard');
    if (!lb) return;

    // 更新今日記錄
    const today = new Date().toLocaleDateString('zh-TW');
    const entry = { name: `今天 ${today}`, score: d.score, date: today };
    const existing = d.leaderboard.findIndex(e => e.date === today);
    if (existing >= 0) {
      if (entry.score > d.leaderboard[existing].score) d.leaderboard[existing] = entry;
    } else {
      d.leaderboard.push(entry);
    }
    // 只保留最近10筆
    d.leaderboard = d.leaderboard.sort((a, b) => b.score - a.score).slice(0, 10);
    Store.save(d);

    const medals = ['🥇','🥈','🥉'];
    lb.innerHTML = '';
    if (d.leaderboard.length === 0) {
      lb.innerHTML = '<div style="color:var(--text-lt);text-align:center;padding:16px">還沒有紀錄，快去練習！</div>';
      return;
    }
    d.leaderboard.forEach((e, i) => {
      const row = document.createElement('div');
      row.className = 'lb-row';
      row.innerHTML = `
        <div class="lb-rank">${medals[i] || `${i+1}`}</div>
        <div class="lb-name">${e.name}</div>
        <div class="lb-score">⭐ ${e.score}</div>
      `;
      lb.appendChild(row);
    });
  },

  resetData() {
    if (confirm('確定要清除所有學習資料嗎？這個動作無法復原。')) {
      localStorage.removeItem(Store.KEY);
      App.showToast('✅ 資料已清除');
      this.refresh();
      document.getElementById('totalScore').textContent = 0;
      Badges.render();
    }
  }
};

/* ============================================================
   【啟動】頁面載入完成後初始化
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // 語音API初始化（某些瀏覽器需要先載入聲音列表）
  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {};
  }

  // 初始化應用程式
  App.init();

  // 首頁歡迎語音
  setTimeout(() => {
    Utils.speak('歡迎來到注音小學堂，快樂學注音！', 0.9);
  }, 800);

  console.log(`
  ╔══════════════════════════════╗
  ║     📚 注音小學堂 v1.0.0     ║
  ║   快樂學注音，輕鬆會拼音！    ║
  ╚══════════════════════════════╝
  架構：模組化設計，可擴充至國語/英文/數學
  `);
});
