# CLAUDE.md — fitness-app

健身紀錄 PWA（vanilla JS、無 build step、localStorage）。視覺規格以根目錄 `DESIGN.md`（復古 RPG 狀態視窗風）為準；`REDESIGN_PROMPT.md` 為上一版（黑金屬熱血風）的歷史規格，僅供參考。

## 技能使用證據制（強制）

改版期間每個階段必須遵守：

1. **階段開始前**，先列出「本階段會用到哪些技能（Impeccable / UI UX PRO MAX / GSAP / Lenis 等）、會產出什麼使用證據」。
2. **階段結束的回報必須附上證據**，例如：
   - UI UX PRO MAX：查詢指令與結果、採用的配色/字體編號、不採用的理由
   - Impeccable：audit 清單與逐項處理結果
   - GSAP / Lenis：依官方技能的哪條準則寫了哪段動畫程式碼
3. **沒有證據就視為該階段未完成，不得進入下一階段。**

技能位置：`.claude/skills/`（impeccable、ui-ux-pro-max、gsap-*、scroll-experience）。

## 驗證

- 改動後：`node --check js/*.js`、`node tools/engine-test.js`（48 項全過）、`node tools/sprite-test.js`、`node tools/check-exercise-map.js`（動作庫：舊名稱不得改名／換部位、對照表完整）
- 視覺驗證：`python -m http.server 8123` + headless Chrome 截圖 `dev-seed.html`（注入測試資料後轉首頁）
- 部署前檢查 sw.js 快取版本號已升級
- 同步合併規則：`node tools/sync-test.js`（含自訂動作／最愛刪除的 listTs 規則）
- 訓練模式：`dev-modes.html?s=rec|day|open|stats|pick|back|resave|session|seg|segday|segopen|last`（headless 截圖；day／resave／session 會實際存檔，結果寫在 document.title，用 `--dump-dom` 讀，需 `--allow-file-access-from-files`）

## 部署

- 正式網址：https://fitness-app-yaray.firebaseapp.com（`.web.app` 會自動轉過去，因為登入網域在 firebaseapp.com）。Firebase Hosting（`firebase deploy --only hosting,firestore:rules`，設定在 `firebase.json`／`.firebaserc`／`firestore.rules`）。部署＝公開發布，執行前必須問使用者
- `firebase.json` 以專案根目錄為發布目錄，排除清單必須明確列出 `.git/**`、`.claude/**`：`**/.*` 擋不住隱藏資料夾（2026-10-07 曾因此把 .git 公開）；部署上傳的是整個資料夾、不看 git，未追蹤的資料夾（如 `notes/`）也會被上傳，`*.md` 只擋根目錄（2026-10-20 曾因此公開 notes/，已補 `notes/**`、`**/*.md`）。部署後用 curl 確認 `/.git/HEAD` 回 404
- GitHub Pages（yaray330.github.io/fitness-app）為搬家前的舊網址，git push 後仍會自動更新

## 約定

- 資料原則：XP 與部位分數一律由全部紀錄純函數重算，不存累計值
- `exercises-dataset/` 不進 git（媒體 © Gym visual）；精簡索引 `js/exercise-index.js` 由 `tools/build-exercise-index.py` 生成
- 預設動作 `PRESET_GROUPS`（`js/app.js`，部位 → 動作類型 → 動作，選動作清單依此分段）＋中文動作對照表 `js/exercise-map.js`（`l`／`f` 示意圖、`e` 器材分類）：新增預設動作時兩邊都要補；不得改名，換部位要記進 `tools/check-exercise-map.js` 的 `MOVED`
- dev-*.html 為開發工具頁，不加入 sw.js 快取清單
- `design/`：設計探索區，不進 sw.js 快取、App 不引用。`design/directions/*.design.md` 為候選設計方向（DESIGN.md 格式，用 `@google/design.md lint` 驗證。**Windows 上 `npx @google/design.md` 會卡住**：執行檔名就叫 `design.md`，被當成 Markdown 檔開啟。改為 `npm install @google/design.md` 到暫存目錄，再 `node <暫存>/node_modules/@google/design.md/dist/index.js lint <檔案>`）；`design/mockups/*.html` 為示意圖；`design/characters/` 為角色設計（概念簡報 `*.md`、剪影比較頁）。方向定案後，定稿版寫到專案根目錄 `DESIGN.md`，作為改版唯一依據
- `assets/`：自架靜態資源（`fonts/` Cubic 11 字型 + OFL 授權、`icons/` Tabler Icons SVG，MIT、`vendor/` GSAP、Lenis、Firebase（`vendor/firebase/`，只在登入後載入）原檔（授權見 `vendor/LICENSES.txt`）、`character/hero.webp` 舊水墨立繪，已不使用）。不用 CDN 字型/圖示/JS 函式庫，確保離線與弱網路下可用（升級函式庫＝下載新版原檔覆蓋並升 sw 版本）；新增檔案需同步加進 sw.js ASSETS
- `DB._load()` 有記憶體快取：回傳的物件是共用的，**修改前必須先複製**，寫入一律走 `DB._save()`（不要直接 `localStorage.setItem(DB.KEY, …)`，會讓快取過期）
- 角色：`js/sprite.js`（選圖＋部位分數變形，純函數＋結果快取）＋ `js/sprite-data.js`（10 張基底，**勿手改**）。改角色圖或部位範圍 → 改 `design/characters/pixel/build_base.py`（IMAGES 手量的頭髮頂／腳底、BANDS 手量的部位列）後執行 `python design/characters/pixel/build_base.py`（來源圖在 `art/`，不進 git）；預覽 `design/characters/pixel/sprite-lab.html`。**不得垂直拉長角色**（使用者明確禁止）
- 雲端同步（`js/sync.js`）：Google 登入（一律 `signInWithRedirect`）＋ Firestore `users/{uid}/workouts/{id}`、`users/{uid}/meta/profile`。**localStorage 仍是唯一讀取來源**，雲端只是副本；沒登入時不載入 Firebase SDK（`assets/vendor/firebase/` compat 版，延遲載入）。DB 寫入方法負責蓋 `updatedAt`（workout）／`profileUpdatedAt`、刪除記墓碑 `deleted[id]`，並通知 `Sync`——**新增任何會改資料的 DB 方法都要照做**，否則該改動不會同步。合併規則（新者勝、墓碑、體重依日期聯集、自訂動作／最愛依 `listTs` 新增／刪除時間合併）是 `js/sync.js` 的純函數；匯入備份也走 `Sync.mergeLists`
- UI 不使用 emoji（DESIGN.md 規定），圖示用 `assets/icons/` 搭配 `.ic` CSS mask
- 訓練模式（2026-11）：`set.warm`＝熱身組；`exercise.mode`＝`super`／`giant`（同 `gid` 的動作輪流做，sets＝每一輪）、`rp`／`drop`（一個框多組，sets＝攤平的每一段，`set.g`＝第幾組；舊紀錄沒有 `g`：rp 每兩段一組、drop 整框一組；分組一律用 `segGroups`，`rest`＝段間秒數）；沒有 mode＝一般組。計算一律走 `js/engine.js` 的 `workSets`（不含熱身）、`strengthSets`（分數用，rp／drop 只看每組第一段）、`exVolume`、`computePR(workouts, name, mode)`（各模式 PR 分開）——不要再自己寫 `weight*reps` 加總。跨部位超級組：草稿裡別部位的動作帶 `part`，存檔由 `writePartWorkouts()` 分送到該部位當天紀錄並標 `from`＝發起部位；讀回用 `loadPartExercises()`。複製動作一律用 `cloneEx()`（手寫 `{name, unit, sets}` 會弄丟模式欄位）；存檔前用 `cleanExercises()`（沒填次數的組不存）
