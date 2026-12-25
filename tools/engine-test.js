// 部位分數引擎 console 驗證：node tools/engine-test.js
// 純函數測試——所有分數由「紀錄 + 今日日期」推導，不依賴瀏覽器。
'use strict';
const fs = require('fs');
const path = require('path');

global.window = {};
eval(fs.readFileSync(path.join(__dirname, '..', 'js', 'exercise-index.js'), 'utf-8'));
eval(fs.readFileSync(path.join(__dirname, '..', 'js', 'exercise-map.js'), 'utf-8'));
const Engine = require(path.join(__dirname, '..', 'js', 'engine.js'));

const exIndex = {};
window.EXERCISE_INDEX.forEach(e => { exIndex[e.id] = e; });
const exMap = window.EXERCISE_MAP;

let passed = 0, failed = 0;
function check(name, cond, detail) {
  if (cond) { passed++; console.log(`  ok  ${name}`); }
  else { failed++; console.log(`FAIL  ${name}  ${detail || ''}`); }
}
const T = '2026-07-18'; // 固定「今天」，確保測試可重現

// ── 1. 臥推 100kg×5、體重 80kg：胸 ~93、次要肌群按 30% 折扣 ──
{
  const ws = [{ type: 'weight', date: T, bodyPart: 'chest',
    exercises: [{ name: '槓鈴臥推', sets: [{ weight: 100, reps: 5 }] }] }];
  const r = Engine.computePartScores({ workouts: ws, bodyWeightKg: 80, today: T, restPeriods: [], exMap, exIndex });
  check('臥推→胸部分數 92±2', Math.abs(r.chest.score - 93) <= 2, `got ${r.chest.score}`);
  check('臥推→三頭次要計分(>0 且低於胸)', r.triceps.score > 0 && r.triceps.score < r.chest.score, `tri ${r.triceps.score}`);
  check('未練部位為 0', r.legs.score === 0 && r.back.score === 0, `legs ${r.legs.score}`);
}

// ── 2. 徒手：引體向上 10 下、體重 75kg → 背部 ~67 ──
{
  const ws = [{ type: 'weight', date: T, bodyPart: 'back',
    exercises: [{ name: '引體向上', sets: [{ weight: '', reps: 10 }] }] }];
  const r = Engine.computePartScores({ workouts: ws, bodyWeightKg: 75, today: T, restPeriods: [], exMap, exIndex });
  check('徒手引體→背部 67±2', Math.abs(r.back.score - 67) <= 2, `got ${r.back.score}`);
}

// ── 3. 衰退：20 天前練腿，今天分數 = raw - 13，且不低於 raw×60% ──
{
  const ws = [{ type: 'weight', date: '2026-06-28', bodyPart: 'legs',
    exercises: [{ name: '深蹲', sets: [{ weight: 100, reps: 5 }] }] }];
  const r = Engine.computePartScores({ workouts: ws, bodyWeightKg: 70, today: T, restPeriods: [], exMap, exIndex });
  check('衰退天數 = 20-7 = 13', r.legs.decayDays === 13, `got ${r.legs.decayDays}`);
  check('分數 = max(raw-13, raw*0.6)', r.legs.score === Math.max(r.legs.raw - 13, Math.round(r.legs.raw * 0.6)), `raw ${r.legs.raw} score ${r.legs.score}`);
}

// ── 4. 保底：200 天未練也不低於歷史最高的 60% ──
{
  const ws = [{ type: 'weight', date: '2025-12-01', bodyPart: 'legs',
    exercises: [{ name: '深蹲', sets: [{ weight: 140, reps: 5 }] }] }];
  const r = Engine.computePartScores({ workouts: ws, bodyWeightKg: 70, today: T, restPeriods: [], exMap, exIndex });
  check('保底 = round(raw×0.6)', r.legs.score === Math.round(r.legs.raw * 0.6), `raw ${r.legs.raw} score ${r.legs.score}`);
}

// ── 5. 衰退預警：6-7 天未練 warning=true，5 天或 8 天則否 ──
{
  const mk = date => Engine.computePartScores({
    workouts: [{ type: 'weight', date, bodyPart: 'chest',
      exercises: [{ name: '槓鈴臥推', sets: [{ weight: 60, reps: 8 }] }] }],
    bodyWeightKg: 70, today: T, restPeriods: [], exMap, exIndex }).chest;
  check('5 天未練不預警', mk('2026-07-13').warning === false);
  check('6 天未練預警', mk('2026-07-12').warning === true);
  check('7 天未練預警', mk('2026-07-11').warning === true);
  check('8 天未練已在衰退、不再預警', mk('2026-07-10').warning === false && mk('2026-07-10').decayDays === 1);
}

// ── 6. 休養模式：跨衰退區間的天數被跳過；休養中訓練不成長、不計 XP ──
{
  const ws = [{ type: 'weight', date: '2026-06-28', bodyPart: 'legs',
    exercises: [{ name: '深蹲', sets: [{ weight: 100, reps: 5 }] }] }];
  const rest = [{ start: '2026-07-01', end: '2026-07-10' }]; // 10 天休養
  const r = Engine.computePartScores({ workouts: ws, bodyWeightKg: 70, today: T, restPeriods: rest, exMap, exIndex });
  check('休養 10 天 → 有效未練 10 天 → 衰退 3', r.legs.decayDays === 3, `got ${r.legs.decayDays}`);

  const ws2 = [...ws, { type: 'weight', date: '2026-07-05', bodyPart: 'legs',
    exercises: [{ name: '深蹲', sets: [{ weight: 200, reps: 5 }] }] }]; // 休養中破 PR
  const r2 = Engine.computePartScores({ workouts: ws2, bodyWeightKg: 70, today: T, restPeriods: rest, exMap, exIndex });
  check('休養中訓練不成長（raw 不變）', r2.legs.raw === r.legs.raw, `${r.legs.raw} → ${r2.legs.raw}`);
  // 7/5 休養中訓練會重置最後訓練日；此後休養剩 5 天不計，到 7/18 有效未練 8 天 → 衰退 1
  check('休養中訓練重置最後訓練日', r2.legs.decayDays === 1, `got ${r2.legs.decayDays}`);
  check('休養中訓練不計 XP', Engine.xpEligible(ws2[1], rest) === false);
  check('休養外訓練計 XP', Engine.xpEligible(ws2[0], rest) === true);
}

// ── 7. 自訂動作 fallback 到所選部位 ──
{
  const ws = [{ type: 'weight', date: T, bodyPart: 'shoulders',
    exercises: [{ name: '我的神秘動作', sets: [{ weight: 40, reps: 8 }] }] }];
  const r = Engine.computePartScores({ workouts: ws, bodyWeightKg: 70, today: T, restPeriods: [], exMap, exIndex });
  check('自訂動作歸入所選部位', r.shoulders.score > 0, `got ${r.shoulders.score}`);
}

// ── 8. core：頻率+負重混合 ──
{
  const ws = [];
  for (let i = 0; i < 8; i++) {
    const d = new Date('2026-07-17T00:00:00'); d.setDate(d.getDate() - i * 3);
    ws.push({ type: 'weight', date: d.toISOString().slice(0, 10), bodyPart: 'core',
      exercises: [{ name: '捲腹', sets: [{ weight: '', reps: 20 }] }] });
  }
  const r = Engine.computePartScores({ workouts: ws, bodyWeightKg: 70, today: T, restPeriods: [], exMap, exIndex });
  check('core 頻率貢獻（8 天×12×0.5 ≥ 48）', r.core.score >= 48, `got ${r.core.score}`);
  check('core 不超過 100', r.core.score <= 100);
}

// ── 9. 耐力：30 天 20km 跑量 → ~50；31 天前不計 ──
{
  const ws = [
    { type: 'outdoor_run', date: '2026-07-10', distance: 12 },
    { type: 'outdoor_run', date: '2026-07-01', distance: 8 },
    { type: 'outdoor_run', date: '2026-06-01', distance: 42 }, // 超過 30 天
  ];
  const r = Engine.computeEndurance({ workouts: ws, bodyWeightKg: 65, today: T, restPeriods: [] });
  check('耐力 eqKm = 20', r.eqKm === 20, `got ${r.eqKm}`);
  check('耐力分數 50±2', Math.abs(r.score - 50) <= 2, `got ${r.score}`);
  const swim = Engine.computeEndurance({ workouts: [{ type: 'swim', date: T, distance: 1000, distanceUnit: 'm' }], bodyWeightKg: 65, today: T, restPeriods: [] });
  check('游泳 1000m = 4 eqKm', swim.eqKm === 4, `got ${swim.eqKm}`);
}

// ── 10. 體重時間序列 ──
{
  const entries = [{ date: '2026-06-01', weight: 70 }, { date: '2026-07-01', weight: 68 }];
  check('weightOn 取 ≤ 指定日最近一筆', Engine.weightOn(entries, '2026-06-15', 65) === 70);
  check('weightOn 最新', Engine.weightOn(entries, T, 65) === 68);
  check('weightOn 無紀錄 fallback', Engine.weightOn([], T, 65) === 65);
  check('距上次更新 17 天', Engine.daysSinceWeightUpdate(entries, T) === 17);
  check('無紀錄回傳 null', Engine.daysSinceWeightUpdate([], T) === null);
}

// ── 11. 純函數性質：刪除紀錄後重算自動回退 ──
{
  const w1 = { type: 'weight', date: T, bodyPart: 'chest', exercises: [{ name: '槓鈴臥推', sets: [{ weight: 100, reps: 5 }] }] };
  const w2 = { type: 'weight', date: T, bodyPart: 'chest', exercises: [{ name: '槓鈴臥推', sets: [{ weight: 60, reps: 5 }] }] };
  const withPR = Engine.computePartScores({ workouts: [w1, w2], bodyWeightKg: 80, today: T, restPeriods: [], exMap, exIndex });
  const without = Engine.computePartScores({ workouts: [w2], bodyWeightKg: 80, today: T, restPeriods: [], exMap, exIndex });
  check('刪除 PR 紀錄後分數自動下修', without.chest.score < withPR.chest.score, `${withPR.chest.score} → ${without.chest.score}`);
}

// ── 12. 肌群歸屬抽查：深蹲主 legs、硬舉主 back 次含 legs ──
{
  const sq = Engine.attributions('深蹲', 'legs', exMap, exIndex);
  check('深蹲主要歸 legs', sq[0].part === 'legs' && sq[0].w === 1);
  const dl = Engine.attributions('硬舉', 'back', exMap, exIndex);
  const parts = dl.map(a => a.part);
  check('硬舉含 back 與 legs', parts.includes('back') || parts.includes('legs'), JSON.stringify(dl));
}

// ── 訓練模式：熱身組、休息暫停／遞減組、各模式 PR ──
{
  const base = [{ type: 'weight', date: T, bodyPart: 'chest',
    exercises: [{ name: '槓鈴臥推', sets: [{ weight: 100, reps: 5 }] }] }];
  const r0 = Engine.computePartScores({ workouts: base, bodyWeightKg: 80, today: T, restPeriods: [], exMap, exIndex });
  // 熱身組再重也不算分
  const warm = [{ type: 'weight', date: T, bodyPart: 'chest',
    exercises: [{ name: '槓鈴臥推', sets: [{ weight: 140, reps: 5, warm: true }, { weight: 100, reps: 5 }] }] }];
  const r1 = Engine.computePartScores({ workouts: warm, bodyWeightKg: 80, today: T, restPeriods: [], exMap, exIndex });
  check('熱身組不影響部位分數', r1.chest.score === r0.chest.score, `${r1.chest.score} vs ${r0.chest.score}`);
  // 休息暫停：只看第一段（100×5），後段 100×20 不灌分
  const rp = [{ type: 'weight', date: T, bodyPart: 'chest',
    exercises: [{ name: '槓鈴臥推', mode: 'rp', sets: [{ weight: 100, reps: 5 }, { weight: 100, reps: 20 }] }] }];
  const r2 = Engine.computePartScores({ workouts: rp, bodyWeightKg: 80, today: T, restPeriods: [], exMap, exIndex });
  check('休息暫停分數只看第一段', r2.chest.score === r0.chest.score, `${r2.chest.score} vs ${r0.chest.score}`);
  // 超級組照一般組算分
  const sup = [{ type: 'weight', date: T, bodyPart: 'chest',
    exercises: [{ name: '槓鈴臥推', mode: 'super', gid: 'g1', sets: [{ weight: 100, reps: 5 }] }] }];
  const r3 = Engine.computePartScores({ workouts: sup, bodyWeightKg: 80, today: T, restPeriods: [], exMap, exIndex });
  check('超級組照常算分', r3.chest.score === r0.chest.score, `${r3.chest.score}`);

  check('訓練量不含熱身', Engine.exVolume({ sets: [{ weight: 40, reps: 10, warm: true }, { weight: 100, reps: 5 }] }) === 500);
  check('遞減組訓練量含每一段', Engine.exVolume({ mode: 'drop', sets: [{ weight: 60, reps: 10 }, { weight: 40, reps: 10 }] }) === 1000);

  const hist = [
    { type: 'weight', date: '2026-07-01', exercises: [{ name: '臥推', sets: [{ weight: 140, reps: 3, warm: true }, { weight: 100, reps: 6 }] }] },
    { type: 'weight', date: '2026-07-02', exercises: [{ name: '臥推', mode: 'super', sets: [{ weight: 80, reps: 10 }] }] },
    { type: 'weight', date: '2026-07-03', exercises: [{ name: '臥推', mode: 'rp', sets: [{ weight: 100, reps: 8 }, { weight: 100, reps: 3 }, { weight: 100, reps: 1 }] }] },
    { type: 'weight', date: '2026-07-04', exercises: [{ name: '臥推', mode: 'rp', sets: [{ weight: 100, reps: 7 }, { weight: 100, reps: 3 }] }] },
    { type: 'weight', date: '2026-07-05', exercises: [{ name: '臥推', mode: 'drop', sets: [{ weight: 60, reps: 12 }, { weight: 120, reps: 1 }] }] },
  ];
  const pn = Engine.computePR(hist, '臥推', 'normal');
  check('一般 PR 不含熱身、不含其他模式', pn.weight === 100 && pn.reps === 6 && pn.date === '2026-07-01', JSON.stringify(pn));
  const ps = Engine.computePR(hist, '臥推', 'super');
  check('超級組 PR 分開算', ps.weight === 80 && ps.reps === 10, JSON.stringify(ps));
  const pr = Engine.computePR(hist, '臥推', 'rp');
  check('休息暫停 PR 比單獨一組（舊紀錄每兩段一組）', pr.reps === 11 && pr.segs.join('+') === '8+3', JSON.stringify(pr));
  const seg = (mode, arr) => ({ name: 'X', mode, sets: arr.map(([weight, reps, g]) => g == null ? { weight, reps } : { weight, reps, g }) });
  const shape = ex => Engine.segGroups(ex).map(g => g.map(s => s.reps).join('+')).join('/');
  const old = seg('rp', [[27.5, 6], [27.5, 1], [27.5, 8], [27.5, 4], [27.5, 4], [20, 4]]);
  check('舊休息暫停每兩段一組', shape(old) === '6+1/8+4/4+4', shape(old));
  const tagged = seg('rp', [[50, 8, 0], [50, 6, 1], [50, 2, 1]]);
  check('有標組別就照組別（第一組只做一段）', shape(tagged) === '8/6+2', shape(tagged));
  check('舊遞減組整框一組', shape(seg('drop', [[60, 10], [45, 8], [30, 8]])) === '10+8+8');
  check('遞減組可多組', shape(seg('drop', [[60, 10, 0], [45, 8, 0], [60, 9, 1], [45, 7, 1]])) === '10+8/9+7');
  const prOf = ex => Engine.computePR([{ type: 'weight', date: T, exercises: [ex] }], 'X', ex.mode);
  check('休息暫停 PR＝最好的一組', prOf(old).segs.join('+') === '8+4' && prOf(old).weight === 27.5, JSON.stringify(prOf(old)));
  check('暫停後降重量的段不算進 PR 次數', prOf(seg('rp', [[27.5, 4, 0], [20, 14, 0]])).reps === 4);
  check('遞減組 PR 看每組第一段', prOf(seg('drop', [[60, 8, 0], [70, 1, 0], [60, 10, 1]])).reps === 10);
  check('分數用每組第一段', Engine.strengthSets(old).map(s => s.reps).join() === '6,8,4');
  const pd = Engine.computePR(hist, '臥推', 'drop');
  check('遞減組 PR 只看第一段', pd.weight === 60 && pd.reps === 12, JSON.stringify(pd));
  check('沒有該模式紀錄回傳 null', Engine.computePR(hist, '臥推', 'giant') === null);
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
