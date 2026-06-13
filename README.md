# 📚 注音小學堂

> 快樂學注音，輕鬆會拼音！

## 專案結構

```
zhuyin/
├── index.html       # 主頁面（SPA 架構）
├── style.css        # 全站樣式（CSS3 + 設計Token）
├── script.js        # 全站邏輯（ES6 模組化）
├── manifest.json    # PWA 設定
├── sw.js            # Service Worker（離線支援）
├── assets/
│   ├── icons/       # App 圖示（192/512px）
│   └── images/      # 圖片資源
└── README.md
```

## 功能清單

|功能                      |狀態|
|------------------------|--|
|🎵 37個注音符號學習（聲母/介音/韻母）   |✅ |
|🔊 瀏覽器 SpeechSynthesis 發音|✅ |
|✏️ 描紅練習（Canvas 手寫）       |✅ |
|🔤 結合韻教學                 |✅ |
|🔤 三拼音互動拼讀器              |✅ |
|🤖 AI 拼音組合機              |✅ |
|🎯 配對遊戲（拖曳）              |✅ |
|🃏 記憶翻牌遊戲                |✅ |
|📝 選擇題（10題）              |✅ |
|🏆 六關闖關模式                |✅ |
|🏅 成就徽章系統                |✅ |
|👨‍👩‍👧 家長學習報告                |✅ |
|🏆 本機排行榜                 |✅ |
|🌙 深色模式                  |✅ |
|📅 每日登入獎勵                |✅ |
|🎊 彩帶動畫特效                |✅ |
|⭐ 星星獎勵動畫                |✅ |
|📱 PWA 離線安裝              |✅ |

## 部署到 GitHub Pages

1. 建立 GitHub Repository
1. 上傳所有檔案
1. Settings → Pages → Deploy from branch → main
1. 網址：`https://你的帳號.github.io/倉庫名稱/`

## 技術架構

- **前端**：HTML5 + CSS3 + Vanilla JavaScript ES6
- **資料儲存**：LocalStorage（無後端）
- **語音**：Web Speech API (SpeechSynthesis)
- **PWA**：Service Worker + Web App Manifest
- **響應式**：手機優先，支援平板/電腦

## 模組說明（可擴充）

```js
// 新增課程只需擴充資料層：
const ZHUYIN_DATA = { consonants: [...], medials: [...], vowels: [...] }

// 未來可新增：
// const ENGLISH_DATA = { ... }
// const MATH_DATA = { ... }
```

## 授權

MIT License — 歡迎用於教育用途