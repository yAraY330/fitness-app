// ── Constants ──────────────────────────────────────────────────────────────

const WORKOUT_TYPES = [
  { id: 'weight',      label: '重量訓練', icon: 'barbell' },
  { id: 'indoor_run',  label: '室內跑步', icon: 'run' },
  { id: 'outdoor_run', label: '室外跑步', icon: 'trees' },
  { id: 'swim',        label: '游泳',     icon: 'swimming' },
  { id: 'bike',        label: '單車',     icon: 'bike' },
];

const BODY_PARTS = [
  { id: 'chest',     label: '胸部' },
  { id: 'back',      label: '背部' },
  { id: 'legs',      label: '腿部・臀部' },
  { id: 'shoulders', label: '肩部' },
  { id: 'biceps',    label: '二頭肌' },
  { id: 'triceps',   label: '三頭肌' },
  { id: 'core',      label: '核心' },
];

// 預設動作：部位 → [動作類型, [動作…]]（選動作清單依此分段；新增動作時同步補 js/exercise-map.js 的對照與器材 e）
// 只新增、不改名：舊紀錄以名稱字串對應（tools/check-exercise-map.js 會檢查）
const PRESET_GROUPS = {
  chest: [
    ['平推', ['啞鈴臥推','槓鈴臥推','史密斯機臥推','胸推機','啞鈴對握臥推','寬握槓鈴臥推','地板臥推','單臂啞鈴臥推','繩索胸推']],
    ['上斜推', ['上斜啞鈴臥推','上斜槓鈴臥推','上斜胸推機','上斜史密斯機臥推']],
    ['下斜推', ['下斜啞鈴臥推','下斜槓鈴臥推','下斜胸推機','下斜史密斯機臥推']],
    ['夾胸／飛鳥', ['啞鈴飛鳥','上斜啞鈴飛鳥','下斜啞鈴飛鳥','蝴蝶機夾胸','繩索夾胸','上斜繩索飛鳥','下斜繩索飛鳥','平板繩索飛鳥','低位繩索夾胸','單臂繩索夾胸','彈力帶夾胸','斯文推（Svend Press）']],
    ['伏地挺身／撐體', ['伏地挺身','寬距伏地挺身','鑽石伏地挺身','上斜伏地挺身','下斜伏地挺身','雙槓撐體（胸）']],
    ['其他', ['啞鈴仰臥拉舉']],
  ],
  back: [
    ['引體向上', ['引體向上','反握引體向上','寬握引體向上','中立握引體向上','負重引體向上','彈力帶輔助引體向上','肩胛引體']],
    ['下拉', ['滑輪下拉','反握滑輪下拉','中立握下拉','單臂滑輪下拉']],
    ['直臂下拉／拉舉', ['繩索直臂下拉','繩索直臂下拉（繩把）','槓鈴仰臥拉舉']],
    ['划船', ['槓鈴划船','反握槓鈴划船','T槓划船','單臂地雷管划船','啞鈴划船','俯身划船','啞鈴直臂划船','胸靠上斜啞鈴划船','坐姿繩索划船','單臂坐姿繩索划船','臉拉','史密斯機划船','機械划船','高位划船機','反向划船（澳式引體）','彈力帶划船','單臂壺鈴划船','叛徒划船']],
    ['硬舉', ['硬舉','架上拉','墊高硬舉','六角槓硬舉']],
    ['下背', ['背伸展','反向背伸展']],
  ],
  legs: [
    ['深蹲', ['深蹲','前蹲','相撲深蹲','箱上深蹲','哈克深蹲','史密斯機深蹲','高腳杯深蹲','啞鈴深蹲','徒手深蹲','深蹲跳']],
    ['腿推／腿伸展', ['腿推機','腿伸展']],
    ['分腿蹲／弓箭步', ['保加利亞分腿蹲','弓箭步','行走弓箭步','側弓箭步','槓鈴弓箭步','後跨步弓箭步','啞鈴登階']],
    ['硬舉／髖鉸鏈', ['羅馬尼亞硬舉','直腿硬舉','相撲硬舉','早安式','啞鈴羅馬尼亞硬舉','單腳羅馬尼亞硬舉','壺鈴擺盪']],
    ['腿彎舉', ['腿彎舉（臥式）','腿彎舉（坐式）','站姿腿彎舉','北歐腿彎舉','臀腿機']],
    ['臀／髖', ['臀推','臀橋','槓鈴臀橋','單腳臀橋','繩索臀踢','蚌式開合','髖外展機','髖內收機']],
    ['小腿', ['小腿提踵（站姿）','小腿提踵（坐姿）','驢式提踵','腿推機提踵']],
  ],
  shoulders: [
    ['肩推', ['啞鈴肩推','槓鈴肩推','站姿槓鈴肩推（軍式推舉）','Arnold推舉','單臂啞鈴肩推','站姿啞鈴肩推','史密斯機肩推','坐姿肩推機','繩索肩推','借力推舉','壺鈴肩推','倒立伏地挺身']],
    ['側平舉／直立划船', ['側平舉','坐姿側平舉','側臥側平舉','上斜側平舉','繩索側平舉','機械側平舉','Y字上舉','直立划船','繩索直立划船','啞鈴直立划船']],
    ['前平舉', ['前平舉','繩索前平舉','槓片前平舉','槓鈴前平舉']],
    ['後三角', ['後三角啞鈴飛鳥','俯臥後三角飛鳥','繩索後三角飛鳥','反向蝴蝶機','臉拉','繩索後三角划船','彈力帶擴胸（Pull-Apart）']],
    ['聳肩', ['啞鈴聳肩','槓鈴聳肩','繩索聳肩']],
    ['旋轉肌', ['古巴推舉','繩索外旋','彈力帶外旋']],
  ],
  biceps: [
    ['一般彎舉', ['啞鈴彎舉','槓鈴彎舉','EZ槓彎舉','窄握EZ槓彎舉','寬握槓鈴彎舉','拖曳彎舉','佐特曼彎舉','上斜啞鈴彎舉','坐姿啞鈴彎舉','繩索彎舉','單臂繩索彎舉','高位繩索彎舉']],
    ['錘式／反握', ['錘式彎舉','斜板錘式彎舉','跨體錘式彎舉','繩索錘式彎舉','牧師椅錘式彎舉','反握彎舉','反握繩索彎舉']],
    ['牧師椅／集中', ['斜板彎舉（牧師凳）','托臂彎舉','集中彎舉','蜘蛛彎舉','繩索牧師椅彎舉','機械彎舉']],
    ['前臂', ['腕彎舉','反向腕彎舉','捲腕器']],
    ['其他', ['對握引體向上']],
  ],
  triceps: [
    ['下壓', ['繩索三頭下壓','直桿三頭下壓','反握三頭下壓','V把三頭下壓','機械三頭下壓']],
    ['過頭伸展', ['啞鈴三頭伸展（單手）','啞鈴三頭伸展（雙手）','過頭繩索伸展','坐姿槓鈴過頭伸展','站姿槓鈴過頭伸展']],
    ['仰臥伸展', ['法式彎舉（EZ槓）','法式彎舉（啞鈴）','上斜槓鈴三頭伸展','下斜啞鈴三頭伸展','仰臥繩索三頭伸展','泰特推（Tate Press）']],
    ['窄握推', ['窄握臥推','JM推','窄握EZ槓臥推','窄握啞鈴臥推','史密斯機窄握臥推']],
    ['撐體', ['雙槓撐體（三頭）','吊環撐體','板凳撐體','負重板凳撐體','撐體機']],
    ['踢回／單臂', ['三頭踢回（Kickback）','單臂繩索三頭伸展']],
  ],
  core: [
    ['捲腹', ['仰臥起坐','捲腹','下斜捲腹','負重捲腹','V字起身','抗力球捲腹','繩索捲腹','捲腹機']],
    ['舉腿（下腹）', ['反向捲腹','下斜反向捲腹','仰臥舉腿','剪刀腳','懸吊舉腿','懸吊屈膝舉腿','懸吊屈體上舉','坐姿收腿','抗力球收膝','繩索反向捲腹']],
    ['旋轉／側腹', ['自行車捲腹','俄羅斯轉體','側捲腹','啞鈴側彎','槓片轉體','地雷管轉體','繩索伐木','壺鈴風車']],
    ['穩定', ['平板支撐','側平板','動態平板','死蟲','超人式','山式爬行','健腹輪','帕洛夫推（Pallof Press）','藥球砸地']],
  ],
};
const PRESET_EXERCISES = Object.fromEntries(Object.entries(PRESET_GROUPS).map(([p, gs]) => [p, gs.flatMap(g => g[1])]));

const IMG_BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';
const IMG_EXT  = '/0.jpg';

// ── Helpers ────────────────────────────────────────────────────────────────

function toLocalStr(d) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function getTodayStr() { return toLocalStr(new Date()); }
function currentTimeStr() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
}
// Tabler 圖示（assets/icons/<name>.svg），以 CSS mask 著色、跟隨文字色
function icStyle(name) { return `-webkit-mask-image:url(assets/icons/${name}.svg);mask-image:url(assets/icons/${name}.svg)`; }
function ic(name, cls = '') { return `<i class="ic ${cls}" style="${icStyle(name)}" aria-hidden="true"></i>`; }
function escHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

function formatDate(d) {
  const dt = new Date(d + 'T00:00:00');
  const days = ['日','一','二','三','四','五','六'];
  return `${dt.getFullYear()}年${dt.getMonth()+1}月${dt.getDate()}日（週${days[dt.getDay()]}）`;
}
function formatDateShort(d) {
  const dt = new Date(d + 'T00:00:00');
  const days = ['日','一','二','三','四','五','六'];
  return `${dt.getMonth()+1}/${dt.getDate()} 週${days[dt.getDay()]}`;
}
function daysAgo(dateStr) {
  const diff = Math.floor((Date.now() - new Date(dateStr+'T00:00:00').getTime()) / 86400000);
  return diff === 0 ? '今天' : diff === 1 ? '昨天' : `${diff} 天前`;
}
function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2200);
}

let _savedScrollY = 0;
function lockScroll() {
  _savedScrollY = window.scrollY;
  document.body.style.top = `-${_savedScrollY}px`;
  document.body.classList.add('scroll-locked');
}
function unlockScroll() {
  document.body.classList.remove('scroll-locked');
  document.body.style.top = '';
  window.scrollTo(0, _savedScrollY);
}

function getTypeInfo(id) { return WORKOUT_TYPES.find(t => t.id === id) || { label: id, icon: 'barbell' }; }
function getPartLabel(id) { return (BODY_PARTS.find(p => p.id === id) || { label: id }).label; }

// Unit helpers — stores always in kg, displays in user preference
function getUnit() { return localStorage.getItem('weightUnit') || 'kg'; }
function setUnit(u) { localStorage.setItem('weightUnit', u); }
function kgToDisplay(kg) {
  if (kg === '' || kg === null || kg === undefined) return '';
  const n = parseFloat(kg);
  if (isNaN(n)) return '';
  return getUnit() === 'lbs' ? Math.round(n * 2.20462 * 10) / 10 : n;
}
function displayToKg(val) {
  const n = parseFloat(val);
  if (isNaN(n)) return 0;
  return getUnit() === 'lbs' ? Math.round(n / 2.20462 * 100) / 100 : n;
}
function unitLabel() { return getUnit() === 'lbs' ? '磅' : 'kg'; }

function kgToDisplayUnit(kg, unit) {
  if (kg === '' || kg === null || kg === undefined) return '';
  const n = parseFloat(kg); if (isNaN(n) || !isFinite(n)) return '';
  return unit === 'lbs' ? Math.round(n * 2.20462 * 10) / 10 : n;
}
function displayToKgUnit(val, unit) {
  const n = parseFloat(val); if (isNaN(n)) return 0;
  return unit === 'lbs' ? Math.round(n / 2.20462 * 100) / 100 : n;
}
function unitLabelFor(unit) { return unit === 'lbs' ? '磅' : 'kg'; }
function timeToMins(t) { const [h,m] = t.split(':').map(Number); return h*60+m; }
function calcDuration(s, e) {
  if (!s || !e) return null;
  let d = timeToMins(e) - timeToMins(s);
  if (d < 0) d += 1440;
  return d > 0 && d <= 600 ? d : null;
}

// ── 示範媒體 ────────────────────────────────────────────────────────────────
// 優先序：本地 exercises-dataset GIF → free-exercise-db 遠端靜態圖 → YouTube 按鈕。
// 本地資料集不隨 repo 散布（媒體 © Gym visual），線上版會自動 fallback 到遠端圖。
const EX_INDEX_BY_ID = {};
(window.EXERCISE_INDEX || []).forEach(e => { EX_INDEX_BY_ID[e.id] = e; });

function _mapEntry(name) { return (window.EXERCISE_MAP || {})[name] || null; }

function getDemoSources(name) {
  const m = _mapEntry(name), srcs = [];
  const ex = m && m.l ? EX_INDEX_BY_ID[m.l] : null;
  if (ex && ex.m) srcs.push('exercises-dataset/videos/' + ex.m + '.gif');
  if (m && m.f) srcs.push(IMG_BASE + m.f + IMG_EXT);
  return srcs;
}
function getThumbSources(name) {
  const m = _mapEntry(name), srcs = [];
  const ex = m && m.l ? EX_INDEX_BY_ID[m.l] : null;
  if (ex && ex.m) srcs.push('exercises-dataset/images/' + ex.m + '.jpg');
  if (m && m.f) srcs.push(IMG_BASE + m.f + IMG_EXT);
  return srcs;
}
// 載入失敗時輪替下一個來源（data-next 以 | 分隔）
function _demoNext(img) {
  const rest = (img.dataset.next || '').split('|').filter(Boolean);
  if (rest.length) { img.dataset.next = rest.slice(1).join('|'); img.src = rest[0]; }
  else img.parentNode.innerHTML = '<div class="gif-fail">示意圖載入失敗</div>';
}
function _thumbNext(img) {
  const rest = (img.dataset.next || '').split('|').filter(Boolean);
  if (rest.length) { img.dataset.next = rest.slice(1).join('|'); img.src = rest[0]; }
  else img.outerHTML = '<span class="ex-thumb-icon">' + ic('barbell', 'ic-lg') + '</span>';
}
function _demoLoaded(img) {
  const prev = img.previousElementSibling;
  if (prev && prev.classList.contains('gif-loading')) prev.remove();
  const attr = document.getElementById('demo-attr');
  if (attr) attr.textContent = img.src.includes('exercises-dataset')
    ? '示範動畫 © Gym visual — gymvisual.com'
    : '示範圖：free-exercise-db（Public Domain）';
}

function showDemo(name) {
  if (document.getElementById('demo-modal')) return;
  lockScroll();
  const srcs = getDemoSources(name);
  const ytUrl = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(name + ' 健身 教學 示範');
  const esc = name.replace(/&/g,'&amp;').replace(/"/g,'&quot;');

  const el = document.createElement('div');
  el.id = 'demo-modal';
  el.className = 'modal-overlay';
  el.innerHTML = `
    <div class="modal-card">
      <div class="modal-header">
        <span class="modal-title">${esc}</span>
        <button class="modal-close" onclick="closeDemo()" aria-label="關閉">${ic('x')}</button>
      </div>
      <div class="modal-gif-wrap" id="gif-wrap">
        ${srcs.length
          ? `<div class="gif-loading">載入中…</div>
             <img src="${srcs[0]}" data-next="${srcs.slice(1).join('|')}" alt="${esc}" class="ex-gif"
               onload="_demoLoaded(this)"
               onerror="_demoNext(this)">`
          : '<div class="gif-fail">此動作暫無示意圖</div>'}
      </div>
      <div id="demo-attr" class="demo-attr"></div>
      <a href="${ytUrl}" target="_blank" class="btn btn-outline" style="margin:12px 0 0">▶ YouTube 教學影片</a>
    </div>`;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('open'));
}

function closeDemo() {
  const el = document.getElementById('demo-modal');
  if (!el) return;
  unlockScroll();
  el.classList.remove('open');
  setTimeout(() => el.remove(), 250);
}

// Stats
function getStreak() {
  const days = new Set(DB.all().map(w => w.date));
  const d = new Date();
  if (!days.has(toLocalStr(d))) d.setDate(d.getDate() - 1);
  let s = 0;
  while (days.has(toLocalStr(d))) { s++; d.setDate(d.getDate() - 1); }
  return s;
}
function getWeekStats() {
  const today = new Date(), dow = today.getDay();
  const mon = new Date(today);
  mon.setDate(today.getDate() - (dow === 0 ? 6 : dow - 1));
  mon.setHours(0,0,0,0);
  const weekDates = Array.from({length:7}, (_,i) => {
    const d = new Date(mon); d.setDate(mon.getDate()+i); return toLocalStr(d);
  });
  const workoutDays = new Set(DB.all().map(w => w.date));
  return { weekDates, workoutDays, weekCount: weekDates.filter(d => workoutDays.has(d)).length };
}

// ── Database ───────────────────────────────────────────────────────────────

const DB = {
  KEY: 'fitnessApp_v1',
  // 記憶體快取：一次渲染會呼叫 _load 數十次（進度頁約 30 次），每次 JSON.parse 全部紀錄太慢。
  // 只有 _save 與其他分頁的 storage 事件會更新／作廢快取；呼叫端修改回傳物件前必須自行複製（現有程式皆如此）
  _cache: null,
  _load() {
    if (this._cache) return this._cache;
    try {
      const d = JSON.parse(localStorage.getItem(this.KEY)) || {};
      if (!Array.isArray(d.workouts)) d.workouts = [];
      if (!d.custom || typeof d.custom !== 'object') d.custom = {};
      return (this._cache = d);
    } catch { return {workouts:[],custom:{}}; }
  },
  _save(d) {
    try { localStorage.setItem(this.KEY, JSON.stringify(d)); this._cache = d; return true; }
    catch(e) { this._cache = null; showToast('儲存失敗：裝置空間不足，請清理瀏覽器資料'); return false; }
  },
  // 雲端同步：改資料的方法都要蓋時間（workout.updatedAt／profileUpdatedAt）、刪除記墓碑，並通知 Sync（js/sync.js）
  _sync(id) { if (window.Sync) id ? Sync.touch(id) : Sync.touchProfile(); },
  addWorkout(w)   { const d=this._load(); d.workouts.push({ ...w, updatedAt: Date.now() }); this._save(d); this._sync(w.id); },
  updateWorkout(id, patch) {
    const d = this._load();
    const i = d.workouts.findIndex(w => w.id === id);
    if (i >= 0) { d.workouts[i] = {...d.workouts[i], ...patch, updatedAt: Date.now()}; this._save(d); this._sync(id); }
  },
  deleteWorkout(id) {
    const d=this._load(); d.workouts=d.workouts.filter(w=>w.id!==id);
    d.deleted = { ...(d.deleted || {}), [id]: Date.now() };
    this._save(d); this._sync(id);
  },
  forDate(date) { return this._load().workouts.filter(w => w.date === date); },
  all()         { return this._load().workouts.sort((a,b) => b.date.localeCompare(a.date)); },
  // ownOnly：略過只含別部位超級組分送過來（from）的紀錄，給「帶入上次紀錄」用
  lastForPart(part, ownOnly) {
    return this._load().workouts
      .filter(w => w.type==='weight' && w.bodyPart===part && (!ownOnly || (w.exercises || []).some(ex => !ex.from)))
      .sort((a,b) => b.date.localeCompare(a.date))[0] || null;
  },
  customEx(part) { return this._load().custom[part] || []; },
  // listTs[kind][part][name] = {a: 新增時間, d: 刪除時間}：讓刪除能跨裝置同步、不被聯集合併加回來（js/sync.js mergeLists）
  _stampList(d, kind, part, name, field, t) {
    const lt = d.listTs || {}, k = lt[kind] || {}, p = k[part] || {};
    return { ...lt, [kind]: { ...k, [part]: { ...p, [name]: { ...(p[name] || {}), [field]: t } } } };
  },
  addCustomEx(part, name) {
    const d=this._load();
    if ((d.custom[part] || []).includes(name)) return;
    const t = Date.now();
    this._save({ ...d, custom: { ...d.custom, [part]: [...(d.custom[part] || []), name] },
      listTs: this._stampList(d, 'custom', part, name, 'a', t), profileUpdatedAt: t });
    this._sync();
  },
  // 只從可選清單移除，不動任何訓練紀錄；一併取消收藏（不留殭屍收藏）
  removeCustomEx(part, name) {
    const d = this._load(), t = Date.now();
    const next = { ...d, custom: { ...d.custom, [part]: (d.custom[part] || []).filter(n => n !== name) },
      listTs: this._stampList(d, 'custom', part, name, 'd', t), profileUpdatedAt: t };
    const fav = (d.favorites || {})[part] || [];
    if (fav.includes(name)) {
      next.favorites = { ...d.favorites, [part]: fav.filter(n => n !== name) };
      next.listTs = this._stampList(next, 'favorites', part, name, 'd', t);
    }
    this._save(next); this._sync();
  },
  // 最愛：結構同 custom（{部位: [名稱]}），新增／取消時間同樣記在 listTs，跨裝置同步才不會被加回來
  favorites(part) { return (this._load().favorites || {})[part] || []; },
  isFavorite(part, name) { return this.favorites(part).includes(name); },
  toggleFavorite(part, name) {
    const d = this._load(), t = Date.now(), cur = (d.favorites || {})[part] || [], on = !cur.includes(name);
    this._save({ ...d, favorites: { ...(d.favorites || {}), [part]: on ? [...cur, name] : cur.filter(n => n !== name) },
      listTs: this._stampList(d, 'favorites', part, name, on ? 'a' : 'd', t), profileUpdatedAt: t });
    this._sync();
    return on;
  },
  // 曾經新增後又刪除的自訂動作（「上次使用」要隱藏它）
  isRemovedCustom(part, name) {
    const v = ((this._load().listTs || {}).custom || {})[part]?.[name];
    return !!v && (v.d || 0) > (v.a || 0);
  },
  getAvatar() { return this._load().avatar || null; },
  // 體重時間序列；無紀錄時以 avatar 建檔體重補一筆（建檔日），維持純函數推導
  getBodyWeights() {
    const d = this._load();
    if (Array.isArray(d.bodyWeights) && d.bodyWeights.length) return d.bodyWeights;
    if (d.avatar) return [{ date: toLocalStr(new Date(d.avatar.createdAt || Date.now())), weight: d.avatar.weight }];
    return [];
  },
  addBodyWeight(date, weight) {
    const d = this._load();
    if (!Array.isArray(d.bodyWeights)) d.bodyWeights = this.getBodyWeights();
    d.bodyWeights = d.bodyWeights.filter(e => e.date !== date);
    d.bodyWeights.push({ date, weight });
    d.bodyWeights.sort((a, b) => a.date.localeCompare(b.date));
    if (d.avatar) d.avatar.weight = weight;
    d.profileUpdatedAt = Date.now();
    this._save(d); this._sync();
  },
  getRestPeriods() { const d = this._load(); return Array.isArray(d.restPeriods) ? d.restPeriods : []; },
  setRestPeriods(ps) { const d = this._load(); d.restPeriods = ps; d.profileUpdatedAt = Date.now(); this._save(d); this._sync(); },
  saveAvatar(a) {
    const d = this._load();
    d.avatar = { ...(d.avatar || {}), ...a };
    d.profileUpdatedAt = Date.now();
    this._save(d); this._sync();
  },
  getExerciseHistory(name) {
    return this._load().workouts
      .filter(w => w.type === 'weight' && (w.exercises || []).some(e => e.name === name))
      .sort((a, b) => a.date.localeCompare(b.date))
      // 同一天同一動作可能有多種模式（一般組＋超級組）：每個模式各一筆，熱身組不算
      .flatMap(w => (w.exercises || []).filter(e => e.name === name).map(ex => {
        const sets = Engine.workSets(ex);
        if (!sets.length) return null;
        const maxW = Math.max(0, ...sets.map(s => parseFloat(s.weight) || 0));
        const maxR = Math.max(0, ...sets.map(s => parseInt(s.reps) || 0));
        return { date: w.date, mode: Engine.exMode(ex), maxWeight: maxW, totalVol: Engine.exVolume(ex), maxReps: maxR, text: setsSummaryHtml(ex) };
      })).filter(Boolean);
  },
};

// 個人紀錄（純函數由全部紀錄重算，各模式分開；規則見 Engine.computePR）
// 回傳 {weight, reps, date, segs?}；weight 一律 kg（顯示端再換算），date 為達成該 PR 的日期
function computePR(name, mode = 'normal') {
  const pr = Engine.computePR(DB._load().workouts, name, mode);
  return pr && pr.weight > 0 ? pr : null;
}

// 是否刷新 PR（突破最高重量，或在最高重量下刷新次數）
function isNewPR(after, before) {
  if (!after || after.weight <= 0) return false;
  if (!before) return true;
  return after.weight > before.weight || (after.weight === before.weight && after.reps > before.reps);
}

// ── 訓練模式（熱身／超級組／巨人組／休息暫停／遞減組）────────────────────────
// 資料格式見 js/engine.js「訓練模式」。跨部位：草稿裡別部位的動作帶 part；
// 存檔時寫進該部位當天的紀錄並標 from＝發起的部位（例：胸部畫面的超級組，划船存進背部、from: 'chest'）。
const MODE_LABEL = { normal: '一般', super: '超級組', giant: '巨人組', rp: '休息暫停', drop: '遞減組' };
const MODE_SHORT = { normal: '一般', super: '超級', giant: '巨人', rp: '休停', drop: '遞減' };
const MODE_SIZE  = { super: 2, giant: 3, rp: 1, drop: 1 };
const isGroupMode = m => m === 'super' || m === 'giant';
// 一行摘要（檢視用，不含熱身）：一般「90 kg 8・7・6」、休息暫停「32 kg 8+3・7+2」（・＝下一組）、遞減「60→45→30 kg・26・24 下」
function setsSummary(ex) {
  const u = ex.unit || 'kg', ul = unitLabelFor(u), m = Engine.exMode(ex);
  const num = s => ({ w: parseFloat(s.weight) || 0, r: parseInt(s.reps) || 0 });
  const ws = Engine.workSets(ex).map(num);
  if (!ws.length) return '只有熱身';
  const wt = w => w > 0 ? kgToDisplayUnit(w, u) : '自重';
  if (Engine.isSegMode(m)) {
    const gs = Engine.segGroups(ex).map(g => g.map(num));
    if (m === 'rp') {
      const reps = g => g.map(s => s.r).join('+');
      if (ws.every(s => s.w === ws[0].w)) return `${wt(ws[0].w)}${ws[0].w > 0 ? ' ' + ul : ''}　${gs.map(reps).join('・')}`;
      return `${gs.map(g => g.every(s => s.w === g[0].w) ? `${wt(g[0].w)}×${g.length > 1 ? `(${reps(g)})` : reps(g)}` : g.map(s => `${wt(s.w)}×${s.r}`).join('+')).join('・')} ${ul}`;
    }
    const chain = g => g.map(s => wt(s.w)).join('→'), sum = g => g.reduce((t, s) => t + s.r, 0);
    if (gs.every(g => chain(g) === chain(gs[0]))) return `${chain(gs[0])} ${ul}・${gs.map(sum).join('・')} 下`;
    return gs.map(g => `${chain(g)} ${ul} ${sum(g)} 下`).join('・');
  }
  const same = ws.every(s => s.w === ws[0].w);
  return same ? `${wt(ws[0].w)}${ws[0].w > 0 ? ' ' + ul : ''}　${ws.map(s => s.r).join('・')}`
              : `${ws.map(s => `${wt(s.w)}×${s.r}`).join('・')} ${ul}`;
}
// 摘要的 HTML：只在「・」之間換行，不會把一組拆成兩行
function setsSummaryHtml(ex) {
  const p = setsSummary(ex).split('・');
  return p.map((t, i) => `<span class="nb">${t}${i < p.length - 1 ? '・' : ''}</span>`).join('<wbr>');
}
// 一筆訓練的訓練量（kg）：不含熱身組
function workoutVolume(w) { return (w.exercises || []).reduce((t, ex) => t + Engine.exVolume(ex), 0); }

// 複製一個動作（保留模式欄位；sets 保留原值，草稿中可能是字串）
function cloneEx(ex) {
  const c = { name: ex.name, unit: ex.unit || 'kg',
    sets: (ex.sets || []).map(s => {
      const o = { weight: s.weight, reps: s.reps };
      if (s.warm) o.warm = true;
      if (s.g != null) o.g = s.g;
      return o;
    }) };
  ['mode', 'gid', 'part', 'from', 'rest'].forEach(k => { if (ex[k] != null) c[k] = ex[k]; });
  return c;
}
// 存檔前整理：數字化、去掉空組；超級組／巨人組以「輪」為單位，整輪都空才刪，保持各動作的輪對齊
function cleanExercises(list) {
  // 有填次數才算數：新增一輪／下一段會先帶入重量，沒做的那輪不能存成「×0」
  const filled = s => s.reps !== '' && s.reps != null && parseInt(s.reps) > 0;
  const num = s => s.warm ? { weight: parseFloat(s.weight) || 0, reps: parseInt(s.reps) || 0, warm: true }
                          : { weight: parseFloat(s.weight) || 0, reps: parseInt(s.reps) || 0 };
  const out = [];
  const doneGid = new Set();
  (list || []).forEach(ex => {
    if (isGroupMode(ex.mode) && ex.gid) {
      if (doneGid.has(ex.gid)) return;
      doneGid.add(ex.gid);
      const mem = list.filter(e => e.gid === ex.gid);
      const n = Math.max(...mem.map(m => m.sets.length));
      const keep = [...Array(n).keys()].filter(r => mem.some(m => m.sets[r] && filled(m.sets[r])));
      if (!keep.length) return;
      mem.forEach(m => { const c = cloneEx(m); c.sets = keep.map(r => num(m.sets[r] || { weight: '', reps: '' })); out.push(c); });
      return;
    }
    const c = cloneEx(ex);
    if (Engine.isSegMode(c.mode)) {
      // 先分組再去掉沒做的段，組別才不會錯位；休息暫停第二段沒填重量＝跟第一段一樣
      const groups = _normSegs(c);
      if (c.mode === 'rp') groups.forEach(g => g.forEach((s, k) => { if (k && s.weight === '') s.weight = g[0].weight; }));
      c.sets = groups.map(g => g.filter(filled)).filter(g => g.length)
        .flatMap((g, gi) => g.map(s => ({ ...num(s), g: gi })));
    } else c.sets = c.sets.filter(filled).map(num);
    if (c.sets.length) out.push(c);
  });
  return out;
}
// 讀出某部位紀錄給編輯／帶入：自己的動作 ＋ 同一天別部位裡 from＝這個部位的動作（放回原超級組旁邊）
// newGid：從過去紀錄帶入時換新的組別 id
function loadPartExercises(w, part, newGid) {
  if (!w) return [];
  const own = (w.exercises || []).filter(ex => !ex.from).map(cloneEx);
  const foreign = [];
  DB.forDate(w.date).forEach(o => {
    if (o.id === w.id || o.type !== 'weight') return;
    (o.exercises || []).forEach(ex => {
      if (ex.from !== part) return;
      const c = cloneEx(ex); delete c.from; c.part = o.bodyPart; foreign.push(c);
    });
  });
  const list = [];
  own.forEach(ex => list.push(ex));
  foreign.forEach(f => {
    let at = -1; list.forEach((e, i) => { if (e.gid && e.gid === f.gid) at = i; });
    if (at >= 0) list.splice(at + 1, 0, f); else list.push(f);
  });
  if (newGid) {
    const map = {};
    list.forEach(ex => { if (ex.gid) ex.gid = map[ex.gid] || (map[ex.gid] = genId()); });
  }
  return list;
}
// 寫入發起部位 home 的紀錄，並把別部位的動作分送到各自部位當天的紀錄
// meta：{timestamp, startTime, endTime?, duration}；editId：編輯既有紀錄時的 id
function writePartWorkouts(date, home, exercises, meta, editId) {
  const all = DB.forDate(date).filter(w => w.type === 'weight');
  const strip = ex => { const c = cloneEx(ex); delete c.part; delete c.from; return c; };
  const homeW = editId ? all.find(w => w.id === editId) : all.find(w => w.bodyPart === home);
  const own = exercises.filter(ex => !ex.part || ex.part === home).map(strip);
  const kept = homeW ? (homeW.exercises || []).filter(ex => ex.from && ex.from !== home) : [];
  const homeEx = [...own, ...kept];
  if (homeW) {
    if (homeEx.length) DB.updateWorkout(homeW.id, { ...meta, bodyPart: home, exercises: homeEx, startTime: homeW.startTime || meta.startTime });
    else DB.deleteWorkout(homeW.id);
  } else if (homeEx.length) {
    DB.addWorkout({ id: genId(), date, type: 'weight', bodyPart: home, exercises: homeEx, ...meta });
  }
  const parts = new Set(exercises.filter(ex => ex.part && ex.part !== home).map(ex => ex.part));
  all.forEach(w => { if (w !== homeW && (w.exercises || []).some(ex => ex.from === home)) parts.add(w.bodyPart); });
  parts.forEach(p => {
    const pw = all.find(w => w.bodyPart === p && w !== homeW);
    const list = [...(pw ? (pw.exercises || []).filter(ex => ex.from !== home) : []),
      ...exercises.filter(ex => ex.part === p).map(ex => ({ ...strip(ex), from: home }))];
    if (pw) { if (list.length) DB.updateWorkout(pw.id, { exercises: list }); else DB.deleteWorkout(pw.id); }
    else if (list.length) DB.addWorkout({ id: genId(), date, type: 'weight', bodyPart: p, exercises: list, ...meta });
  });
}
// 存檔前後比對 PR：回傳刷新紀錄的「動作（模式）」名稱
function prSnapshot(exercises) {
  const snap = {};
  exercises.forEach(ex => { const m = Engine.exMode(ex), k = ex.name + '|' + m; if (!(k in snap)) snap[k] = computePR(ex.name, m); });
  return snap;
}
function newPRNames(before) {
  return Object.keys(before).filter(k => {
    const [name, m] = k.split('|');
    return isNewPR(computePR(name, m), before[k]);
  }).map(k => { const [name, m] = k.split('|'); return m === 'normal' ? name : `${name}（${MODE_LABEL[m]}）`; });
}

// ── 訓練 Session（進行中訓練持久化；支援多部位、重開還原、鎖導覽）──────────────
const Session = {
  KEY: 'fitnessApp_session_v1',
  _load() { try { return JSON.parse(localStorage.getItem(this.KEY)) || null; } catch { return null; } },
  _save(s) { try { localStorage.setItem(this.KEY, JSON.stringify(s)); } catch (e) { showToast('儲存失敗：裝置空間不足'); } },
  isActive() { return !!this._load(); },
  get() { return this._load(); },
  start(date) {
    const s = { date, startedAt: Date.now(), startStr: currentTimeStr(), parts: [], view: { screen: 'selectBodyPart', part: null } };
    this._save(s);
    return s;
  },
  setView(screen, part) {
    const s = this._load(); if (!s) return;
    s.view = { screen, part: part || null }; this._save(s);
  },
  savePartDraft(part, exercises) {
    const s = this._load(); if (!s || !part) return;
    const entry = { part, exercises: (exercises || []).map(cloneEx) };
    const i = s.parts.findIndex(p => p.part === part);
    if (i >= 0) s.parts[i] = entry; else s.parts.push(entry);
    this._save(s);
  },
  getPartDraft(part) {
    const s = this._load(); if (!s) return null;
    return s.parts.find(p => p.part === part) || null;
  },
  // 已有實際資料（填了重量或次數）的部位集合
  recordedParts() {
    const s = this._load(); if (!s) return new Set();
    return new Set(s.parts
      .filter(p => p.exercises.some(ex => (ex.sets || []).some(st => st.weight !== '' || st.reps !== '')))
      .map(p => p.part));
  },
  end() { try { localStorage.removeItem(this.KEY); } catch {} },
};

// ── Rest Timer (nav-based) ─────────────────────────────────────────────────

const RestTimer = {
  _interval: null, _remaining: 0,
  getDefault() { return parseInt(localStorage.getItem('restSecs') || '90'); },
  setDefault(s) { localStorage.setItem('restSecs', String(s)); },
  isRunning() { return !!this._interval; },
  start(secs) {
    if (this._interval) { clearInterval(this._interval); this._interval = null; }
    this._remaining = secs ?? this.getDefault();
    this._updateNav();
    this._interval = setInterval(() => {
      this._remaining--;
      if (this._remaining <= 0) {
        this._remaining = 0; this._beep(); this._vibrate();
        this._updateNav(); _updateTimerSheet();
        setTimeout(() => { clearInterval(this._interval); this._interval = null; this._updateNav(); _updateTimerSheet(); }, 2500);
      } else { this._updateNav(); _updateTimerSheet(); }
    }, 1000);
  },
  stop() {
    if (this._interval) { clearInterval(this._interval); this._interval = null; }
    this._remaining = 0;
    this._updateNav(); _updateTimerSheet();
  },
  add(s) { this._remaining = Math.max(5, this._remaining + s); this._updateNav(); _updateTimerSheet(); },
  _updateNav() {
    const btn  = document.getElementById('timer-nav-btn');
    const icon = document.getElementById('timer-nav-icon');
    const lbl  = document.getElementById('timer-nav-label');
    if (!btn) return;
    const s = this._remaining, m = Math.floor(s/60), sec = s%60;
    btn.classList.toggle('timer-nav-active', s > 0 || this.isRunning());
    // 圖示是 CSS mask（不能放文字）：倒數時把秒數放在標籤，完成時換成勾勾圖示
    const done = s === 0 && this.isRunning();
    icon.style.cssText = icStyle(done ? 'check' : 'stopwatch');
    lbl.textContent = s > 0 ? `${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}` : done ? '完成！' : '計時';
  },
  _beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0,0.25,0.5].forEach(t => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.frequency.value = 880; o.type = 'sine';
        g.gain.setValueAtTime(0.45, ctx.currentTime+t);
        g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime+t+0.18);
        o.start(ctx.currentTime+t); o.stop(ctx.currentTime+t+0.2);
      });
    } catch {}
  },
  _vibrate() { try { navigator.vibrate?.([200,100,200]); } catch {} },
};

// ── Timer Bottom Sheet ─────────────────────────────────────────────────────

function timerNavTap() {
  if (document.getElementById('timer-sheet')) { closeTimerSheet(); return; }
  lockScroll();
  const overlay = Object.assign(document.createElement('div'), {id:'t-overlay', className:'overlay'});
  overlay.onclick = closeTimerSheet;
  const sheet = Object.assign(document.createElement('div'), {id:'timer-sheet', className:'bottom-sheet'});
  sheet.innerHTML = `
    <div class="sheet-handle"></div>
    <div class="sheet-top">
      <span class="sheet-title">組間休息</span>
      <button class="sheet-close" onclick="closeTimerSheet()" aria-label="關閉">${ic('x')}</button>
    </div>
    <div id="timer-body" style="padding:0 20px 28px"></div>`;
  document.body.appendChild(overlay);
  document.body.appendChild(sheet);
  _updateTimerSheet();
  requestAnimationFrame(() => { overlay.classList.add('open'); sheet.classList.add('open'); });
}

function closeTimerSheet() {
  unlockScroll();
  ['timer-sheet','t-overlay'].forEach(id => {
    const el = document.getElementById(id); if (!el) return;
    el.classList.remove('open'); setTimeout(() => el.remove(), 300);
  });
}

function _updateTimerSheet() {
  const el = document.getElementById('timer-body'); if (!el) return;
  const s = RestTimer._remaining, m = Math.floor(s/60), sec = s%60;
  const def = RestTimer.getDefault(), running = RestTimer.isRunning();
  const pct = running && def > 0 ? Math.min(100,(s/def)*100) : (s===0?0:100);
  el.innerHTML = `
    <div class="ts-display${s===0&&!running?' ts-done':''}">
      <div class="ts-time">${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}</div>
      <div class="ts-bar-bg"><div class="ts-bar-fg" style="width:${pct}%"></div></div>
    </div>
    <div class="ts-presets">
      ${[60,90,120,180].map(t=>`<button class="ts-preset${def===t?' active':''}" onclick="RestTimer.setDefault(${t});RestTimer.start(${t})">${t===60?'1分':t===90?'1分30':t===120?'2分':'3分'}</button>`).join('')}
    </div>
    <div class="ts-controls">
      <button class="ts-adj" onclick="RestTimer.add(-15)">-15s</button>
      <button class="ts-main" onclick="${running?'RestTimer.stop()':'RestTimer.start()'}">${running?'停止':'開始'}</button>
      <button class="ts-adj" onclick="RestTimer.add(30)">+30s</button>
    </div>`;
}

// ── SVG Line Chart ──────────────────────────────────────────────────────────

function buildSvgLineChart(series, { color = '#4ade80' } = {}) {
  const clean = series.filter(s => isFinite(s.value));
  if (clean.length < 2) return '<div style="text-align:center;color:var(--text-secondary);font-size:13px;padding:12px 0">資料不足，至少需要 2 筆記錄</div>';
  series = clean;
  const W = 320, H = 160, pad = { t: 16, r: 16, b: 32, l: 44 };
  const iW = W - pad.l - pad.r, iH = H - pad.t - pad.b;
  const vals = series.map(s => s.value);
  const minV = Math.min(...vals), maxV = Math.max(...vals), rng = maxV - minV || 1;
  const pts = series.map((s, i) => ({
    x: pad.l + (i / (series.length - 1)) * iW,
    y: pad.t + iH - ((s.value - minV) / rng) * iH,
    label: s.label, value: s.value,
  }));
  const pathD = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const fillPts = [...pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`),
    `${pts[pts.length-1].x.toFixed(1)},${(pad.t+iH).toFixed(1)}`,
    `${pts[0].x.toFixed(1)},${(pad.t+iH).toFixed(1)}`].join(' ');
  const yLabels = [0,1,2].map(i => {
    const v = minV + (i/2)*rng, yy = pad.t + iH - (i/2)*iH;
    return `<text x="${pad.l-6}" y="${yy+4}" class="ct-lbl" text-anchor="end">${Math.round(v)}</text>`;
  }).join('');
  const step = Math.ceil(series.length / 5);
  const xLabels = pts.filter((_,i) => i % step === 0 || i === pts.length-1).map(p =>
    `<text x="${p.x.toFixed(1)}" y="${pad.t+iH+18}" class="ct-lbl" text-anchor="middle">${p.label}</text>`
  ).join('');
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">
    <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${pad.t+iH}" stroke="var(--border)" stroke-width="1"/>
    <line x1="${pad.l}" y1="${pad.t+iH}" x2="${pad.l+iW}" y2="${pad.t+iH}" stroke="var(--border)" stroke-width="1"/>
    ${yLabels}${xLabels}
    <polygon points="${fillPts}" fill="${color}" fill-opacity="0.12"/>
    <path d="${pathD}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="miter"/>
    ${pts.map(p=>`<rect x="${(p.x-3).toFixed(1)}" y="${(p.y-3).toFixed(1)}" width="6" height="6" fill="${color}"/>`).join('')}
  </svg>`;
}

// ── Navigation ─────────────────────────────────────────────────────────────

const stack = [];
let _navBack = false;   // App.back() 設 true：返回上一頁不播視窗展開（返回要快）
let currentScreen = 'home', currentParams = {};

const App = {
  goTo(screen, params) {
    if (!Session.isActive() && currentScreen === 'addExercises' && (window.currentExercises||[]).length > 0) {
      if (!confirm('離開後目前紀錄將消失，確定離開？')) return;
      window.currentExercises = []; window._editId = null;
    }
    stack.push({screen: currentScreen, params: currentParams});
    _render(screen, params || {});
  },
  back() {
    // 訓練模式：動作頁返回只回到選部位頁（草稿已持久化），選部位頁則不可逃脫
    if (Session.isActive()) {
      if (currentScreen === 'addExercises') {
        _syncInputs();
        Session.savePartDraft(currentParams.part, window.currentExercises);
        _render('selectBodyPart', { date: currentParams.date });
      }
      return;
    }
    if (currentScreen === 'addExercises' && (window.currentExercises||[]).length > 0) {
      if (!confirm('離開後目前紀錄將消失，確定離開？')) return;
      window.currentExercises = []; window._editId = null;
    }
    if (!stack.length) return;
    const prev = stack.pop();
    _navBack = true;
    _render(prev.screen, prev.params);
  },
  // 雲端同步拉到新資料後：重畫目前畫面（編輯中、訓練中不打斷）
  refresh() {
    if (Session.isActive() || ['addExercises', 'addCardio', 'selectType', 'selectBodyPart'].includes(currentScreen)) return;
    if (currentScreen === 'onboarding' && DB.getAvatar() && !stack.length) { _navBack = true; _render('home', {}); return; }
    if (currentScreen === 'onboarding') return;
    _navBack = true; _render(currentScreen, currentParams);
  },
  // 同步狀態改變：只更新首頁／建立角色頁上的同步列
  syncChanged() { const el = document.getElementById('sync-row'); if (el) el.outerHTML = syncRowHtml(); },
  goHome() {
    if (Session.isActive()) return; // 訓練模式中不可直接回首頁，需按「結束訓練」
    if (currentScreen === 'addExercises' && (window.currentExercises||[]).length > 0) {
      if (!confirm('離開後目前紀錄將消失，確定離開？')) return;
    }
    stack.length = 0; window.currentExercises = []; window._editId = null;
    _render('home', {});
  },
};

function _render(screen, params) {
  if (!DB.getAvatar() && screen !== 'onboarding') { screen = 'onboarding'; params = {}; stack.length = 0; }
  currentScreen = screen; currentParams = params;
  document.getElementById('content').scrollTop = 0;
  window.scrollTo(0, 0);
  const inSession = Session.isActive();
  // 訓練模式：記住目前位置（供重開還原）、鎖住底部導覽分頁
  if (inSession && (screen === 'selectBodyPart' || screen === 'addExercises')) {
    Session.setView(screen, params.part);
  }
  document.querySelectorAll('#bottom-nav .nav-item[data-tab]').forEach(b => {
    b.style.display = inSession ? 'none' : '';
    b.classList.toggle('active', b.dataset.tab === screen);
  });
  // 返回鍵：訓練模式下只在動作頁顯示（回選部位頁）；一般模式依 stack
  document.getElementById('back-btn').className =
    (inSession ? (screen === 'addExercises') : stack.length) ? '' : 'hidden';
  document.getElementById('header-right').innerHTML = '';
  ({home, history, progress, selectType, selectBodyPart, addExercises, addCardio, dayDetail, exerciseStats, avatar: avatarScreen, onboarding})[screen]
    ?.(params, {title: document.getElementById('header-title'), right: document.getElementById('header-right')});
  // 訓練模式常駐「結束訓練」按鈕（在螢幕渲染後設定，避免被覆蓋）
  if (inSession && (screen === 'selectBodyPart' || screen === 'addExercises')) {
    document.getElementById('header-right').innerHTML =
      `<button class="end-training-btn" onclick="endTraining()">結束訓練</button>`;
  }
  if (typeof ANIM !== 'undefined') {
    ANIM.pageEnter(_navBack); _navBack = false;
    if (screen === 'home') { ANIM.startBreathing(); ANIM.flushPartGlow(); }
    else ANIM.stopBreathing();
  }
}

// ── Engine 狀態（部位分數/耐力/休養，全部由紀錄純函數推導）──────────────────

function engineState() {
  const a = DB.getAvatar();
  const today = getTodayStr();
  const workouts = DB._load().workouts;
  const restPeriods = DB.getRestPeriods();
  const bodyWeightKg = Engine.weightOn(DB.getBodyWeights(), today, a ? a.weight : 65);
  const scores = Engine.computePartScores({ workouts, bodyWeightKg, today, restPeriods, exMap: window.EXERCISE_MAP, exIndex: EX_INDEX_BY_ID });
  const endurance = Engine.computeEndurance({ workouts, bodyWeightKg, today, restPeriods });
  return {
    scores, endurance, bodyWeightKg,
    resting: Engine.isInRest(today, restPeriods),
    weightStaleDays: Engine.daysSinceWeightUpdate(DB.getBodyWeights(), today),
  };
}

// 角色（DESIGN.md「角色」）：像素精靈（js/sprite.js ＋ js/sprite-data.js）
// 等級→年紀（6 稱號各一組圖）；體重＋近 4 週重訓量→體型（精實／壯碩）；部位分數→各部位肌肉
// 比例只來自原圖（只做等比例縮放），休養中改用灰階色票

// 近 4 週平均每週重訓量（舉起總公斤數）÷ 體重，供體型判斷
function weeklyVolPerKg(bodyWeightKg) {
  const since = toLocalStr(new Date(Date.now() - 28 * 86400000));
  const vol = DB._load().workouts.filter(w => w.type === 'weight' && w.date >= since).reduce((s, w) =>
    s + workoutVolume(w), 0);
  return vol / 4 / Math.max(30, bodyWeightKg || 60);
}

function heroSprite(a, level, es, { heightCm, weightKg } = {}) {
  const h = (parseFloat(heightCm || a?.height) || 170) / 100;
  const wt = weightKg || es?.bodyWeightKg || parseFloat(a?.weight) || 60;
  const scores = {};
  Object.keys(es?.scores || {}).forEach(p => { scores[p] = es.scores[p].score; });
  return Sprite.render(window.SPRITE_DATA, { level, bmi: wt / (h * h), weeklyVolPerKg: weeklyVolPerKg(wt) },
    scores, { resting: !!es?.resting });
}

// marks=true：顯示衰退/快衰退墨圈（首頁、角色頁）；升級畫面只要乾淨的立繪
function heroAvatarSvg(a, level, es, { marks = true } = {}) {
  const today = getTodayStr();
  const sp = heroSprite(a, level, es);
  const pos = sp.partPos;   // 各部位在精靈上的位置（%），隨體型與分數變動
  const ring = (p, cls, label) => {
    const [x, y] = pos[p];
    return `<button class="hero-mark ${cls}" style="left:${x}%;top:${y}%" aria-label="${label}"
      onclick="event.stopPropagation();App.goTo('selectType',{date:'${today}'})"></button>`;
  };
  let overlay = '';
  if (marks && !es.resting) {
    Object.keys(es.scores).forEach(p => {
      const s = es.scores[p], lb = PART_LABEL_MAP[p] || p;
      if (!pos[p]) return;
      if (s.raw > s.score) overlay += ring(p, 'decay', `${lb}正在退化，去訓練`);
      else if (s.warning) overlay += ring(p, 'warn', `${lb}快要退化了，去訓練`);
    });
  }
  // 訓練後的閃光墨圈（anim.js flushPartGlow 依 id 找 glow-<部位>）
  const glows = Object.keys(pos).map(p => {
    const [x, y] = pos[p];
    return `<span class="hero-glow" id="glow-${p}" style="left:${x}%;top:${y}%"></span>`;
  }).join('');
  return `<div class="hero-art">
    <img src="${sp.url}" width="${sp.w}" height="${sp.h}" alt="" draggable="false">${glows}${overlay}</div>`;
}

// ── Home ───────────────────────────────────────────────────────────────────

// 對話窗旁白：依優先序挑一句（休養 > 今日已練 > 衰退中 > 快衰退 > 新手 > 一般）
// 回傳含 <span class="hl|ok"> 的 HTML；name 已在呼叫端跳脫
function homeNarration(name, es, todayWs) {
  if (es.resting) return `${name}正在休養中……<br>能力值暫停衰退，好好恢復吧。`;
  if (todayWs.length) {
    const xp = todayWs.reduce((s, w) => s + calcWorkoutXp(w), 0);
    return `${name}完成了今天的修行！<br>獲得經驗值 <span class="ok">+${xp}</span>。`;
  }
  const parts = Object.keys(es.scores).map(p => ({ p, ...es.scores[p], lost: es.scores[p].raw - es.scores[p].score }));
  const decaying = parts.filter(s => s.lost > 0).sort((a, b) => b.lost - a.lost)[0];
  if (decaying) {
    const lb = PART_LABEL_MAP[decaying.p] || decaying.p;
    return `${name}的<span class="hl">${lb}</span>已經 ${decaying.daysSince} 天沒有鍛鍊了……<br>${lb}能力下降了 <span class="hl">${decaying.lost}</span> 點！`;
  }
  const warn = parts.find(s => s.warning);
  if (warn) {
    const lb = PART_LABEL_MAP[warn.p] || warn.p;
    return `${name}的<span class="hl">${lb}</span>快要開始退化了……<br>今天去練一下吧！`;
  }
  if (parts.every(s => s.raw === 0)) return `${name}的冒險即將展開。<br>選擇「開始訓練」踏出第一步吧！`;
  return `${name}精神飽滿，<br>準備好迎接今天的修行。`;
}

// 打字機：逐字顯示（跳過 HTML 標籤），點擊對話窗直接顯示全文；離開首頁自動停止
function typeNarration(el, html) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { el.innerHTML = html; return; }
  let i = 0;
  const finish = () => { i = html.length; el.innerHTML = html; };
  el.parentElement.addEventListener('click', finish, { once: true });
  const tick = () => {
    if (!el.isConnected || i >= html.length) return;
    if (html[i] === '<') i = html.indexOf('>', i) + 1; else i++;
    el.innerHTML = html.slice(0, i);
    setTimeout(tick, 45);
  };
  tick();
}

function home(_, {title}) {
  title.textContent = '健身紀錄';
  const today = getTodayStr(), todayWs = DB.forDate(today);
  const lastExport = localStorage.getItem('lastExportDate');
  const backupDays = lastExport
    ? Math.floor((Date.now() - new Date(lastExport+'T00:00:00').getTime()) / 86400000)
    : null;
  const showBackupWarn = !(window.Sync && Sync.signedIn()) && (backupDays === null || backupDays >= 7);
  const backupMsg = backupDays === null ? '冒險紀錄尚未備份' : `冒險紀錄已 ${backupDays} 天未備份`;
  const {weekDates, workoutDays, weekCount} = getWeekStats();
  const streak = getStreak();
  const wkLabels = ['一','二','三','四','五','六','日'];

  const byDate = {};
  DB.all().filter(w => w.date !== today).forEach(w => { (byDate[w.date]=byDate[w.date]||[]).push(w); });
  const recentDates = Object.keys(byDate).sort((a,b)=>b.localeCompare(a)).slice(0,7);

  // _render 已保證有角色（沒有會轉去 onboarding）
  const av = DB.getAvatar();
  const name = escHtml(av.name);
  const li = levelInfo(totalXp());
  const st = stageFor(li.level);
  const es = engineState();
  const weakest = Object.keys(es.scores)
    .filter(p => es.scores[p].raw > 0)
    .sort((a, b) => es.scores[a].score - es.scores[b].score)[0];
  const startCmd = `App.goTo('selectType',{date:'${today}'})`;

  document.getElementById('content').innerHTML = `
    <section class="win rpg-status">
      <div class="name">${name}</div><div class="lv">Lv ${li.level}</div>
      <div class="title">${st.title}</div>
      <div class="rpg-meter"><span>EXP</span><div class="bar"><i style="width:${Math.round(li.cur / li.need * 100)}%;background:var(--gold)"></i></div><span class="v">${li.cur}/${li.need}</span></div>
      <div class="rpg-meter"><span>耐力</span><div class="bar"><i style="width:${es.endurance.score}%;background:var(--hp)"></i></div><span class="v">${es.endurance.score}/100</span></div>
    </section>

    <section class="rpg-stage" role="button" tabindex="0" aria-label="查看能力值"
      onclick="App.goTo('avatar',{})" onkeydown="if(event.key==='Enter')App.goTo('avatar',{})">
      ${es.resting ? `<div class="win rpg-rest">休養中</div>` : ''}
      <div class="win rpg-streak">連續 <b>${streak || 0}</b> 日</div>
      <div class="rpg-hero" id="hero-avatar" aria-hidden="true">${heroAvatarSvg(av, li.level, es)}</div>
    </section>

    <section class="win rpg-msg" aria-live="polite">
      <span id="rpg-type"></span><span class="more" aria-hidden="true">▼</span>
    </section>

    <div class="rpg-row">
      <section class="win rpg-cmd">
        <button class="sel" onclick="${startCmd}">開始訓練</button>
        <button onclick="App.goTo('avatar',{})">能力值</button>
        <button onclick="App.goTo('history',{})">冒險日誌</button>
      </section>
      <section class="win rpg-log">
        本週修行 <b>${weekCount}</b>/7
        <div class="days">
          ${weekDates.map((date, i) => {
            const cls = [workoutDays.has(date) ? 'on' : '', date === today ? 'today' : ''].join(' ').trim();
            return `<button aria-label="${formatDateShort(date)}" onclick="App.goTo('dayDetail',{date:'${date}'})"><i class="${cls}"></i><span>${wkLabels[i]}</span></button>`;
          }).join('')}
        </div>
        <div class="sum">弱點：<b>${weakest ? `${PART_LABEL_MAP[weakest]} ${es.scores[weakest].score}` : '—'}</b></div>
      </section>
    </div>

    <section class="card">
      <div class="win-title">今日紀錄</div>
      ${todayWs.length === 0
        ? `<div class="empty-line">今天還沒有修行紀錄。</div>`
        : todayWs.map(workoutRow).join('')}
    </section>
    ${recentDates.length ? `
      <section class="card">
        <div class="win-title">最近紀錄</div>
        ${recentDates.map(date => `
          <div class="workout-row" onclick="App.goTo('dayDetail',{date:'${date}'})">
            <div class="workout-info"><div style="color:var(--text)">${formatDateShort(date)}</div>${byDate[date].map(w => getTypeInfo(w.type).label).join('・')}</div>
            <span class="row-arrow">›</span>
          </div>`).join('')}
      </section>` : ''}
    ${showBackupWarn ? `<div class="backup-warn" onclick="exportData()">${backupMsg}，點此立即匯出。</div>` : ''}
    ${syncRowHtml()}
    <div class="data-mgmt">
      <button class="data-btn" onclick="exportData()">${ic('download', 'ic-sm')} 匯出備份</button>
      <button class="data-btn" onclick="importData()">${ic('upload', 'ic-sm')} 匯入資料</button>
    </div>
    <p class="gym-credit">示範動作 © <a href="https://gymvisual.com/" target="_blank" rel="noopener noreferrer">Gym Visual</a></p>`;

  typeNarration(document.getElementById('rpg-type'), homeNarration(name, es, todayWs));
}

function workoutRow(w) {
  const t = getTypeInfo(w.type);
  let info = '';
  if (w.type==='weight') {
    const exs = w.exercises || [];
    const vol = workoutVolume(w);
    const modes = [...new Set(exs.map(ex => Engine.exMode(ex)).filter(m => m !== 'normal'))].map(m => MODE_SHORT[m]).join('・');
    info = `${getPartLabel(w.bodyPart)}・${exs.length} 動作${vol>0?`・${Math.round(vol).toLocaleString()} kg`:''}${modes ? `<span class="workout-modes">${modes}</span>` : ''}`;
  } else if (w.type==='swim') {
    info = [w.distance&&`${w.distance} ${w.distanceUnit}`,w.laps&&`${w.laps} 趟`,w.duration&&`${w.duration} 分`].filter(Boolean).join('・');
  } else {
    info = [w.distance&&`${w.distance} km`,w.duration&&`${w.duration} 分`].filter(Boolean).join('・');
  }
  return `<div class="workout-row" onclick="App.goTo('dayDetail',{date:'${w.date}'})">
    <div class="workout-badge">${ic(t.icon, 'ic-sm')} ${t.label}</div>
    <div class="workout-info">${info}</div>
    <span class="row-arrow">›</span>
  </div>`;
}

// ── Calendar History ────────────────────────────────────────────────────────

let _calYear = null, _calMonth = null;

const PART_COLORS = {chest:'#ef4444',back:'#3b82f6',legs:'#22c55e',shoulders:'#a855f7',biceps:'#f97316',triceps:'#ec4899',core:'#14b8a6'};
const TYPE_COLORS = {indoor_run:'#f59e0b',outdoor_run:'#84cc16',swim:'#06b6d4',bike:'#8b5cf6'};
const PART_LABEL_MAP = {chest:'胸部',back:'背部',legs:'腿部',shoulders:'肩部',biceps:'二頭',triceps:'三頭',core:'核心'};
const TYPE_LABEL_MAP = {indoor_run:'室內跑步',outdoor_run:'室外跑步',swim:'游泳',bike:'單車'};

function _wColor(w) { return w.type==='weight'?(PART_COLORS[w.bodyPart]||'var(--muted)'):(TYPE_COLORS[w.type]||'var(--muted)'); }

function history(_, {title}) {
  title.textContent = '訓練日曆';
  if (_calYear===null) { const d=new Date(); _calYear=d.getFullYear(); _calMonth=d.getMonth(); }
  _renderCalendar();
}

function _calPrev() { if(--_calMonth<0){_calMonth=11;_calYear--;} _renderCalendar(); }
function _calNext() { if(++_calMonth>11){_calMonth=0;_calYear++;} _renderCalendar(); }

function _renderCalendar() {
  const y=_calYear, m=_calMonth, all=DB.all(), byDate={};
  all.forEach(w=>{(byDate[w.date]=byDate[w.date]||[]).push(w);});
  const today=getTodayStr(), firstDow=new Date(y,m,1).getDay(), lastDate=new Date(y,m+1,0).getDate();
  const pad = firstDow===0?6:firstDow-1;
  const monthStr=`${y}-${String(m+1).padStart(2,'0')}`;
  const cells=[...Array(pad).fill(null),
    ...Array.from({length:lastDate},(_,i)=>{const ds=`${monthStr}-${String(i+1).padStart(2,'0')}`;return{d:i+1,ds,ws:byDate[ds]||[]};})];
  while(cells.length%7) cells.push(null);
  const weeks=[]; for(let i=0;i<cells.length;i+=7) weeks.push(cells.slice(i,i+7));
  const cellHtml=c=>{
    if(!c) return '<div class="hcal-cell hcal-empty"></div>';
    const dots=c.ws.slice(0,4).map(w=>`<span class="hcal-dot" style="background:${_wColor(w)}"></span>`).join('');
    return `<div class="hcal-cell${c.ds===today?' hcal-today':''}${c.ws.length?' hcal-has':''}" onclick="App.goTo('dayDetail',{date:'${c.ds}'})"><div class="hcal-num">${c.d}</div><div class="hcal-dots">${dots}</div></div>`;
  };
  const monthWs=Object.entries(byDate).filter(([d])=>d.startsWith(monthStr)).flatMap(([,ws])=>ws);
  const monthDayCount = Object.keys(byDate).filter(d=>d.startsWith(monthStr)).length;
  const monthWeightCount = monthWs.filter(w=>w.type==='weight').length;
  const monthCardioCount = monthWs.filter(w=>w.type!=='weight').length;
  const counts={}; monthWs.forEach(w=>{const k=w.type==='weight'?w.bodyPart:w.type;counts[k]=(counts[k]||0)+1;});
  const legend=Object.keys(counts).length
    ?`<div class="hcal-legend">${Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<div class="hcal-legend-item"><span class="hcal-legend-dot" style="background:${PART_COLORS[k]||TYPE_COLORS[k]||'var(--muted)'}"></span><span>${PART_LABEL_MAP[k]||TYPE_LABEL_MAP[k]||k}</span><span class="hcal-legend-count">${n}</span></div>`).join('')}</div>`
    :'<p class="hcal-empty-msg">本月尚無訓練紀錄</p>';
  document.getElementById('content').innerHTML=`
    <div class="hcal-nav">
      <button class="hcal-nav-btn" onclick="_calPrev()">‹</button>
      <span class="hcal-nav-title">${y} 年 ${m+1} 月</span>
      <button class="hcal-nav-btn" onclick="_calNext()">›</button>
    </div>
    <div class="hcal-month-stats">
      <div class="hcal-ms-item"><span class="hcal-ms-num">${monthDayCount}</span><span class="hcal-ms-label">訓練天</span></div>
      <div class="hcal-ms-divider"></div>
      <div class="hcal-ms-item"><span class="hcal-ms-num">${monthWeightCount}</span><span class="hcal-ms-label">重量</span></div>
      <div class="hcal-ms-divider"></div>
      <div class="hcal-ms-item"><span class="hcal-ms-num">${monthCardioCount}</span><span class="hcal-ms-label">有氧</span></div>
    </div>
    <div class="hcal-wrap">
      <div class="hcal-head">${['一','二','三','四','五','六','日'].map(l=>`<div class="hcal-head-cell">${l}</div>`).join('')}</div>
      ${weeks.map(w=>`<div class="hcal-row">${w.map(cellHtml).join('')}</div>`).join('')}
    </div>
    ${legend}`;
}

// ── Progress ───────────────────────────────────────────────────────────────

function progress(_, {title}) {
  title.textContent = '戰績';
  const es = engineState();
  const allWorkouts = DB.all();
  const today = getTodayStr();

  // ── 摘要統計 ──
  const totalSessions = allWorkouts.length;
  const { weekDates, weekCount } = getWeekStats();
  const streak = getStreak();

  // ── 各部位上次訓練 ──
  const partStatus = BODY_PARTS.map(p => {
    const last = DB.lastForPart(p.id);
    const d = last ? Math.floor((Date.now() - new Date(last.date+'T00:00:00').getTime()) / 86400000) : null;
    return { ...p, lastDate: last?.date || null, daysAgo: d };
  });

  // ── 本週訓練量（各部位）──
  const [wkStart, wkEnd] = [weekDates[0], weekDates[6]];
  const weekVol = {};
  allWorkouts.filter(w => w.type==='weight' && w.date>=wkStart && w.date<=wkEnd).forEach(w => {
    const vol = workoutVolume(w);
    weekVol[w.bodyPart] = (weekVol[w.bodyPart]||0) + vol;
  });

  // ── 最近 PR（grid，最多 6 筆；由全部紀錄純函數重算）──
  // 各模式的 PR 分開算（臥推一般組、臥推超級組各一張卡）
  const prKeys = [...new Set(allWorkouts
    .filter(w => w.type === 'weight')
    .flatMap(w => (w.exercises || []).map(e => e.name + '|' + Engine.exMode(e))))];
  const recentPRs = prKeys
    .map(k => { const [name, mode] = k.split('|'); const pr = computePR(name, mode);
      return pr ? { name, mode, weight: pr.weight, reps: mode === 'rp' ? pr.segs.join('+') : pr.reps, date: pr.date } : null; })
    .filter(Boolean)
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .slice(0, 6);

  // ── 有氧趨勢（allWorkouts 是 newest-first，取前 10 再 reverse 為時序）──
  const runs = allWorkouts
    .filter(w => (w.type==='outdoor_run'||w.type==='indoor_run') && w.distance > 0)
    .slice(0, 10).reverse();
  const bikeRides = allWorkouts
    .filter(w => w.type==='bike' && w.distance > 0)
    .slice(0, 10).reverse();

  // ── 各部位 rows（含 mini bar + GSAP）──
  // ui-ux-pro-max color-semantic: PART_COLORS per body part；dotColor = 訓練新鮮度語義色
  const partHtml = partStatus.map(p => {
    const d = p.daysAgo;
    const s = es.scores[p.id] || {};
    const score = Math.round(s.score || 0);
    const sc = _scoreColor(score);
    const dotColor = d===null ? 'var(--border)' : d<=7 ? 'var(--hp)' : 'var(--danger)';
    const ago = d===null ? '尚未訓練' : d===0 ? '今天' : d===1 ? '昨天' : `${d} 天前`;
    const dest = p.lastDate
      ? `App.goTo('dayDetail',{date:'${p.lastDate}'})`
      : `App.goTo('selectType',{date:'${today}'})`;
    return `<div class="prog-part-row" onclick="${dest}">
      <span class="prog-part-dot" style="background:${dotColor}"></span>
      <div style="flex:1;min-width:0">
        <div style="display:flex;align-items:center;gap:8px">
          <span class="prog-part-name">${p.label}</span>
          <span class="prog-part-score-inline" style="color:${sc}">${score || '—'}</span>
          <span class="prog-part-ago">${ago}</span>
        </div>
        ${score ? `<div class="prog-mini-bar-bg"><div class="prog-mini-bar-fg" data-gsap="psr-bar" style="width:${score}%;background:${_barColor(s)}"></div></div>` : ''}
      </div>
      <span class="row-arrow">›</span>
    </div>`;
  }).join('');

  // ── 本週訓練量 bars（加 data-gsap="psr-bar" 觸發 GSAP）──
  const maxVol = Math.max(1, ...Object.values(weekVol));
  const volRows = BODY_PARTS.filter(p => weekVol[p.id]).map(p => {
    const pct = Math.round((weekVol[p.id] / maxVol) * 100);
    const display = weekVol[p.id] >= 1000
      ? `${(Math.round(weekVol[p.id]/100)/10).toFixed(1)}k`
      : Math.round(weekVol[p.id]);
    return `<div class="prog-vol-row">
      <div class="prog-vol-label">${p.label}</div>
      <div class="prog-vol-bar-bg"><div class="prog-vol-bar-fg" data-gsap="psr-bar" style="width:${pct}%;background:var(--on-win)"></div></div>
      <div class="prog-vol-num">${display}</div>
    </div>`;
  }).join('');

  // ── PR grid（重用 stats-pr-grid / stats-pr-card CSS）──
  // ui-ux-pro-max weight-hierarchy: val 用 font-display 900；label 全大寫 letter-spacing
  const prHtml = recentPRs.length
    ? `<div class="stats-pr-grid">${recentPRs.map(pr => `
        <div class="stats-pr-card" data-name="${escHtml(pr.name)}" onclick="showExerciseStats(this.dataset.name)" style="cursor:pointer">
          <div class="stats-pr-val">${kgToDisplay(pr.weight)}</div>
          <div class="stats-pr-unit">${unitLabel()} × ${pr.reps}</div>
          <div class="stats-pr-label">${escHtml(pr.name)}${pr.mode !== 'normal' ? `（${MODE_SHORT[pr.mode]}）` : ''}</div>
          <div class="stats-pr-date">${formatDateShort(pr.date)}</div>
        </div>`).join('')}</div>`
    : '<p class="prog-empty">尚無個人紀錄，完成訓練後自動追蹤</p>';

  // ── 耐力分數 ──
  const endurScore = es.endurance.score;

  document.getElementById('content').innerHTML = `
    <div class="card prog-stat-strip">
      <div class="prog-stat-block">
        <div class="prog-stat-num">${streak}</div>
        <div class="prog-stat-label">連續天</div>
      </div>
      <div class="prog-stat-divider"></div>
      <div class="prog-stat-block">
        <div class="prog-stat-num">${weekCount}</div>
        <div class="prog-stat-label">本週修行</div>
      </div>
      <div class="prog-stat-divider"></div>
      <div class="prog-stat-block">
        <div class="prog-stat-num">${totalSessions}</div>
        <div class="prog-stat-label">累計次數</div>
      </div>
    </div>
    <div class="card">
      <div class="prog-sec-title">各部位狀態</div>
      ${partHtml}
    </div>
    ${endurScore > 0 ? `<div class="card">
      <div class="prog-sec-title">體能耐力</div>
      <div class="prog-endurance-row">
        <span class="prog-endur-score">${endurScore}</span>
        <div style="flex:1">
          <div class="prog-mini-bar-bg"><div class="prog-mini-bar-fg" data-gsap="psr-bar" style="width:${endurScore}%;background:var(--hp)"></div></div>
          <div style="font-size:11px;color:var(--text-secondary);margin-top:5px">近 30 天等效跑量 ${es.endurance.eqKm} km</div>
        </div>
      </div>
    </div>` : ''}
    ${volRows ? `<div class="card">
      <div class="prog-sec-title">本週訓練量 (kg)</div>
      ${volRows}
    </div>` : ''}
    <div class="card">
      <div class="prog-sec-title">個人最佳</div>
      ${prHtml}
    </div>
    ${runs.length >= 2 ? `<div class="card">
      <div class="prog-sec-title">跑步趨勢 (km)</div>
      ${buildSvgLineChart(runs.map(w=>({value:w.distance,label:w.date.slice(5)})),{color:'#4ade80'})}
    </div>` : ''}
    ${bikeRides.length >= 2 ? `<div class="card">
      <div class="prog-sec-title">單車趨勢 (km)</div>
      ${buildSvgLineChart(bikeRides.map(w=>({value:w.distance,label:w.date.slice(5)})),{color:'#4ade80'})}
    </div>` : ''}`;
  if (typeof ANIM !== 'undefined') ANIM.animScoreBars();
}

// ── Day Detail ─────────────────────────────────────────────────────────────

function dayDetail({date}, {title, right}) {
  title.textContent = formatDateShort(date);
  right.innerHTML = `<button class="header-add-btn" onclick="App.goTo('selectType',{date:'${date}'})">＋</button>`;
  const ws = DB.forDate(date);

  const detailHtml = ws.map(w => {
    const t = getTypeInfo(w.type);
    let body = '';
    if (w.type==='weight') {
      const exs = w.exercises || [];
      const vol = workoutVolume(w);
      const timeChip = w.startTime && w.endTime ? `${w.startTime} ～ ${w.endTime}` : (w.startTime ? `${w.startTime} 開始` : null);
      const chips = [
        timeChip,
        w.duration != null && `${w.duration} 分鐘`,
        vol > 0 && `訓練量 ${Math.round(vol).toLocaleString()} kg`,
      ].filter(Boolean).map(c => `<span class="detail-chip">${c}</span>`).join('');
      body = `
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:10px">
          <span class="detail-chip detail-chip-part">${getPartLabel(w.bodyPart)}</span>
          ${chips}
        </div>
        ${_dayExListHtml(w, ws, date)}`;
    } else if (w.type==='swim') {
      const tChip = w.startTime && w.endTime ? `${w.startTime} ～ ${w.endTime}` : w.startTime || null;
      body = [tChip&&`時段：<span>${tChip}</span>`,w.distance&&`距離：<span>${w.distance} ${w.distanceUnit}</span>`,w.laps&&`趟數：<span>${w.laps} 趟</span>`,w.duration&&`時間：<span>${w.duration} 分鐘</span>`]
        .filter(Boolean).map(r=>`<div class="cardio-stat">${r}</div>`).join('');
    } else {
      const tChip = w.startTime && w.endTime ? `${w.startTime} ～ ${w.endTime}` : w.startTime || null;
      body = [tChip&&`時段：<span>${tChip}</span>`,w.distance&&`距離：<span>${w.distance} km</span>`,w.duration&&`時間：<span>${w.duration} 分鐘</span>`,w.notes&&`備註：<span>${escHtml(w.notes)}</span>`]
        .filter(Boolean).map(r=>`<div class="cardio-stat">${r}</div>`).join('');
    }
    return `<div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <div style="font-size:16px">${ic(t.icon, 'ic-sm')} ${t.label}</div>
        <div style="display:flex;gap:10px">
          <button class="edit-btn" onclick="editWorkout('${w.id}','${date}')">編輯</button>
          <button class="delete-btn" onclick="deleteW('${w.id}','${date}')">刪除</button>
        </div>
      </div>${body}</div>`;
  }).join('');

  document.getElementById('content').innerHTML =
    (ws.length ? detailHtml : `<div class="empty-state"><div class="empty-icon">${ic('notes', 'ic-lg')}</div><p>這一天的冒險日誌是空白的。</p></div>`) +
    `<button class="btn btn-outline" onclick="App.goTo('selectType',{date:'${date}'})">＋ 新增訓練</button>`;
}

// ── 某天紀錄：一個動作一行，點開才看細節（一次只展開一個）──
let _dayOpen = null;
function _toggleDayItem(key, date) {
  _dayOpen = _dayOpen === key ? null : key;
  dayDetail({date}, {title: document.getElementById('header-title'), right: document.getElementById('header-right')});
}
function _setLine(s, u) {
  const w = parseFloat(s.weight) || 0;
  return `${w > 0 ? `${kgToDisplayUnit(w, u)} ${unitLabelFor(u)}` : '自重'} × ${parseInt(s.reps) || 0} 下`;
}
function _dayToolsHtml(names) {
  return `<div class="day-acts">${names.map((n, k) => `
    <button class="demo-tiny-btn" data-name="${escHtml(n)}" onclick="showDemo(this.dataset.name)">${names.length > 1 ? 'ABC'[k] + ' ' : ''}示範</button>
    <button class="demo-tiny-btn" data-name="${escHtml(n)}" onclick="showExerciseStats(this.dataset.name)">${ic('chart-line', 'ic-sm')} ${names.length > 1 ? 'ABC'[k] + ' ' : ''}進度</button>`).join('')}</div>`;
}
function _dayExListHtml(w, ws, date) {
  const exs = w.exercises || [], done = new Set();
  return exs.map((ex, i) => {
    const m = Engine.exMode(ex), key = `${w.id}:${i}`, open = _dayOpen === key, u = ex.unit || 'kg';
    const btn = inner => `<button class="day-ln${open ? ' is-open' : ''}" onclick="_toggleDayItem('${key}','${date}')" aria-expanded="${open}">${inner}<span class="day-ch" aria-hidden="true">${open ? '︿' : '›'}</span></button>`;
    if (isGroupMode(m) && ex.gid) {
      if (done.has(ex.gid)) return '';
      done.add(ex.gid);
      // 同一組的動作可能分在別部位的紀錄裡（跨部位超級組）
      const mem = [];
      ws.filter(o => o.type === 'weight').forEach(o => (o.exercises || []).forEach(e => { if (e.gid === ex.gid) mem.push({ e, part: o.bodyPart }); }));
      const n = Math.max(...mem.map(o => Engine.workSets(o.e).length));
      const lines = mem.map((o, k) => `<span class="day-gr"><span class="day-letter">${'ABC'[k]}</span>
        <span class="day-main"><span class="day-nm">${escHtml(o.e.name)}${o.part !== w.bodyPart ? `<span class="day-sub">記在${getPartLabel(o.part)}</span>` : ''}</span>
        <span class="day-v">${setsSummaryHtml(o.e)}</span></span></span>`).join('');
      const head = `<span class="day-gtag"><b>${MODE_SHORT[m]}</b><i>${n} 輪</i></span><span class="day-gl">${lines}</span>`;
      const detail = open ? `<div class="day-open">
        <table class="day-tbl"><thead><tr><th></th>${mem.map((o, k) => `<th>${'ABC'[k]}</th>`).join('')}</tr></thead><tbody>
        ${[...Array(n).keys()].map(r => `<tr><td>第 ${r + 1} 輪</td>${mem.map(o => { const s = Engine.workSets(o.e)[r]; return `<td>${s ? _setLine(s, o.e.unit || 'kg') : '—'}</td>`; }).join('')}</tr>`).join('')}
        </tbody></table>${_dayToolsHtml(mem.map(o => o.e.name))}</div>` : '';
      return `<button class="day-grp${open ? ' is-open' : ''}" onclick="_toggleDayItem('${key}','${date}')" aria-expanded="${open}">${head}</button>${detail}`;
    }
    const warm = (ex.sets || []).filter(s => s.warm);
    const tag = m === 'normal' ? '<span class="day-tag"></span>' : `<span class="day-tag is-on">${MODE_SHORT[m]}</span>`;
    const sub = m === 'normal' && warm.length ? `<span class="day-sub">＋熱身 ${warm.length} 組</span>` : '';
    const row = btn(`${tag}<span class="day-main"><span class="day-nm">${escHtml(ex.name)}${sub}</span><span class="day-v">${setsSummaryHtml(ex)}</span></span>`);
    if (!open) return row;
    let n = 0;
    const lines = Engine.isSegMode(m)
      ? Engine.segGroups(ex).map((g, k) => `第 ${k + 1} 組：${g.map(s => `<span class="nb">${_setLine(s, u)}</span>`).join(' → ')}`).join('<br>') + (m === 'rp' ? `<br><span class="day-sub">段間休 ${ex.rest || 15} 秒</span>` : '')
      : (ex.sets || []).map(s => s.warm ? `<span class="day-warm">熱身：${_setLine(s, u)}</span>` : `第 ${++n} 組：${_setLine(s, u)}`).join('<br>');
    return row + `<div class="day-open"><div class="sets-text">${lines}</div>${_dayToolsHtml([ex.name])}</div>`;
  }).join('');
}

function deleteW(id, date) {
  if (!confirm('確定刪除這筆紀錄？')) return;
  DB.deleteWorkout(id); showToast('已刪除');
  dayDetail({date}, {title:document.getElementById('header-title'), right:document.getElementById('header-right')});
}

function editWorkout(id, date) {
  let w = DB.forDate(date).find(ww => ww.id === id);
  if (!w) return;
  // 這筆只有別部位超級組分送過來的動作（例：胸部超級組裡的划船存在背部）→ 改到發起的部位編輯
  if (w.type === 'weight' && (w.exercises || []).length && w.exercises.every(ex => ex.from)) {
    const home = DB.forDate(date).find(o => o.type === 'weight' && o.bodyPart === w.exercises[0].from);
    if (home) { showToast(`這是${getPartLabel(home.bodyPart)}的超級組，到${getPartLabel(home.bodyPart)}紀錄編輯`); w = home; id = home.id; }
  }
  window._editId = id;
  if (w.type === 'weight') {
    window.currentExercises = loadPartExercises(w, w.bodyPart);
    window._prefilled = false;
    window._workoutStartTime = null;
    window._workoutStartStr  = w.startTime || currentTimeStr();
    window._workoutEndStr    = w.endTime   || '';
    window._workoutDuration  = w.duration  || null;
    App.goTo('addExercises', {date, part: w.bodyPart});
  } else {
    App.goTo('addCardio', {date, typeId: w.type, existing: w});
  }
}

// ── Select Type ────────────────────────────────────────────────────────────

function selectType({date}, {title}) {
  title.textContent = '選擇訓練類型';
  window.currentExercises = []; window._editId = null;
  document.getElementById('content').innerHTML = `
    <div class="type-date-label">${formatDate(date)}</div>
    <div class="type-all-list">
      ${WORKOUT_TYPES.map(t => `
        <button class="type-all-card" data-gsap="type-card" onclick="pickType('${t.id}','${date}')">
          <span class="t-all-icon" aria-hidden="true">${ic(t.icon, 'ic-lg')}</span>
          <div class="t-all-text">
            <div class="t-all-label">${t.label}</div>
          </div>
          <span class="t-all-arrow" aria-hidden="true">›</span>
        </button>`).join('')}
    </div>`;
}
function pickType(typeId, date) {
  if (typeId==='weight') startTraining(date);
  else App.goTo('addCardio',{date,typeId});
}

// 開啟訓練模式：建立 session，進入選部位頁（可連續記錄多個部位）
function startTraining(date) {
  Session.start(date);
  window.currentExercises = []; window._editId = null; window._prefilled = false;
  stack.length = 0;
  const go = () => _render('selectBodyPart', { date });
  if (typeof ANIM !== 'undefined') ANIM.encounter(go); else go();
}

// ── Score color helper ─────────────────────────────────────────────────────

// DESIGN.md：分數數字一律白字（0 分灰），顏色語義只留給能力值條
function _scoreColor(score) { return score > 0 ? 'var(--on-win)' : 'var(--text-secondary)'; }
// 能力值條：衰退中（分數已被扣）紅，其餘綠
function _barColor(s) { return (s.raw || 0) > (s.score || 0) ? 'var(--danger)' : 'var(--hp)'; }

// ── Select Body Part ───────────────────────────────────────────────────────

function selectBodyPart({date}, {title}) {
  title.textContent = '選擇訓練部位';
  const es = engineState();
  const inSession = Session.isActive();
  const recorded = inSession ? Session.recordedParts() : new Set();
  const sessionHint = inSession
    ? `<div class="prefill-banner" style="margin-bottom:12px">修行中${recorded.size ? `：已記錄 ${recorded.size} 個部位` : '，選一個部位開始'}。可連續記錄多個，完成後按右上「結束訓練」。</div>`
    : '';
  document.getElementById('content').innerHTML = sessionHint + `
    <div class="part-grid">
      ${BODY_PARTS.map(p => {
        const s = es.scores[p.id] || {};
        const score = Math.round(s.score || 0);
        const last = DB.lastForPart(p.id);
        const sc = _scoreColor(score);
        const done = recorded.has(p.id)
          ? `<span class="psel-badge" style="background:var(--gold);color:var(--on-gold)">已記錄</span>` : '';
        const decay = s.decayDays > 0 && s.raw > 0
          ? `<span class="psel-badge psel-decay">-${s.decayDays}</span>` : '';
        const warn = s.warning
          ? `<span class="psel-badge psel-warn">該練了</span>` : '';
        return `<button class="part-btn" data-gsap="part-btn" onclick="pickPart('${p.id}','${date}')">
          <div class="part-btn-top">
            <div class="part-label">${p.label}</div>
            <div class="part-score-num" style="color:${sc}">${score || '—'}</div>
          </div>
          <div class="part-score-bar-bg">
            <div class="part-score-bar-fg" data-gsap="psr-bar" style="width:${score}%;background:${_barColor(s)}"></div>
          </div>
          <div class="part-btn-bottom">
            <div class="part-last">${last ? `上次 ${daysAgo(last.date)}` : '尚無紀錄'}</div>
            ${done}${decay}${warn}
          </div>
        </button>`;
      }).join('')}
    </div>`;
  if (typeof ANIM !== 'undefined') ANIM.animScoreBars();
}
function pickPart(part, date) {
  const draft = Session.isActive() ? Session.getPartDraft(part) : null;
  if (draft) {
    // 訓練模式：已有草稿 → 帶回未存完的內容
    window.currentExercises = draft.exercises.map(cloneEx);
    window._prefilled = false;
  } else {
    const last = DB.lastForPart(part, true);
    window.currentExercises = loadPartExercises(last, part, last && last.date !== date);
    window._prefilled = !!last;
    if (Session.isActive()) Session.savePartDraft(part, window.currentExercises); // 先建立此部位草稿
  }
  window._editId = null;
  window._workoutStartTime = Date.now();
  window._workoutStartStr  = currentTimeStr();
  window._workoutEndStr    = '';
  window._workoutDuration  = null;
  if (Session.isActive()) _render('addExercises',{date,part});
  else App.goTo('addExercises',{date,part});
}

// ── Add Exercises ──────────────────────────────────────────────────────────

function addExercises({date, part}, {title}) {
  title.textContent = (window._editId ? '編輯' : '') + getPartLabel(part) + ' 訓練';
  _renderExerciseScreen(date, part);
}

function _setExUnit(ei, unit, date, part) {
  _syncInputs();
  if (window.currentExercises[ei]) window.currentExercises[ei].unit = unit;
  _persistDraftNow(part);
  _renderExerciseScreen(date, part);
}

function _renderExerciseScreen(date, part) {
  window._recDate = date;
  const exList = window.currentExercises || [];
  const prefilled = window._prefilled && exList.length > 0;
  const editMode = !!window._editId;

  const editW = editMode ? DB.forDate(date).find(w => w.id === window._editId) : null;
  const foreignNote = editW ? (editW.exercises || []).filter(ex => ex.from)
    .map(ex => `${escHtml(ex.name)}（${getPartLabel(ex.from)}的${MODE_LABEL[Engine.exMode(ex)]}）`) : [];
  const banner = foreignNote.length
    ? `<div class="prefill-banner">${foreignNote.join('、')}要到發起的部位紀錄編輯，這裡不會動到它。</div>`
    : prefilled
    ? `<div class="prefill-banner">已帶入上次紀錄
         <button onclick="window.currentExercises=[];window._prefilled=false;_persistDraftNow('${part}');_renderExerciseScreen('${date}','${part}')">清空</button>
       </div>` : '';

  const ctx = `'${date}','${part}'`;
  const done = new Set();
  const forms = exList.length === 0
    ? `<div class="empty-state" style="padding:20px 0"><div class="empty-icon">${ic('barbell', 'ic-lg')}</div><p>點擊「選擇動作」開始記錄</p></div>`
    : exList.map((ex, ei) => {
        const m = Engine.exMode(ex);
        if (isGroupMode(m) && ex.gid) {
          if (done.has(ex.gid)) return '';
          done.add(ex.gid);
          return _groupBoxHtml(exList, ex.gid, part, ctx);
        }
        if (Engine.isSegMode(m)) return _segBoxHtml(ex, ei, part, ctx);
        return _normalExHtml(ex, ei, ctx);
      }).join('');

  // 訓練模式不顯示每部位時間列（時間由整個 session 統一處理）
  const timeBar = Session.isActive() ? '' : `
    <div class="time-bar">
      <span class="time-bar-label">訓練時間</span>
      <div class="time-range">
        <input type="time" id="workout-start-time" class="time-input" value="${window._workoutStartStr || currentTimeStr()}">
        <span class="time-sep">～</span>
        <input type="time" id="workout-end-time" class="time-input" value="${window._workoutEndStr || ''}">
      </div>
    </div>`;

  const primaryBtn = exList.length > 0
    ? (Session.isActive()
        ? `<button class="btn btn-primary" onclick="finishPart('${date}','${part}')">完成此部位 ✓</button>`
        : `<button class="btn btn-primary" onclick="saveWeightWorkout('${date}','${part}')">${editMode?'更新紀錄':'完成紀錄'}</button>`)
    : '';

  document.getElementById('content').innerHTML = `
    ${timeBar}
    ${banner}
    <div id="ex-forms">${forms}</div>
    <p class="mode-add-title">加入特殊組</p>
    <div class="mode-add">
      <button onclick="startModePick('super',${ctx})">超級組<small>2 個動作輪流</small></button>
      <button onclick="startModePick('giant',${ctx})">巨人組<small>3 個動作輪流</small></button>
      <button onclick="startModePick('rp',${ctx})">休息暫停<small>停一下再做幾下</small></button>
      <button onclick="startModePick('drop',${ctx})">遞減組<small>降重量接著做</small></button>
    </div>
    <button class="btn btn-outline" style="margin-bottom:12px" onclick="openPicker('${date}','${part}')">選擇動作</button>
    ${primaryBtn}`;

  // 訓練模式：打字時自動把草稿存進 session（debounce），防背景回收後丟失
  if (Session.isActive()) {
    document.getElementById('content').oninput = () => _persistDraftSoon(part);
  }
}

// ── 記錄畫面：各模式的框 ──
function _setInputsHtml(ei, si, s, unit) {
  return `<input class="set-input" type="number" inputmode="decimal" placeholder="0" step="0.5" min="0"
      value="${kgToDisplayUnit(s.weight,unit)}" id="w-${ei}-${si}" aria-label="重量">
    <input class="set-input" type="number" inputmode="numeric" placeholder="0" min="0"
      value="${s.reps}" id="r-${ei}-${si}" aria-label="次數">`;
}
function _xBtnHtml(onclick, label) {
  return `<button class="btn-icon" style="color:var(--text-secondary)" onclick="${onclick}" aria-label="${label}">${ic('x', 'ic-sm')}</button>`;
}
function _prText(ex) {
  const m = Engine.exMode(ex), u = ex.unit || 'kg', pr = computePR(ex.name, m);
  if (!pr) return '';
  const w = `${kgToDisplayUnit(pr.weight, u)} ${unitLabelFor(u)}`;
  const tag = m === 'normal' ? 'PR' : `${MODE_LABEL[m]} PR`;
  if (m === 'rp') return `${tag} ${w} × ${pr.segs.join('+')}（${pr.reps} 下）`;
  if (m === 'drop') return `${tag} 第一段 ${w} × ${pr.reps}`;
  return `${tag} ${w} × ${pr.reps} 下`;
}
// 上次做這個動作的成績（這天以前最近一次）：優先同模式，沒有就用別的模式並標出來
function _lastHtml(ex) {
  const m = Engine.exMode(ex), date = window._recDate || getTodayStr();
  let best = null;
  DB._load().workouts.forEach(w => {
    if (w.type !== 'weight' || w.date >= date) return;
    (w.exercises || []).forEach(e => {
      if (e.name !== ex.name || !Engine.workSets(e).length) return;
      const same = Engine.exMode(e) === m;
      if (!best || (same && !best.same) || (same === best.same && w.date > best.date)) best = { e, same, date: w.date };
    });
  });
  if (!best) return '';
  const tag = best.same ? '' : `（${MODE_LABEL[Engine.exMode(best.e)]}）`;
  const [, mo, d] = best.date.split('-').map(Number);
  return `<div class="ex-last"><span class="ex-last-d">上次 ${mo}/${d}${tag}</span><span>${setsSummaryHtml({ ...best.e, unit: ex.unit || 'kg' })}</span></div>`;
}
function _unitPillsHtml(ei, unit, ctx) {
  return `<div class="ex-unit-pills">
    <button class="ex-unit-pill${unit==='kg'?' active':''}" onclick="_setExUnit(${ei},'kg',${ctx})">kg</button>
    <button class="ex-unit-pill${unit==='lbs'?' active':''}" onclick="_setExUnit(${ei},'lbs',${ctx})">lbs</button>
  </div>`;
}
function _exToolsHtml(onRemove, removeLabel) {
  return `<div class="ex-tools">
    <button class="demo-inline-btn" onclick="showDemo(this.closest('[data-name]').dataset.name)">示範</button>
    <button class="demo-inline-btn" onclick="showExerciseStats(this.closest('[data-name]').dataset.name)" aria-label="進度">${ic('chart-line', 'ic-sm')}</button>
    <button class="btn-icon" style="color:var(--danger)" onclick="${onRemove}" aria-label="${removeLabel}">${ic('trash')}</button>
  </div>`;
}
function _plateHtml(name, info) {
  return `<div class="mode-plate"><b>${name}</b>${info ? `<span>${info}</span>` : ''}</div>`;
}
// 一般組（含熱身組：點組號切換）
function _normalExHtml(ex, ei, ctx) {
  const unit = ex.unit || 'kg', pr = _prText(ex);
  let n = 0;
  return `<div class="exercise-item">
    <div class="exercise-header" data-name="${escHtml(ex.name)}">
      <div class="ex-hd-left">
        <div class="exercise-name">${escHtml(ex.name)}</div>
        ${pr ? `<div class="ex-pr-tag">${pr}</div>` : ''}
        ${_unitPillsHtml(ei, unit, ctx)}
      </div>
      ${_exToolsHtml(`removeEx(${ei},${ctx})`, '移除動作')}
    </div>
    ${_lastHtml(ex)}
    <div class="set-col-headers">
      <div class="set-col-label">組</div>
      <div class="set-col-label">重量(${unitLabelFor(unit)})</div>
      <div class="set-col-label">次數(下)</div>
      <div></div>
    </div>
    ${ex.sets.map((s,si)=>`
      <div class="set-row${s.warm?' is-warm':''}">
        <button class="set-num set-num-btn" onclick="toggleWarm(${ei},${si},${ctx})" aria-pressed="${!!s.warm}"
          aria-label="${s.warm ? '熱身組，點一下改回正式組' : `第 ${n+1} 組，點一下改成熱身組`}">${s.warm ? '熱' : ++n}</button>
        ${_setInputsHtml(ei, si, s, unit)}
        ${_xBtnHtml(`removeSet(${ei},${si},${ctx})`, '刪除這組')}
      </div>`).join('')}
    ${ex.sets.length <= 2 ? '<p class="mode-note">點組號可切換「熱身」，熱身組不算 PR、分數、經驗值</p>' : ''}
    <button class="add-set-btn" onclick="addSet(${ei},${ctx})">＋ 新增一組</button>
  </div>`;
}
// 超級組／巨人組：做完的輪縮成一行，只有進行中（最後一輪）或按了「修改」的輪展開
function _groupBoxHtml(exList, gid, part, ctx) {
  const mem = exList.map((ex, ei) => ({ ex, ei })).filter(o => o.ex.gid === gid);
  const m = Engine.exMode(mem[0].ex), L = 'ABC';
  const n = Math.max(...mem.map(o => o.ex.sets.length));
  const open = window._openRounds || (window._openRounds = new Set());
  const members = mem.map((o, k) => {
    const pr = _prText(o.ex);
    return `
    <div class="mode-mbr" data-name="${escHtml(o.ex.name)}">
      <span class="mode-letter">${L[k]}</span>
      <div class="mode-mbr-main">
        <div class="mode-mbr-name">${escHtml(o.ex.name)}<span class="mode-part">${getPartLabel(o.ex.part || part)}</span></div>
        ${pr ? `<div class="ex-pr-tag">${pr}</div>` : ''}
        ${_unitPillsHtml(o.ei, o.ex.unit || 'kg', ctx)}
      </div>
      ${_exToolsHtml(`removeMember(${o.ei},${ctx})`, `移除 ${L[k]}`)}
      ${_lastHtml(o.ex)}
    </div>`;
  }).join('');
  const val = v => v !== '' && v != null;
  const roundHtml = r => {
    if (r !== n - 1 && !open.has(gid + ':' + r)) {
      const txt = mem.map((o, k) => {
        const s = o.ex.sets[r] || {}, u = o.ex.unit || 'kg';
        return `${L[k]} ${val(s.weight) ? kgToDisplayUnit(s.weight, u) : '—'}×${val(s.reps) ? s.reps : '—'}`;
      }).join('　');
      return `<div class="mode-done"><span class="mode-done-n">第 ${r+1} 輪</span><span class="mode-done-v">${txt}</span>
        <button onclick="openRound('${gid}',${r},${ctx})">修改</button></div>`;
    }
    return `<div class="mode-round">
      <div class="mode-round-hd"><span>第 ${r+1} 輪</span>${n > 1 ? `<button onclick="removeRound('${gid}',${r},${ctx})">刪除這輪</button>` : ''}</div>
      ${mem.map((o, k) => `<div class="set-row"><span class="mode-letter">${L[k]}</span>${_setInputsHtml(o.ei, r, o.ex.sets[r] || { weight: '', reps: '' }, o.ex.unit || 'kg')}<span></span></div>`).join('')}
    </div>`;
  };
  return `<div class="exercise-item mode-box">
    ${_plateHtml(MODE_LABEL[m], `第 ${n} 輪`)}
    ${members}
    <div class="set-col-headers mode-cols"><div></div><div class="set-col-label">重量</div><div class="set-col-label">次數(下)</div><div></div></div>
    ${[...Array(n).keys()].map(roundHtml).join('')}
    <button class="add-set-btn" onclick="addRound('${gid}',${ctx})">＋ 新增一輪（整輪做完才開始休息計時）</button>
  </div>`;
}
// 休息暫停／遞減組編輯前整理：每段標上第幾組（舊紀錄也適用）；休息暫停每組固定兩格
function _normSegs(ex) {
  const groups = Engine.segGroups(ex);
  if (!groups.length) groups.push([{ weight: '', reps: '' }]);
  if (ex.mode === 'rp') groups.forEach(g => { if (g.length < 2) g.push({ weight: g[0].weight, reps: '' }); });
  groups.forEach((g, gi) => g.forEach(s => { s.g = gi; }));
  ex.sets = groups.flat();
  return groups;
}
// 休息暫停：第一格改重量時，第二格沒另外改過就跟著變
function _followWeight(el, ei, si) {
  const next = document.getElementById(`w-${ei}-${si + 1}`);
  const prev = el.dataset.prev ?? el.defaultValue;
  if (next && (next.value === '' || next.value === prev)) next.value = el.value;
  el.dataset.prev = el.value;
}
// 休息暫停／遞減組：一個框裡一組一組記，每組再分段
function _segBoxHtml(ex, ei, part, ctx) {
  const m = Engine.exMode(ex), rp = m === 'rp', unit = ex.unit || 'kg', rest = ex.rest || 15, pr = _prText(ex);
  const groups = _normSegs(ex);
  const sum = ex.sets.reduce((t, s) => t + (parseInt(s.reps) || 0), 0);
  let si = 0;
  const groupHtml = (g, gi) => {
    const last = gi === groups.length - 1;
    const rows = g.map((s, k) => {
      const i = si++;
      const gap = !k ? '' : !rp ? '<div class="mode-gap">降重量</div>'
        : last && !window._editId ? `<div class="mode-gap"><button onclick="RestTimer.start(${rest})">休 ${rest} 秒・點我倒數</button></div>`
        : `<div class="mode-gap">休 ${rest} 秒</div>`;
      const x = !rp && g.length > 1 ? _xBtnHtml(`removeSet(${ei},${i},${ctx})`, '刪除這段') : '<span></span>';
      return `${gap}<div class="set-row"${rp && !k ? ` oninput="if (event.target.id === 'w-${ei}-${i}') _followWeight(event.target,${ei},${i})"` : ''}>
        <div class="set-num">${k + 1}</div>${_setInputsHtml(ei, i, s, unit)}${x}</div>`;
    }).join('');
    return `<div class="mode-round">
      <div class="mode-round-hd"><span>第 ${gi + 1} 組</span>${groups.length > 1 ? `<button onclick="removeSegSet(${ei},${gi},${ctx})">刪除這組</button>` : ''}</div>
      ${rows}
      ${rp ? '' : `<button class="mode-seg-add" onclick="addSeg(${ei},${gi},${ctx})">＋ 下一段（降重量，不計時）</button>`}
    </div>`;
  };
  return `<div class="exercise-item mode-box">
    ${_plateHtml(MODE_LABEL[m], rp ? `段間休 ${rest} 秒` : '降重量接著做')}
    <div class="exercise-header" data-name="${escHtml(ex.name)}">
      <div class="ex-hd-left">
        <div class="exercise-name">${escHtml(ex.name)}${ex.part && ex.part !== part ? `<span class="mode-part">${getPartLabel(ex.part)}</span>` : ''}</div>
        ${pr ? `<div class="ex-pr-tag">${pr}</div>` : ''}
        ${_unitPillsHtml(ei, unit, ctx)}
      </div>
      ${_exToolsHtml(`removeEx(${ei},${ctx})`, '移除')}
    </div>
    ${_lastHtml(ex)}
    ${rp ? `<div class="mode-rest"><span>段間休息</span><div class="mode-rest-adj">
      <button onclick="setRest(${ei},-5,${ctx})" aria-label="少 5 秒">－</button>${rest} 秒<button onclick="setRest(${ei},5,${ctx})" aria-label="多 5 秒">＋</button></div></div>` : ''}
    <div class="set-col-headers"><div class="set-col-label">段</div><div class="set-col-label">重量(${unitLabelFor(unit)})</div><div class="set-col-label">次數(下)</div><div></div></div>
    ${groups.map(groupHtml).join('')}
    ${sum ? `<div class="mode-total"><span>合計</span><span>${groups.length} 組，${sum} 下</span></div>` : ''}
    <button class="add-set-btn" onclick="addSegSet(${ei},${ctx})">＋ 新增一組</button>
  </div>`;
}
// 熱身組切換
function toggleWarm(ei, si, date, part) {
  _syncInputs();
  const s = window.currentExercises[ei].sets[si];
  if (s.warm) delete s.warm; else s.warm = true;
  _persistDraftNow(part); _renderExerciseScreen(date, part);
}
// 超級組／巨人組：新增一輪（每個動作各加一組，帶入上一輪重量），整輪做完才開始休息計時
function addRound(gid, date, part) {
  _syncInputs();
  const mem = window.currentExercises.filter(ex => ex.gid === gid);
  const n = Math.max(...mem.map(ex => ex.sets.length));
  mem.forEach(ex => {
    while (ex.sets.length < n) ex.sets.push({ weight: '', reps: '' });
    ex.sets.push({ weight: ex.sets[n - 1].weight, reps: '' });
  });
  if (!window._editId) RestTimer.start();
  _persistDraftNow(part); _renderExerciseScreen(date, part);
}
function removeRound(gid, r, date, part) {
  _syncInputs();
  window.currentExercises.filter(ex => ex.gid === gid).forEach(ex => { if (ex.sets.length > 1) ex.sets.splice(r, 1); });
  if (window._openRounds) window._openRounds.clear();
  _persistDraftNow(part); _renderExerciseScreen(date, part);
}
function openRound(gid, r, date, part) {
  _syncInputs();
  (window._openRounds || (window._openRounds = new Set())).add(gid + ':' + r);
  _renderExerciseScreen(date, part);
}
// 移除超級組裡的一個動作：剩一個就變回一般組，巨人組剩兩個就變超級組
function removeMember(ei, date, part) {
  _syncInputs();
  const list = window.currentExercises, gid = list[ei].gid;
  list.splice(ei, 1);
  const rest = list.filter(ex => ex.gid === gid);
  if (rest.length === 1) { delete rest[0].mode; delete rest[0].gid; }
  else if (rest.length === 2) rest.forEach(ex => { ex.mode = 'super'; });
  _persistDraftNow(part); _renderExerciseScreen(date, part);
}
// 遞減組：在第 gi 組後面加一段；重量留空、不計時
function addSeg(ei, gi, date, part) {
  _syncInputs();
  const sets = window.currentExercises[ei].sets;
  sets.splice(sets.map(s => s.g).lastIndexOf(gi) + 1, 0, { weight: '', reps: '', g: gi });
  _persistDraftNow(part); _renderExerciseScreen(date, part);
}
// 休息暫停／遞減組：新增一組（帶上一組第一段的重量），開始組間休息計時
function addSegSet(ei, date, part) {
  _syncInputs();
  const ex = window.currentExercises[ei], groups = _normSegs(ex);
  ex.sets.push({ weight: groups[groups.length - 1][0].weight, reps: '', g: groups.length });
  _normSegs(ex);
  if (!window._editId) RestTimer.start();
  _persistDraftNow(part); _renderExerciseScreen(date, part);
}
function removeSegSet(ei, gi, date, part) {
  _syncInputs();
  const ex = window.currentExercises[ei];
  ex.sets = ex.sets.filter(s => s.g !== gi);
  _persistDraftNow(part); _renderExerciseScreen(date, part);
}
function setRest(ei, d, date, part) {
  _syncInputs();
  const ex = window.currentExercises[ei];
  ex.rest = Math.min(120, Math.max(5, (ex.rest || 15) + d));
  _persistDraftNow(part); _renderExerciseScreen(date, part);
}

let _persistTimer = null;
function _persistDraftSoon(part) {
  if (!Session.isActive()) return;
  clearTimeout(_persistTimer);
  _persistTimer = setTimeout(() => { _syncInputs(); Session.savePartDraft(part, window.currentExercises); }, 500);
}
function _persistDraftNow(part) {
  if (Session.isActive() && part) Session.savePartDraft(part, window.currentExercises);
}

// 訓練模式：完成此部位，存回 session 草稿後回到選部位頁
function finishPart(date, part) {
  _syncInputs();
  Session.savePartDraft(part, window.currentExercises);
  showToast(getPartLabel(part) + ' 已記錄 ✓');
  _render('selectBodyPart', { date });
}

// 訓練模式：結束整個 session，逐部位寫入資料庫
function endTraining() {
  if (currentScreen === 'addExercises' && currentParams.part) {
    _syncInputs();
    Session.savePartDraft(currentParams.part, window.currentExercises);
  }
  const s = Session.get();
  if (!s) { _render('home', {}); return; }
  const draftParts = (s.parts || []).map(p => ({ part: p.part, exercises: cleanExercises(p.exercises) }))
    .filter(p => p.exercises.length > 0);

  if (!draftParts.length) {
    if (!confirm('本次訓練還沒有任何紀錄，確定結束並放棄？')) return;
    Session.end(); window.currentExercises = []; window._editId = null; stack.length = 0;
    _render('home', {});
    return;
  }
  if (!confirm(`結束訓練並儲存 ${draftParts.length} 個部位的紀錄？`)) return;

  const date = s.date;
  const duration = Math.min(600, Math.max(1, Math.round((Date.now() - s.startedAt) / 60000)));
  const endStr = currentTimeStr();
  const _xpBefore = levelInfo(totalXp());
  const beforePRs = prSnapshot(draftParts.flatMap(p => p.exercises));
  draftParts.forEach(p => {
    writePartWorkouts(date, p.part, p.exercises, { timestamp: Date.now(), startTime: s.startStr, endTime: endStr, duration });
  });
  const prNames = newPRNames(beforePRs);
  const _xpAfter = levelInfo(totalXp());
  const _gain = _xpAfter.total - _xpBefore.total;

  Session.end(); window.currentExercises = []; window._editId = null; stack.length = 0;

  const touched = [...new Set(draftParts.flatMap(p => [p.part, ...p.exercises.map(ex => ex.part).filter(Boolean)]))];
  if (typeof ANIM !== 'undefined') touched.forEach(pt => ANIM.queuePartGlow(pt));
  const levelUp = _xpAfter.level > _xpBefore.level;
  const after = () => {
    _render('dayDetail', { date });
    if (levelUp) showLevelUp(_xpAfter.level, _xpBefore.level);
  };
  if (typeof ANIM === 'undefined') { showToast('訓練已儲存 ✓'); after(); return; }
  ANIM.battleResult({
    parts: touched.map(pt => PART_LABEL_MAP[pt] || getPartLabel(pt)).join('・'),
    gain: _gain, before: _xpBefore, after: _xpAfter, levelUp, prNames,
  }, after);
}

function _syncInputs() {
  const st = document.getElementById('workout-start-time');
  if (st && st.value) window._workoutStartStr = st.value;
  const et = document.getElementById('workout-end-time');
  if (et && et.value) window._workoutEndStr = et.value;
  (window.currentExercises||[]).forEach((ex,ei) => {
    const exUnit = ex.unit || 'kg';
    ex.sets.forEach((s,si) => {
      const w = document.getElementById(`w-${ei}-${si}`);
      const r = document.getElementById(`r-${ei}-${si}`);
      // 重量沒有真的改過就保留原始 kg：不然每切一次單位都會四捨五入一次（62.5 → 137.8 磅 → 62.51）
      if (w && (w.value === '' || parseFloat(w.value) !== kgToDisplayUnit(s.weight, exUnit)))
        s.weight = w.value !== '' ? displayToKgUnit(w.value, exUnit) : '';
      if (r) s.reps = r.value;
    });
  });
}

function addExToList(name, date, part) {
  if ((window.currentExercises||[]).find(e=>e.name===name && !e.mode)) { showToast('此動作已加入'); closePicker(); return; }
  _syncInputs();
  window.currentExercises = window.currentExercises || [];
  window.currentExercises.push({name, unit: getUnit(), sets:[{weight:'',reps:''}]});
  closePicker();
  _persistDraftNow(part);
  _renderExerciseScreen(date, part);
}

function removeEx(ei, date, part) { _syncInputs(); window.currentExercises.splice(ei,1); _persistDraftNow(part); _renderExerciseScreen(date,part); }
function addSet(ei, date, part) {
  _syncInputs();
  const sets = window.currentExercises[ei].sets;
  const last = sets[sets.length - 1];
  const hasFill = last && (last.weight !== '' || last.reps !== '');
  sets.push(hasFill ? { weight: last.weight, reps: last.reps } : { weight: '', reps: '' });
  if (!window._editId) RestTimer.start();
  _persistDraftNow(part);
  _renderExerciseScreen(date, part);
}
function removeSet(ei, si, date, part) {
  if (window.currentExercises[ei].sets.length===1) { showToast('至少需要一組'); return; }
  _syncInputs(); window.currentExercises[ei].sets.splice(si,1); _persistDraftNow(part); _renderExerciseScreen(date,part);
}

function saveWeightWorkout(date, part) {
  _syncInputs();
  const exercises = cleanExercises(window.currentExercises);
  if (!exercises.length) { showToast('請填寫至少一組資料'); return; }

  const startTimeEl = document.getElementById('workout-start-time');
  const endTimeEl   = document.getElementById('workout-end-time');
  const startTime = startTimeEl?.value || window._workoutStartStr || '';
  const endTime   = endTimeEl?.value   || window._workoutEndStr   || '';
  let duration = calcDuration(startTime, endTime) || window._workoutDuration || null;
  if (!duration && window._workoutStartTime) {
    const mins = Math.round((Date.now() - window._workoutStartTime) / 60000);
    if (mins > 0 && mins <= 600) duration = mins;
  }

  const meta = {timestamp:Date.now(), startTime, ...(endTime?{endTime}:{}), duration};
  const wasEdit = !!window._editId;
  const _xpBefore = levelInfo(totalXp());
  // PR 比對：存檔前先記下各動作（各模式）舊 PR
  const _beforePRs = prSnapshot(exercises);
  writePartWorkouts(date, part, exercises, meta, window._editId);
  const prNames = newPRNames(_beforePRs);
  const _xpAfter = levelInfo(totalXp());
  const _gain = _xpAfter.total - _xpBefore.total;
  const xpTag = _gain > 0 ? `　+${_gain} XP` : '';
  showToast((prNames.length
    ? `突破紀錄！${prNames.slice(0,2).join('・')}${prNames.length > 2 ? '…' : ''}`
    : (wasEdit ? '已更新 ✓' : '訓練已儲存 ✓')) + xpTag);
  if (typeof ANIM !== 'undefined') ANIM.queuePartGlow(part);
  if (_xpAfter.level > _xpBefore.level) setTimeout(() => showLevelUp(_xpAfter.level), 700);
  window.currentExercises = []; window._editId = null;
  setTimeout(()=>{ stack.length=0; App.goTo('dayDetail',{date}); }, 500);
}

// ── Exercise Picker (Bottom Sheet) ─────────────────────────────────────────

let _pd='', _pp='', _peq='';  // _peq：器材篩選（''＝全部）
// 特殊組選動作：{kind, home, chosen:[{name, part}]}；null＝一般「選擇動作」。_pp 可切到別的部位（跨部位超級組）
let _pick = null;

function startModePick(kind, date, part) {
  _pick = { kind, home: part, chosen: [] };
  openPicker(date, part);
}
function _pickTitle() {
  if (!_pick) return '選擇動作';
  const need = MODE_SIZE[_pick.kind];
  return need > 1 ? `${MODE_LABEL[_pick.kind]}：選第 ${_pick.chosen.length + 1}／${need} 個動作` : `${MODE_LABEL[_pick.kind]}：選一個動作`;
}
function _pickPartBarHtml() {
  if (!_pick) return '';
  const chosen = _pick.chosen.length
    ? `<p class="pick-chosen">已選：${_pick.chosen.map((c, k) => `${'ABC'[k]} ${escHtml(c.name)}`).join('　')}</p>` : '';
  return `${chosen}<div class="picker-eq-bar pick-part-bar" role="group" aria-label="選部位">${BODY_PARTS.map(p =>
    `<button class="unit-pill picker-eq-pill${_pp === p.id ? ' active' : ''}" aria-pressed="${_pp === p.id}" onclick="_setPickPart('${p.id}')">${p.label}</button>`).join('')}</div>`;
}
function _setPickPart(pt) {
  _pp = pt; _peq = '';
  _refreshPickHead();
  const bar = document.querySelector('.picker-eq-bar:not(.pick-part-bar)'); if (bar) bar.innerHTML = _eqBarHtml();
  _filterPicker(document.getElementById('picker-search')?.value || '');
  const list = document.getElementById('picker-list'); if (list) list.scrollTop = 0;
}
function _refreshPickHead() {
  const t = document.querySelector('#p-sheet .sheet-title'); if (t) t.textContent = _pickTitle();
  const h = document.getElementById('pick-head'); if (h) h.innerHTML = _pickPartBarHtml();
}
function _pickChoose(name) {
  _pick.chosen.push({ name, part: _pp });
  if (_pick.chosen.length < MODE_SIZE[_pick.kind]) {
    _refreshPickHead();
    _filterPicker(document.getElementById('picker-search')?.value || '');
    return;
  }
  const { kind, home, chosen } = _pick;
  const gid = isGroupMode(kind) ? genId() : null;
  _syncInputs();
  window.currentExercises = window.currentExercises || [];
  chosen.forEach(c => {
    const ex = { name: c.name, unit: getUnit(), mode: kind, sets: [{ weight: '', reps: '' }] };
    if (gid) ex.gid = gid;
    if (c.part !== home) ex.part = c.part;
    if (kind === 'rp') ex.rest = 15;
    window.currentExercises.push(ex);
  });
  _pick = null;
  closePicker();
  _persistDraftNow(home);
  _renderExerciseScreen(_pd, home);
}

function openPicker(date, part) {
  if (document.getElementById('p-sheet')) return;
  lockScroll();
  _pd=date; _pp=part; _peq=''; _syncInputs();

  const overlay = Object.assign(document.createElement('div'),{id:'p-overlay',className:'overlay'});
  overlay.onclick = closePicker;
  document.body.appendChild(overlay);

  const sheet = Object.assign(document.createElement('div'),{id:'p-sheet',className:'bottom-sheet'});
  sheet.innerHTML = `
    <div class="sheet-handle"></div>
    <div class="sheet-top">
      <span class="sheet-title">${_pickTitle()}</span>
      <button class="sheet-close" onclick="closePicker()" aria-label="關閉">${ic('x')}</button>
    </div>
    <div class="sheet-search-wrap">
      <input id="picker-search" class="sheet-search-input" type="text" placeholder="搜尋動作（中英文皆可）…" autocomplete="off" oninput="_filterPicker(this.value)">
    </div>
    <div id="pick-head">${_pickPartBarHtml()}</div>
    <div class="picker-eq-bar" role="group" aria-label="依器材篩選">${_eqBarHtml()}</div>
    <div id="picker-list" class="sheet-list">${_buildPickerList('')}</div>`;
  document.body.appendChild(sheet);
  requestAnimationFrame(()=>{ overlay.classList.add('open'); sheet.classList.add('open'); });
}

function closePicker() {
  _pick = null;
  unlockScroll();
  ['p-sheet','p-overlay'].forEach(id=>{
    const el=document.getElementById(id); if(!el) return;
    el.classList.remove('open'); setTimeout(()=>el.remove(),300);
  });
}

// 取得動作對應的英文名（來自 exercises-dataset）
// 沒有 dataset 對應時，以 free-exercise-db 資料夾名當英文名（底線換空白）
function _exEngName(zhName) {
  const m = _mapEntry(zhName);
  if (!m) return '';
  const ex = m.l ? EX_INDEX_BY_ID[m.l] : null;
  if (ex) return ex.name;
  return m.f ? m.f.replace(/_/g, ' ') : '';
}

function _buildPickerList(q) {
  // 一般選動作：已加入的一般組動作不能重複；特殊組：同一組不能選同一個動作兩次
  const added = _pick ? new Set(_pick.chosen.map(c => c.name))
    : new Set((window.currentExercises||[]).filter(e => !e.mode).map(e=>e.name));
  const last = DB.lastForPart(_pp, true);
  const presets = PRESET_EXERCISES[_pp] || [], customs = DB.customEx(_pp);
  // 已刪除的自訂動作不再出現在「上次使用」（歷史紀錄本身不受影響）
  const recentNames = (last ? last.exercises.filter(e=>!e.from).map(e=>e.name) : [])
    .filter(n => presets.includes(n) || customs.includes(n) || !DB.isRemovedCustom(_pp, n));
  const favs = DB.favorites(_pp);
  const all = [...new Set([...favs,...recentNames,...presets,...customs])];
  const qLow = q.trim().toLowerCase();
  // 同時搜尋中文名與英文原名（REDESIGN_PROMPT：附英文原名搜尋）
  const filtered = all
    .filter(n => !qLow || n.toLowerCase().includes(qLow) || _exEngName(n).toLowerCase().includes(qLow))
    .filter(n => !_peq || _exEquip(n) === _peq);
  // 找不到時不留死路：直接提供「把搜尋字新增為自訂動作」
  if (!filtered.length) return `<p class="picker-empty">${qLow ? `找不到「${escHtml(q)}」` : '沒有符合的動作'}${_peq ? `（${_peq}）` : ''}</p>${_customAddRow(q.trim())}`;

  // 排序：最愛 → 上次使用 → 所有動作／搜尋結果，每個動作只出現一次（搜尋時最愛一樣置頂）
  const favFiltered = favs.filter(n=>filtered.includes(n));
  const recentFiltered = !qLow ? recentNames.filter(n=>filtered.includes(n) && !favs.includes(n)) : [];
  const rest = filtered.filter(n=>!favs.includes(n) && (!recentNames.includes(n)||qLow));

  const item = name => {
    const isAdded = added.has(name), isRecent = !qLow && recentNames.includes(name);
    const esc = name.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
    const thumbs = getThumbSources(name);
    const engName = _exEngName(name);

    const thumbHtml = thumbs.length
      ? `<img class="ex-thumb" src="${thumbs[0]}" data-next="${thumbs.slice(1).join('|')}" loading="lazy" alt=""
           onerror="_thumbNext(this)">`
      : `<span class="ex-thumb-icon">${ic('barbell', 'ic-lg')}</span>`;

    const meta = (isRecent ? '<span class="picker-tag">上次使用</span>' : '')
      + (isAdded ? '<span class="picker-tag">已加入</span>' : '')
      + (engName && !isAdded && !isRecent ? `<span class="picker-ex-eng">${escHtml(engName)}</span>` : '');
    // 縮圖（看示範）、名稱（加入）、垃圾桶、星星是四個獨立按鈕；星星固定在最右側一欄對齊
    // 按下名稱時左側出現 ▶ 游標（DESIGN.md 選中語彙）
    return `<div class="picker-ex-row${isAdded?' is-added':''}" data-name="${esc}">
      <button class="ex-thumb-wrap" onclick="showDemo(this.closest('.picker-ex-row').dataset.name)" aria-label="看「${esc}」示範">
        ${thumbHtml}
      </button>
      <button class="picker-ex-info" onclick="_pickerTap(this)"${isAdded?' aria-disabled="true"':''}>
        <span class="picker-ex-name">${escHtml(name)}</span>
        ${meta ? `<span class="picker-ex-meta">${meta}</span>` : ''}
      </button>
      ${customs.includes(name) && !presets.includes(name)
        ? `<button class="btn-icon picker-ex-act picker-ex-del" onclick="_pickerDelCustom(this)" aria-label="刪除自訂動作">${ic('trash')}</button>` : ''}
      <button class="btn-icon picker-ex-act picker-ex-fav${favs.includes(name)?' is-on':''}" onclick="_pickerFav(this)"
        aria-pressed="${favs.includes(name)}" aria-label="${favs.includes(name)?'取消收藏':'加入最愛'}">${ic(favs.includes(name)?'star-filled':'star')}</button>
    </div>`;
  };

  // 分段標題：「名稱 ─── 數量」的視窗分隔線（不用小字大寫眉標）
  const sec = (label, ns) => `<h3 class="picker-sec"><span>${escHtml(label)}</span><i aria-hidden="true"></i><span class="picker-sec-n">${ns.length}</span></h3>${ns.map(item).join('')}`;
  let html='';
  if (favFiltered.length) html += sec('最愛', favFiltered);
  if (recentFiltered.length) html += sec('上次使用', recentFiltered);
  // 其餘動作依動作類型分段（PRESET_GROUPS 順序）；自訂動作（與歷史中不在預設清單的名稱）排最後
  const groups = (PRESET_GROUPS[_pp] || []).map(([g, ns]) => [g, ns.filter(n => rest.includes(n))]);
  const grouped = new Set(groups.flatMap(g => g[1]));
  groups.filter(g => g[1].length).forEach(([g, ns]) => { html += sec(g, ns); });
  // 自訂動作固定在最後，段尾是「新增自訂動作」指令列（取代原本常駐底部的輸入框）
  html += sec('自訂動作', rest.filter(n => !grouped.has(n))) + _customAddRow('');
  return html;
}

function _pickerTap(el) {
  const row = el.closest('.picker-ex-row');
  if (!row||row.classList.contains('is-added')) return;
  if (_pick) { _pickChoose(row.dataset.name); return; }
  addExToList(row.dataset.name, _pd, _pp);
}
function _pickerDemo(el) {
  const row = el.closest('.picker-ex-row');
  if (row) showDemo(row.dataset.name);
}
// 器材：預設動作看對照表 e；自訂動作（及歷史中不在預設清單的名稱）沒有器材資料 → 自訂
const EQUIP_FILTERS = ['槓鈴', '啞鈴', '繩索', '機械', '徒手', '其他', '自訂'];
function _exEquip(name) { return (_mapEntry(name) || {}).e || '自訂'; }
function _eqBarHtml() {
  return ['', ...EQUIP_FILTERS].map(e =>
    `<button class="unit-pill picker-eq-pill${_peq === e ? ' active' : ''}" aria-pressed="${_peq === e}" onclick="_setPickerEq('${e}')">${e || '全部'}</button>`).join('');
}
function _setPickerEq(e) {
  _peq = e;
  const bar = document.querySelector('.picker-eq-bar:not(.pick-part-bar)'); if (bar) bar.innerHTML = _eqBarHtml();
  _filterPicker(document.getElementById('picker-search')?.value || '');
  const list = document.getElementById('picker-list'); if (list) list.scrollTop = 0;
}
function _pickerFav(el) {
  const name = el.closest('.picker-ex-row')?.dataset.name;
  if (!name) return;
  const on = DB.toggleFavorite(_pp, name);
  const list = document.getElementById('picker-list'), top = list ? list.scrollTop : 0;
  _filterPicker(document.getElementById('picker-search')?.value || '');
  if (list) list.scrollTop = top;
  showToast(on ? '已加入最愛' : '已取消收藏');
}
function _pickerDelCustom(el) {
  const name = el.closest('.picker-ex-row')?.dataset.name;
  if (!name || !confirm(`從清單刪除自訂動作「${name}」？
（已記錄的訓練、PR、圖表都會保留）`)) return;
  DB.removeCustomEx(_pp, name);
  _filterPicker(document.getElementById('picker-search')?.value || '');
  showToast('已從清單刪除');
}
function _filterPicker(q) { const el=document.getElementById('picker-list'); if(el) el.innerHTML=_buildPickerList(q); }
// 新增自訂動作：平常是一列指令，點了才在原地展開輸入框
function _customAddRow(prefill) {
  const esc = escHtml(prefill);
  return `<div class="picker-add" id="picker-add">
    <button class="add-set-btn picker-add-btn" data-prefill="${esc}" onclick="_openCustomInput(this.dataset.prefill)">＋ ${prefill ? `新增「${esc}」為自訂動作` : '新增自訂動作'}</button>
  </div>`;
}
function _openCustomInput(prefill) {
  const box = document.getElementById('picker-add'); if (!box) return;
  box.innerHTML = `<div class="picker-add-form">
    <input id="custom-ex-input" class="sheet-search-input" type="text" maxlength="20" placeholder="動作名稱" value="${escHtml(prefill || '')}"
      onkeydown="if(event.key==='Enter')_addCustomEx();if(event.key==='Escape')_closeCustomInput()">
    <button class="btn btn-primary btn-sm" onclick="_addCustomEx()">新增</button>
    <button class="btn-icon picker-ex-act" onclick="_closeCustomInput()" aria-label="取消">${ic('x')}</button>
  </div>`;
  const input = document.getElementById('custom-ex-input');
  input.focus(); input.scrollIntoView({ block: 'nearest' });
}
function _closeCustomInput() {
  const box = document.getElementById('picker-add'); if (box) box.outerHTML = _customAddRow('');
}
function _addCustomEx() {
  const input=document.getElementById('custom-ex-input');
  const name=input?.value.trim();
  if (!name) { showToast('請輸入動作名稱'); return; }
  if (name.length > 20) { showToast('動作名稱最多 20 字'); return; }
  DB.addCustomEx(_pp,name);
  if (_pick) { _pickChoose(name); return; }
  addExToList(name,_pd,_pp);
}

// ── Add Cardio ─────────────────────────────────────────────────────────────

function addCardio({date, typeId, existing}, {title}) {
  title.textContent = (window._editId?'編輯：':'')+getTypeInfo(typeId).label;
  const isSwim = typeId==='swim';
  const initStart = existing?.startTime || currentTimeStr();
  const initEnd   = existing?.endTime   || '';

  document.getElementById('content').innerHTML = `
    <div class="time-bar">
      <span class="time-bar-label">訓練時間</span>
      <div class="time-range">
        <input type="time" id="cardio-start" class="time-input" value="${initStart}">
        <span class="time-sep">～</span>
        <input type="time" id="cardio-end" class="time-input" value="${initEnd}">
      </div>
    </div>
    <div class="card">
      ${isSwim ? `
        <div class="form-group">
          <div class="form-label">記錄距離？</div>
          <div class="option-row" style="margin-bottom:8px">
            <button class="option-btn selected" id="tog-dist" onclick="togSwim('dist')">是</button>
            <button class="option-btn" id="tog-nodist" onclick="togSwim('nodist')">否</button>
          </div>
          <div id="swim-dist-row" style="display:flex;gap:8px">
            <input type="number" class="form-input" id="swim-dist" placeholder="距離" inputmode="decimal" step="0.1" style="flex:2">
            <select class="form-input" id="swim-unit" style="flex:1"><option value="m">公尺</option><option value="km">公里</option></select>
          </div>
        </div>
        <div class="form-group">
          <div class="form-label">記錄趟數？</div>
          <div class="option-row" style="margin-bottom:8px">
            <button class="option-btn selected" id="tog-laps" onclick="togSwim('laps')">是</button>
            <button class="option-btn" id="tog-nolaps" onclick="togSwim('nolaps')">否</button>
          </div>
          <div id="swim-laps-row"><input type="number" class="form-input" id="swim-laps" placeholder="趟數" inputmode="numeric"></div>
        </div>
        <div class="form-group">
          <div class="form-label">時間（分鐘，可不填，自動從起訖計算）</div>
          <input type="number" class="form-input" id="duration" placeholder="例：45" inputmode="numeric">
        </div>
      ` : `
        <div class="form-group">
          <div class="form-label">距離（公里）</div>
          <input type="number" class="form-input" id="distance" placeholder="例：5.0" inputmode="decimal" step="0.1">
        </div>
        <div class="form-group">
          <div class="form-label">時間（分鐘，可不填，自動從起訖計算）</div>
          <input type="number" class="form-input" id="duration" placeholder="例：30" inputmode="numeric">
        </div>
        ${typeId==='bike'||typeId==='outdoor_run'?`
        <div class="form-group">
          <div class="form-label">備註（選填）</div>
          <input type="text" class="form-input" id="notes" placeholder="例：山路、天氣晴">
        </div>`:''}
      `}
    </div>
    <button class="btn btn-primary" onclick="saveCardio('${date}','${typeId}')">${window._editId?'更新紀錄':'完成紀錄'}</button>`;

  window._swimShow = {dist:true, laps:true};

  if (existing) {
    setTimeout(()=>{
      if (isSwim) {
        if (existing.distance != null) { const el=document.getElementById('swim-dist'); if(el) el.value=existing.distance; const su=document.getElementById('swim-unit'); if(su) su.value=existing.distanceUnit||'m'; }
        if (existing.laps) { const el=document.getElementById('swim-laps'); if(el) el.value=existing.laps; }
      } else {
        if (existing.distance) { const el=document.getElementById('distance'); if(el) el.value=existing.distance; }
        if (existing.notes) { const el=document.getElementById('notes'); if(el) el.value=existing.notes; }
      }
      if (existing.duration) { const el=document.getElementById('duration'); if(el) el.value=existing.duration; }
    }, 0);
  }
}

function togSwim(opt) {
  const s=window._swimShow=window._swimShow||{dist:true,laps:true};
  const isDist=opt==='dist'||opt==='nodist';
  if (isDist) {
    s.dist=opt==='dist';
    document.getElementById('tog-dist').classList.toggle('selected',s.dist);
    document.getElementById('tog-nodist').classList.toggle('selected',!s.dist);
    document.getElementById('swim-dist-row').style.display=s.dist?'flex':'none';
  } else {
    s.laps=opt==='laps';
    document.getElementById('tog-laps').classList.toggle('selected',s.laps);
    document.getElementById('tog-nolaps').classList.toggle('selected',!s.laps);
    document.getElementById('swim-laps-row').style.display=s.laps?'block':'none';
  }
}

function saveCardio(date, typeId) {
  const isSwim=typeId==='swim';
  const startTime = document.getElementById('cardio-start')?.value || '';
  const endTime   = document.getElementById('cardio-end')?.value   || '';
  const w={id:window._editId||genId(), date, timestamp:Date.now(), type:typeId};
  if (startTime) w.startTime = startTime;
  if (endTime)   w.endTime   = endTime;

  if (isSwim) {
    const s=window._swimShow||{dist:true,laps:true};
    const dv=document.getElementById('swim-dist')?.value;
    const lv=document.getElementById('swim-laps')?.value;
    const dur=document.getElementById('duration')?.value;
    if (!dv&&!lv&&!dur&&!startTime) { showToast('請至少填寫一項資料'); return; }
    if (s.dist&&dv) { w.distance=parseFloat(dv); w.distanceUnit=document.getElementById('swim-unit').value; }
    if (s.laps&&lv) w.laps=parseInt(lv);
    if (dur) w.duration=parseInt(dur);
    else { const calc=calcDuration(startTime,endTime); if(calc) w.duration=calc; }
  } else {
    const dv=document.getElementById('distance')?.value;
    const dur=document.getElementById('duration')?.value;
    const notes=document.getElementById('notes')?.value;
    if (!dv&&!dur&&!startTime) { showToast('請至少填寫距離或時間'); return; }
    if (dv) w.distance=parseFloat(dv);
    if (dur) w.duration=parseInt(dur);
    else { const calc=calcDuration(startTime,endTime); if(calc) w.duration=calc; }
    if (notes) w.notes=notes.trim();
  }

  const _xpBefore = levelInfo(totalXp());
  if (window._editId) { DB.updateWorkout(window._editId, w); }
  else { DB.addWorkout(w); }
  const _xpAfter = levelInfo(totalXp());
  const _gain = _xpAfter.total - _xpBefore.total;
  const xpTag = _gain > 0 ? `　+${_gain} XP` : '';
  showToast((window._editId ? '已更新 ✓' : '訓練已儲存 ✓') + xpTag);
  if (_xpAfter.level > _xpBefore.level) setTimeout(() => showLevelUp(_xpAfter.level), 700);
  window._editId = null;
  setTimeout(()=>{ stack.length=0; App.goTo('dayDetail',{date}); },500);
}

// ── Exercise Stats Modal ────────────────────────────────────────────────────

// 動作進度：各模式 PR 分開列；圖表可切模式（預設一般組，沒有一般組紀錄就用第一個有紀錄的模式）
let _statsMode = 'normal';
function showExerciseStats(name, mode) {
  const existing = document.getElementById('stats-modal');
  if (existing && !mode) return;
  const hist = DB.getExerciseHistory(name);
  const u    = unitLabel();
  const have = Engine.MODES.filter(m => hist.some(h => h.mode === m));
  _statsMode = mode || (have.includes('normal') || !have.length ? 'normal' : have[0]);

  const prRows = Engine.MODES.map(m => {
    const pr = computePR(name, m);
    if (!pr && m !== 'normal') return '';
    const val = !pr ? '<span class="stats-pr-none">尚無紀錄</span>'
      : m === 'rp' ? `${kgToDisplay(pr.weight)} ${u} × ${pr.segs.join('+')}`
      : m === 'drop' ? `第一段 ${kgToDisplay(pr.weight)} ${u} × ${pr.reps}`
      : `${kgToDisplay(pr.weight)} ${u} × ${pr.reps}`;
    return `<div class="stats-pr-row"><b class="${m === 'normal' ? 'is-plain' : ''}">${MODE_SHORT[m]}</b><span>${val}</span><i>${pr && pr.date ? formatDateShort(pr.date) : ''}</i></div>`;
  }).join('');
  const prSection = `<div class="stats-chart-title" style="margin-bottom:6px">個人紀錄（各模式分開）</div>${prRows}`;

  const chartHist = _statsMode === 'all' ? hist : hist.filter(h => h.mode === _statsMode);
  // 同一天多筆（一般＋超級）合併成一點：取最大重量、訓練量相加
  const byDate = {};
  chartHist.forEach(h => {
    const d = byDate[h.date] || (byDate[h.date] = { maxWeight: 0, totalVol: 0 });
    d.maxWeight = Math.max(d.maxWeight, h.maxWeight); d.totalVol += h.totalVol;
  });
  const dates = Object.keys(byDate).sort();
  const weightSeries = dates.map(d => ({ value: kgToDisplay(byDate[d].maxWeight), label: d.slice(5) }));
  const volSeries    = dates.map(d => ({ value: Math.round(kgToDisplay(byDate[d].totalVol)), label: d.slice(5) }));
  const esc = escHtml(name);
  const tabs = have.length > 1 ? `<div class="stats-mode-tabs" role="group" aria-label="圖表模式">${[...have, 'all'].map(m =>
    `<button class="unit-pill${_statsMode === m ? ' active' : ''}" aria-pressed="${_statsMode === m}" data-name="${esc}" onclick="showExerciseStats(this.dataset.name,'${m}')">${m === 'all' ? '全部' : MODE_SHORT[m]}</button>`).join('')}</div>` : '';

  const chartSection = (tabs || '') + (dates.length >= 2 ? `
    <div style="margin-bottom:16px">
      <div class="stats-chart-title">最大重量 (${u})</div>
      ${buildSvgLineChart(weightSeries)}
    </div>
    <div style="margin-bottom:16px">
      <div class="stats-chart-title">單次訓練量 (${u})</div>
      ${buildSvgLineChart(volSeries, { color: '#4ade80' })}
    </div>` : (hist.length ? '<p class="stats-pr-none" style="margin:8px 0 16px">這個模式的紀錄還不到兩天，累積後會出現圖表</p>' : ''));

  const histSection = hist.length ? `
    <div class="stats-chart-title" style="margin-bottom:6px">歷史紀錄</div>
    ${[...hist].reverse().slice(0, 10).map(h => `
      <div class="stats-hist-row">
        <span class="stats-hist-date">${formatDateShort(h.date)}</span>
        <span class="stats-hist-tag${h.mode === 'normal' ? ' is-plain' : ''}">${MODE_SHORT[h.mode]}</span>
        <span class="stats-hist-val">${h.text}</span>
      </div>`).join('')}` : '';

  const body = `${prSection}<div style="height:16px"></div>${chartSection}${histSection}`;
  if (existing) { existing.querySelector('.stats-body').innerHTML = body; return; }
  lockScroll();
  const overlay = document.createElement('div');
  overlay.id = 'stats-modal'; overlay.className = 'modal-overlay';
  overlay.onclick = e => { if (e.target === overlay) closeStats(); };
  overlay.innerHTML = `
    <div class="stats-card">
      <div class="modal-header" style="padding:16px 16px 12px;flex-shrink:0">
        <span class="modal-title">${esc}</span>
        <button class="modal-close" onclick="closeStats()" aria-label="關閉">${ic('x')}</button>
      </div>
      <div class="stats-body">${body}</div>
    </div>`;
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('open'));
}

function closeStats() {
  const el = document.getElementById('stats-modal');
  if (!el) return;
  unlockScroll();
  el.classList.remove('open');
  setTimeout(() => el.remove(), 250);
}

// ── Exercise Stats Screen ────────────────────────────────────────────────────

function exerciseStats({name}, {title}) {
  title.textContent = name;
  showExerciseStats(name);
  App.back();
}

// ── 雲端同步列（首頁／建立角色頁）──────────────────────────────────────────

function syncRowHtml(onboarding) {
  if (!window.Sync || !Sync.enabled()) return '';
  if (!Sync.signedIn()) {
    const label = onboarding ? '用 Google 帳號登入還原' : '用 Google 帳號登入，手機電腦自動同步';
    return `<div id="sync-row" class="data-mgmt"><button class="data-btn" onclick="Sync.signIn()">${ic('upload', 'ic-sm')} ${label}</button></div>`;
  }
  const s = Sync.info(), err = Sync.error();
  const when = s.lastSyncAt ? new Date(s.lastSyncAt).toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' }) : '同步中…';
  const msg = err ? `同步失敗（${escHtml(String(err))}），稍後自動重試` : `已同步 ${when}`;
  return `<div id="sync-row" class="sync-row"><span class="sync-text">${escHtml(s.email || '')}<br>${msg}</span>
    <button class="data-btn sync-out" onclick="Sync.signOut()">登出</button></div>`;
}

// ── Data Export / Import ────────────────────────────────────────────────

function exportData() {
  const raw = localStorage.getItem(DB.KEY);
  if (!raw) { showToast('沒有資料可匯出'); return; }
  const blob = new Blob([raw], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), {
    href: url, download: `健身紀錄_${getTodayStr()}.json`
  });
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  localStorage.setItem('lastExportDate', getTodayStr());
  showToast('已匯出 ✓');
}

function importData() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = '.json'; input.style.display = 'none';
  document.body.appendChild(input);
  input.onchange = e => {
    const file = e.target.files[0];
    document.body.removeChild(input);
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!Array.isArray(parsed.workouts)) { showToast('檔案格式不正確'); return; }
        const cur = DB._load();
        const existingIds = new Set(cur.workouts.map(w => w.id));
        const incoming = parsed.workouts.filter(w => w && w.id && !existingIds.has(w.id));
        const dupCount = parsed.workouts.length - incoming.length;
        // 新裝置（還沒建角色）：連角色一起還原；已有角色：保留目前角色，只合併紀錄
        const restoreAvatar = !cur.avatar && parsed.avatar && typeof parsed.avatar === 'object';
        // 體重：同一天以目前裝置為準；休養期間：去重合併
        const curBW = Array.isArray(cur.bodyWeights) ? cur.bodyWeights : [];
        const bwDates = new Set(curBW.map(e => e.date));
        const newBW = (Array.isArray(parsed.bodyWeights) ? parsed.bodyWeights : []).filter(e => e && e.date && !bwDates.has(e.date));
        const curRP = Array.isArray(cur.restPeriods) ? cur.restPeriods : [];
        const rpKeys = new Set(curRP.map(r => JSON.stringify(r)));
        const newRP = (Array.isArray(parsed.restPeriods) ? parsed.restPeriods : []).filter(r => r && !rpKeys.has(JSON.stringify(r)));
        if (!incoming.length && !restoreAvatar && !newBW.length && !newRP.length) { showToast('沒有新資料（全部重複）'); return; }
        const msg = restoreAvatar
          ? `從備份還原角色「${parsed.avatar.name || ''}」與 ${incoming.length} 筆紀錄？`
          : `合併 ${incoming.length} 筆新紀錄${dupCount ? `，略過 ${dupCount} 筆重複` : ''}${newBW.length ? `、${newBW.length} 筆體重` : ''}？`;
        if (!confirm(msg)) return;

        const now = Date.now();
        const merged = { ...cur, workouts: [...cur.workouts, ...incoming.map(w => ({ ...w, updatedAt: w.updatedAt || now }))] };
        if (restoreAvatar || newBW.length || newRP.length) merged.profileUpdatedAt = now;
        if (restoreAvatar) merged.avatar = parsed.avatar;
        if (newBW.length) merged.bodyWeights = [...curBW, ...newBW].sort((a, b) => a.date.localeCompare(b.date));
        if (newRP.length) merged.restPeriods = [...curRP, ...newRP];

        // 自訂動作／最愛：與雲端同步同一套規則（已刪除的不會因匯入舊備份而復活）
        if (parsed.custom || parsed.favorites || parsed.listTs) {
          const lists = window.Sync && Sync.mergeLists ? Sync.mergeLists(cur, parsed) : null;
          if (lists) Object.assign(merged, lists, { profileUpdatedAt: now });
        }
        // 註：PR 現由全部紀錄即時重算（computePR），匯入 workouts 後自動反映，不需合併 prs

        if (!DB._save(merged)) return;
        if (window.Sync) Sync.touchAll();
        showToast(restoreAvatar ? '已還原 ✓' : `已合併 ${incoming.length} 筆 ✓`);
        setTimeout(() => App.goHome(), 300);
      } catch { showToast('檔案讀取失敗，請確認格式正確'); }
    };
    reader.readAsText(file);
  };
  input.click();
}

// ── Avatar / XP System ─────────────────────────────────────────────────────
//
// 設計原則：經驗值永遠由「全部訓練紀錄」重新計算（純函數），
// 因此編輯或刪除紀錄時等級會自動修正，不會有殘留誤差。

const STAGES = [
  { min: 1,  title: '健身新手',   outfit: '#94a3b8', pants: '#64748b' },
  { min: 5,  title: '運動愛好者', outfit: '#38bdf8', pants: '#0284c7' },
  { min: 10, title: '健身達人',   outfit: '#34d399', pants: '#059669' },
  { min: 15, title: '肌肉戰士',   outfit: '#fb923c', pants: '#ea580c' },
  { min: 20, title: '健身大師',   outfit: '#a78bfa', pants: '#7c3aed' },
  { min: 30, title: '傳奇冠軍',   outfit: '#fbbf24', pants: '#d97706' },
];

function stageFor(level) {
  let s = STAGES[0];
  STAGES.forEach(st => { if (level >= st.min) s = st; });
  return s;
}
function stageIndex(level) {
  let i = 0;
  STAGES.forEach((st, idx) => { if (level >= st.min) i = idx; });
  return i;
}
function nextStage(level) { return STAGES.find(st => st.min > level) || null; }

// 單筆訓練 → XP（上限 300，避免單筆灌爆）
function calcWorkoutXp(w) {
  let xp = 20; // 基礎：有動就有分
  if (w.type === 'weight') {
    const exs = w.exercises || [];
    const vol  = workoutVolume(w);
    const sets = exs.reduce((s,ex)=>s+Engine.workSets(ex).length,0);
    xp += Math.round(vol / 100) + sets * 2;
  } else if (w.type === 'swim') {
    let m = parseFloat(w.distance) || 0;
    if (w.distanceUnit === 'km') m *= 1000;
    xp += Math.round(m / 50) + Math.round((w.duration || 0) / 2);
  } else if (w.type === 'bike') {
    xp += Math.round((parseFloat(w.distance) || 0) * 5) + Math.round((w.duration || 0) / 2);
  } else { // indoor_run / outdoor_run
    xp += Math.round((parseFloat(w.distance) || 0) * 10) + Math.round((w.duration || 0) / 2);
  }
  return Math.min(300, xp);
}

function totalXp() { return DB.all().reduce((s, w) => s + calcWorkoutXp(w), 0); }

// 升到下一級所需 XP：Lv1→2 = 100，之後每級 +50
function xpToNext(level) { return 100 + (level - 1) * 50; }

function levelInfo(xp) {
  let level = 1, rem = xp;
  while (level < 99 && rem >= xpToNext(level)) { rem -= xpToNext(level); level++; }
  return { level, cur: rem, need: xpToNext(level), total: xp };
}

// ── Avatar SVG ─────────────────────────────────────────────────────────────

function buildAvatarSvg(a, level) {
  const h = parseFloat(a.height) || 170, wt = parseFloat(a.weight) || 65;
  const bmi = wt / Math.pow(h / 100, 2);
  const si = stageIndex(level), st = stageFor(level);
  const skin = '#fcd7b8', skinDark = '#f0b98e';
  const hair = a.gender === 'f' ? '#6b4226' : '#3d2f23';

  // 體型：BMI → 身寬；身高 → 腿長
  const bodyW = 56 * Math.min(1.4, Math.max(0.75, 0.78 + (bmi - 18) * 0.035));
  const legH  = 40 * Math.min(1.15, Math.max(0.8, 0.85 + (h - 165) * 0.004));
  const armW  = 11 + si * 2;                 // 等級越高手臂越壯
  const flex  = si >= 3;                     // 高階：舉手秀肌肉
  const cx = 100, headY = 58, headR = 33;
  const torsoY = headY + headR + 2, torsoH = 62, legY = torsoY + torsoH - 6;
  const shY = torsoY + 10, shL = cx - bodyW / 2 + 3, shR = cx + bodyW / 2 - 3;

  // 髮型
  const hairSvg = a.gender === 'f'
    ? `<path d="M ${cx-headR} ${headY} a ${headR} ${headR} 0 0 1 ${headR*2} 0 l 0 -6 a ${headR} ${headR} 0 0 0 -${headR*2} 0 z" fill="${hair}"/>
       <path d="M ${cx-headR} ${headY-2} q -6 26 4 40 q 4 -18 2 -32 z" fill="${hair}"/>
       <path d="M ${cx+headR} ${headY-2} q 6 26 -4 40 q -4 -18 -2 -32 z" fill="${hair}"/>
       <circle cx="${cx}" cy="${headY-headR+4}" r="14" fill="${hair}"/>
       <path d="M ${cx+headR-8} ${headY-headR+10} q 16 4 12 34 q -8 4 -12 0 q 6 -18 0 -34" fill="${hair}"/>`
    : `<path d="M ${cx-headR} ${headY} a ${headR} ${headR} 0 0 1 ${headR*2} 0 l 0 -8 q -10 -16 -33 -14 q -23 -2 -33 14 z" fill="${hair}"/>`;

  // 配件（依階段解鎖）
  const wristband = si >= 1;
  const headband  = si >= 2;
  const dumbbell  = si >= 3;
  const cape      = si >= 4;
  const crown     = si >= 5;

  // 手臂（垂下或舉起）
  let armsSvg;
  if (flex) {
    armsSvg = `
      <path d="M ${shL} ${shY+4} L ${shL-16} ${shY-2} L ${shL-18} ${shY-26}" fill="none" stroke="${skin}" stroke-width="${armW}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M ${shR} ${shY+4} L ${shR+16} ${shY-2} L ${shR+18} ${shY-26}" fill="none" stroke="${skin}" stroke-width="${armW}" stroke-linecap="round" stroke-linejoin="round"/>
      ${dumbbell ? `
        <g transform="translate(${shR+18},${shY-30})">
          <rect x="-16" y="-3" width="32" height="6" rx="3" fill="#475569"/>
          <rect x="-22" y="-9" width="8" height="18" rx="3" fill="#334155"/>
          <rect x="14" y="-9" width="8" height="18" rx="3" fill="#334155"/>
        </g>` : ''}
      ${wristband ? `
        <rect x="${shL-24}" y="${shY-22}" width="12" height="7" rx="3.5" fill="#ef4444" transform="rotate(8 ${shL-18} ${shY-18})"/>
        <rect x="${shR+12}" y="${shY-22}" width="12" height="7" rx="3.5" fill="#ef4444" transform="rotate(-8 ${shR+18} ${shY-18})"/>` : ''}`;
  } else {
    armsSvg = `
      <path d="M ${shL} ${shY+2} L ${shL-10} ${shY+40}" fill="none" stroke="${skin}" stroke-width="${armW}" stroke-linecap="round"/>
      <path d="M ${shR} ${shY+2} L ${shR+10} ${shY+40}" fill="none" stroke="${skin}" stroke-width="${armW}" stroke-linecap="round"/>
      ${wristband ? `
        <rect x="${shL-17}" y="${shY+28}" width="13" height="7" rx="3.5" fill="#ef4444"/>
        <rect x="${shR+4}" y="${shY+28}" width="13" height="7" rx="3.5" fill="#ef4444"/>` : ''}`;
  }

  return `<svg viewBox="0 0 200 232" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">
    ${crown ? `<circle cx="${cx}" cy="118" r="86" fill="#fbbf24" opacity="0.12"/>` : ''}
    ${cape ? `<path d="M ${cx-bodyW/2-2} ${shY} Q ${cx-bodyW} ${legY+18} ${cx-bodyW/2-8} ${legY+26} L ${cx+bodyW/2+8} ${legY+26} Q ${cx+bodyW} ${legY+18} ${cx+bodyW/2+2} ${shY} Z" fill="#dc2626" opacity="0.9"/>` : ''}
    ${armsSvg}
    <rect x="${cx-9-13}" y="${legY}" width="15" height="${legH}" rx="7" fill="${st.pants}"/>
    <rect x="${cx+9-2}"  y="${legY}" width="15" height="${legH}" rx="7" fill="${st.pants}"/>
    <ellipse cx="${cx-14}" cy="${legY+legH+3}" rx="11" ry="6" fill="#374151"/>
    <ellipse cx="${cx+15}" cy="${legY+legH+3}" rx="11" ry="6" fill="#374151"/>
    <rect x="${cx-bodyW/2}" y="${torsoY}" width="${bodyW}" height="${torsoH}" rx="17" fill="${st.outfit}"/>
    ${si >= 2 ? `<path d="M ${cx-10} ${torsoY+16} q 10 8 20 0 M ${cx-10} ${torsoY+30} q 10 8 20 0" stroke="rgba(0,0,0,0.14)" stroke-width="3" fill="none" stroke-linecap="round"/>` : ''}
    <circle cx="${cx}" cy="${headY}" r="${headR}" fill="${skin}"/>
    <path d="M ${cx-headR} ${headY} a ${headR} ${headR} 0 0 0 ${headR*2} 0" fill="${skinDark}" opacity="0.25"/>
    ${hairSvg}
    ${headband ? `<rect x="${cx-headR+2}" y="${headY-14}" width="${headR*2-4}" height="8" rx="4" fill="#ef4444"/>` : ''}
    ${crown ? `<path d="M ${cx-20} ${headY-headR-4} L ${cx-14} ${headY-headR-20} L ${cx-6} ${headY-headR-6} L ${cx} ${headY-headR-24} L ${cx+6} ${headY-headR-6} L ${cx+14} ${headY-headR-20} L ${cx+20} ${headY-headR-4} Z" fill="#fbbf24" stroke="#d97706" stroke-width="2" stroke-linejoin="round"/>` : ''}
    <circle cx="${cx-12}" cy="${headY+2}" r="3.6" fill="#1f2937"/>
    <circle cx="${cx+12}" cy="${headY+2}" r="3.6" fill="#1f2937"/>
    <circle cx="${cx-11}" cy="${headY+1}" r="1.2" fill="#fff"/>
    <circle cx="${cx+13}" cy="${headY+1}" r="1.2" fill="#fff"/>
    <circle cx="${cx-20}" cy="${headY+11}" r="5" fill="#f87171" opacity="0.35"/>
    <circle cx="${cx+20}" cy="${headY+11}" r="5" fill="#f87171" opacity="0.35"/>
    <path d="M ${cx-8} ${headY+13} q 8 7 16 0" stroke="#1f2937" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  </svg>`;
}

// ── Onboarding（建立 / 編輯角色）───────────────────────────────────────────

window._obG = 'm';

// onboarding 預覽：新角色＝Lv1 幼年；編輯時用目前等級與部位分數，身高體重即時影響體型
function _obBuildKinniku(_g, h, w) {
  const a = DB.getAvatar();
  const level = a ? levelInfo(totalXp()).level : 1;
  const es = a ? engineState() : null;
  const sp = heroSprite(a, level, es, { heightCm: h, weightKg: w });
  return `<div class="hero-art"><img src="${sp.url}" width="${sp.w}" height="${sp.h}" alt="" draggable="false"></div>`;
}

function onboarding(params, {title}) {
  const a = DB.getAvatar();
  const isEdit = !!a;
  title.textContent = isEdit ? '編輯角色資料' : '建立你的角色';
  window._obG = a?.gender || 'm';
  const h0 = a?.height || 170, w0 = a?.weight || 65;
  document.getElementById('content').innerHTML = `
    <div class="ob-showcase">
      <div class="ob-tagline">${isEdit ? '更新你的<span class="ob-hot">角色資料</span>' : '建立你的<span class="ob-hot">格鬥家</span>分身'}</div>
      <div id="ob-preview" class="ob-avatar-wrap">
        ${_obBuildKinniku(window._obG, h0, w0)}
      </div>
      ${isEdit ? '' : '<p class="ob-hint">身高體重用來計算部位分數・每次訓練都讓他變強</p>'}
    </div>
    <div class="card">
      <div class="form-group">
        <div class="form-label">暱稱</div>
        <input class="form-input" id="ob-name" maxlength="12" placeholder="例：小勇者" value="${a ? escHtml(a.name) : ''}">
      </div>
      <div class="form-group">
        <div class="form-label">性別</div>
        <div class="option-row">
          <button class="option-btn${window._obG==='m'?' selected':''}" id="ob-g-m" onclick="_obGender('m')">男生</button>
          <button class="option-btn${window._obG==='f'?' selected':''}" id="ob-g-f" onclick="_obGender('f')">女生</button>
        </div>
      </div>
      <div class="form-group">
        <div class="form-label">身高（cm）</div>
        <input class="form-input" id="ob-height" type="number" inputmode="decimal" placeholder="例：170" value="${a?.height||''}" oninput="_obPreview()">
      </div>
      <div class="form-group">
        <div class="form-label">體重（kg）</div>
        <input class="form-input" id="ob-weight" type="number" inputmode="decimal" placeholder="例：65" value="${a?.weight||''}" oninput="_obPreview()">
      </div>
    </div>
    <button class="btn btn-primary ob-cta" onclick="_obSave()">${isEdit ? '儲存變更' : '開始冒險'}</button>
    ${isEdit ? '' : syncRowHtml(true)}
    ${isEdit ? '' : `<div class="data-mgmt"><button class="data-btn" onclick="importData()">${ic('upload', 'ic-sm')} 已有備份？從檔案還原</button></div>`}`;
}

function _obGender(g) {
  window._obG = g;
  document.getElementById('ob-g-m').classList.toggle('selected', g==='m');
  document.getElementById('ob-g-f').classList.toggle('selected', g==='f');
  _obPreview();
}

function _obPreview() {
  const h = parseFloat(document.getElementById('ob-height')?.value) || 170;
  const w = parseFloat(document.getElementById('ob-weight')?.value) || 65;
  const el = document.getElementById('ob-preview');
  if (el) el.innerHTML = _obBuildKinniku(window._obG, h, w);
}

function _obSave() {
  const name = document.getElementById('ob-name').value.trim();
  const h = parseFloat(document.getElementById('ob-height').value);
  const w = parseFloat(document.getElementById('ob-weight').value);
  if (!name) { showToast('請輸入暱稱'); return; }
  if (!(h >= 100 && h <= 250)) { showToast('請輸入正確身高（100–250 cm）'); return; }
  if (!(w >= 25 && w <= 300)) { showToast('請輸入正確體重（25–300 kg）'); return; }
  const isNew = !DB.getAvatar();
  DB.saveAvatar({ name, gender: window._obG, height: h, weight: w, createdAt: DB.getAvatar()?.createdAt || Date.now() });
  showToast(isNew ? `${name}的冒險開始了！` : '已更新 ✓');
  stack.length = 0;
  _render('avatar', {});
}

// ── Avatar screen helpers ──────────────────────────────────────────────────

function _fmtVol(all) {
  const v = (all || []).filter(w => w.type === 'weight')
    .reduce((s, w) => s + workoutVolume(w), 0);
  return v >= 1000 ? (v / 1000).toFixed(1) + 't' : Math.round(v);
}

function _showWeightUpdate() {
  const p = document.getElementById('weight-input-panel');
  if (p) p.style.display = p.style.display === 'none' ? 'block' : 'none';
}

function _saveWeightUpdate() {
  const val = parseFloat(document.getElementById('new-weight-val')?.value);
  if (!(val >= 25 && val <= 300)) { showToast('請輸入正確體重（25–300 kg）'); return; }
  DB.addBodyWeight(getTodayStr(), val);
  showToast(`體重已更新：${val} kg ✓`);
  avatarScreen({}, { title: document.getElementById('header-title'), right: document.getElementById('header-right') });
}

function _startRest() {
  const ps = DB.getRestPeriods();
  ps.push({ start: getTodayStr() });
  DB.setRestPeriods(ps);
  showToast('進入休養，能力值暫停衰退。');
  avatarScreen({}, { title: document.getElementById('header-title'), right: document.getElementById('header-right') });
}

function _endRest() {
  const today = getTodayStr();
  const ps = DB.getRestPeriods().map(r =>
    Engine.isInRest(today, [r]) ? { ...r, end: today } : r);
  DB.setRestPeriods(ps);
  showToast('休養結束，重新踏上修行之路！');
  avatarScreen({}, { title: document.getElementById('header-title'), right: document.getElementById('header-right') });
}

// ── Avatar Screen（角色頁）─────────────────────────────────────────────────

function avatarScreen(_, {title, right}) {
  title.textContent = '我的角色';
  right.innerHTML = `<button class="edit-btn" onclick="App.goTo('onboarding',{})">編輯</button>`;
  const a = DB.getAvatar();
  const xp = totalXp(), li = levelInfo(xp), st = stageFor(li.level), nx = nextStage(li.level);
  const es = engineState();
  const pct = Math.round(li.cur / li.need * 100);
  const all = DB.all();

  // 部位分數列
  const partScoreHtml = BODY_PARTS.map(p => {
    const s = es.scores[p.id] || {};
    const score = Math.round(s.score || 0);
    const sc = _scoreColor(score);
    const decay = s.decayDays > 0 && s.raw > 0
      ? `<span class="psr-badge psr-decay">-${s.decayDays}</span>` : '';
    const warn = s.warning
      ? `<span class="psr-badge psr-warn">!</span>` : '';
    return `<div class="psr-row">
      <div class="psr-name">${p.label}</div>
      <div class="psr-bar-bg"><div class="psr-bar-fg" data-gsap="psr-bar" style="width:${score}%;background:${_barColor(s)}"></div></div>
      <div class="psr-right">
        <span class="psr-score" style="color:${sc}">${score}</span>
        ${decay}${warn}
      </div>
    </div>`;
  }).join('');

  // 耐力
  const endScore = es.endurance.score;
  const endKm = es.endurance.eqKm;
  const endSc = _scoreColor(endScore);

  // 體重
  const staleDays = es.weightStaleDays;
  const weightWarn = staleDays !== null && staleDays > 21;
  const staleLabel = staleDays === null ? '尚未記錄'
    : staleDays === 0 ? '今天' : `${staleDays} 天前`;
  const bmi = (es.bodyWeightKg / Math.pow(a.height / 100, 2)).toFixed(1);

  // 休養
  const resting = es.resting;
  const curRest = DB.getRestPeriods().find(r => Engine.isInRest(getTodayStr(), [r]));

  const roadmap = STAGES.map(s => {
    const unlocked = li.level >= s.min, current = s === st;
    return `<div class="stage-row${current ? ' stage-current' : ''}${unlocked ? '' : ' stage-locked'}">
      <span class="stage-dot" style="background:${unlocked ? (current ? 'var(--gold)' : 'var(--on-win)') : 'var(--border)'}"></span>
      <span class="stage-name">${s.title}</span>
      <span class="stage-lv">${unlocked ? (current ? '目前階段' : '已達成 ✓') : `Lv.${s.min} 解鎖`}</span>
    </div>`;
  }).join('');

  document.getElementById('content').innerHTML = `
    <div class="card" style="text-align:center;padding:20px 16px 14px">
      <div class="av-svg-wrap" id="av-screen-svg" aria-hidden="true">${heroAvatarSvg(a, li.level, es)}</div>
      <div class="avatar-name-row">
        <span class="avatar-name">${escHtml(a.name)}</span>
        <span class="avatar-lv-chip">Lv.${li.level}</span>
      </div>
      <div class="avatar-stage-title">${st.title}${resting ? '　<span class="rest-mode-chip">休養中</span>' : ''}</div>
      <div class="xp-bar-bg" style="margin:14px 12px 6px"><div class="xp-bar-fg" style="width:${pct}%"></div></div>
      <div class="avatar-xp-text">${li.cur} / ${li.need} XP　<span style="color:var(--text-secondary)">距 Lv.${li.level + 1} 還差 ${li.need - li.cur}</span></div>
      ${nx ? `<div class="avatar-next-hint">下一階段：<b>${nx.title}</b>（Lv.${nx.min}）</div>` : `<div class="avatar-next-hint">已達最高階段</div>`}
    </div>

    <div class="card">
      <div class="prog-sec-title">部位力量</div>
      ${partScoreHtml}
      <div class="psr-hint">分數由訓練紀錄純函數推導，7 天未練起衰退</div>
    </div>

    <div class="card">
      <div class="prog-sec-title">耐力</div>
      <div class="endurance-row">
        <div class="endurance-stat">
          <div class="body-stat-num" style="color:${endSc}">${endScore}</div>
          <div class="body-stat-label">耐力分數</div>
        </div>
        <div class="endurance-stat">
          <div class="body-stat-num">${endKm}</div>
          <div class="body-stat-label">30日等效 km</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="prog-sec-title">身體資料</div>
      <div class="body-stats" style="margin-bottom:14px">
        <div class="body-stat"><div class="body-stat-num">${a.height}</div><div class="body-stat-label">身高 cm</div></div>
        <div class="body-stat"><div class="body-stat-num">${es.bodyWeightKg}</div><div class="body-stat-label">體重 kg</div></div>
        <div class="body-stat"><div class="body-stat-num">${bmi}</div><div class="body-stat-label">BMI</div></div>
      </div>
      <div class="weight-update-row${weightWarn ? ' weight-update-warn' : ''}">
        <span class="wur-label">體重更新：${staleLabel}${weightWarn ? '　（該更新了）' : ''}</span>
        <button class="wur-btn" onclick="_showWeightUpdate()">更新體重</button>
      </div>
      <div id="weight-input-panel" style="display:none;margin-top:10px">
        <div style="display:flex;gap:8px;align-items:center">
          <input type="number" id="new-weight-val" class="form-input" style="flex:1;margin:0" inputmode="decimal" step="0.1" placeholder="${es.bodyWeightKg}" aria-label="新體重（kg）">
          <button class="btn btn-primary btn-sm" onclick="_saveWeightUpdate()">儲存</button>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="prog-sec-title">休養模式</div>
      <div class="rest-toggle-row">
        <div class="rest-toggle-info">
          ${resting
            ? `<div class="rest-active-label">休養中${curRest ? `（${curRest.start} 起）` : ''}</div>`
            : `<div class="rest-inactive-label">正常訓練中</div>`}
        </div>
        ${resting
          ? `<button class="rest-toggle-btn rest-end-btn" onclick="_endRest()">結束休養</button>`
          : `<button class="rest-toggle-btn rest-start-btn" onclick="_startRest()">開始休養</button>`}
      </div>
      <div class="rest-mode-desc">休養期間的衰退計算與 XP 暫停，適合受傷或長假期間。</div>
    </div>

    <div class="card">
      <div class="prog-sec-title">累計成就</div>
      <div class="body-stats">
        <div class="body-stat"><div class="body-stat-num">${all.length}</div><div class="body-stat-label">訓練次數</div></div>
        <div class="body-stat"><div class="body-stat-num">${xp.toLocaleString()}</div><div class="body-stat-label">總 XP</div></div>
        <div class="body-stat"><div class="body-stat-num">${_fmtVol(all)}</div><div class="body-stat-label">總訓練量</div></div>
      </div>
    </div>

    <div class="card">
      <div class="prog-sec-title">成長階段</div>
      ${roadmap}
    </div>`;
  if (typeof ANIM !== 'undefined') ANIM.animScoreBars();
}

// ── Level-up Modal ─────────────────────────────────────────────────────────

function showLevelUp(level, fromLevel) {
  if (document.getElementById('levelup-modal')) return;
  lockScroll();
  const a = DB.getAvatar(), st = stageFor(level);
  const es = engineState();
  const newStage = STAGES.some(s => s.min === level);
  const el = document.createElement('div');
  el.id = 'levelup-modal'; el.className = 'modal-overlay';
  el.innerHTML = `
    <div class="levelup-card">
      <div class="levelup-burst">LEVEL UP!</div>
      <div class="levelup-hero">${heroAvatarSvg(a, level, es, { marks: false })}</div>
      <div class="levelup-title">升級！</div>
      <div class="levelup-lv">Lv.${level}</div>
      ${newStage ? `<div class="levelup-stage">晉升為「${st.title}」！</div>` : ''}
      <button class="btn btn-primary" style="margin-top:16px" onclick="closeLevelUp()">太棒了！</button>
    </div>`;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('open'));
  if (typeof ANIM !== 'undefined') {
    const card = el.querySelector('.levelup-card');
    card.style.animation = 'none';
    ANIM.levelUpEnter(card, fromLevel || level - 1, level);
  }
}

function closeLevelUp() {
  const el = document.getElementById('levelup-modal');
  if (!el) return;
  unlockScroll();
  el.classList.remove('open');
  setTimeout(() => el.remove(), 250);
}

// ── PWA ────────────────────────────────────────────────────────────────────

if ('serviceWorker' in navigator) {
  // 新版 service worker 接手時自動重新整理一次（舊版是「快取優先」，不重整會一直停在舊畫面）。
  // 第一次安裝（原本沒有 controller）不重整；訓練中的草稿存在 localStorage，重整後會還原
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return;
    reloading = true; location.reload();
  });
  navigator.serviceWorker.register('sw.js').catch(()=>{});
}

// 另一個分頁改了紀錄 → 作廢 DB 快取，下次讀取重新解析
window.addEventListener('storage', e => { if (e.key === DB.KEY || e.key === null) DB._cache = null; });

// ── Boot ────────────────────────────────────────────────────────────────────

window.currentExercises = []; window._editId = null; window._prefilled = false; window._workoutEndStr = '';

// 有進行中的訓練 session（且已建角色）→ 還原訓練模式到上次位置，不被踢回首頁
if (DB.getAvatar() && Session.isActive()) {
  const s = Session.get();
  const v = s.view || { screen: 'selectBodyPart', part: null };
  window._workoutStartStr = s.startStr;
  if (v.screen === 'addExercises' && v.part) {
    const draft = Session.getPartDraft(v.part);
    window.currentExercises = draft
      ? draft.exercises.map(cloneEx)
      : [];
    _render('addExercises', { date: s.date, part: v.part });
  } else {
    _render('selectBodyPart', { date: s.date });
  }
} else {
  _render('home', {});
}

if (window.Sync) Sync.init();
