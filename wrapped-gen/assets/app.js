"use strict";
const CONFIG = Object.assign({ mode: "personal", output: "review" }, window.APP_CONFIG || {});
const TEMPLATE_MD = window.SAMPLE_MD || "";

// ---------------- constants ----------------
const W = 1920, H = 1080, FPS = 30;
const BG = "#121418", FG = "#edebe6", SUB = "#969ca4", DIM = "#464b52", ACC = "#5fa88a";
const QBG = ["#121822", "#121c17", "#201712", "#1e1414"];
const QACC = ["#8fb3d9", "#8dc49a", "#e0a458", "#d98c6a"];
const EN = ["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"];
const FONT = '"Yu Gothic UI","Yu Gothic","YuGothic","Meiryo","Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP","Noto Sans CJK JP",sans-serif';
const F = (size, weight = 500) => `${weight} ${size}px ${FONT}`;

// ---------------- parsing ----------------
function parseNum(s) {
  const raw = s.replace(/,/g, "");
  const dec = (raw.split(".")[1] || "").length;
  return { value: parseFloat(raw), dec, comma: s.includes(",") };
}
function parseMarkdown(text) {
  const d = { year: null, name: "", label: "", seconds: 10, numbers: [], months: Array.from({ length: 12 }, () => null), top5: [], members: [], closing: [] };
  const warn = [];
  let sec = null, cur = null;
  const lines = text.replace(/\r/g, "").split("\n");
  for (let ln of lines) {
    const line = ln.trim();
    if (!line) continue;
    let m;
    if ((m = line.match(/^#\s+(.*)$/))) { const y = m[1].match(/(\d{4})/); if (y && !d.year) d.year = +y[1]; continue; }
    if ((m = line.match(/^##\s*(\d{1,2})\s*月\s*[:：]?\s*(.*)$/))) {
      const i = +m[1] - 1;
      if (i < 0 || i > 11) { warn.push(`「${line}」：月は1〜12で書いてください`); sec = null; continue; }
      cur = { theme: m[2].trim(), events: [] }; d.months[i] = cur; sec = "month"; continue;
    }
    if ((m = line.match(/^##\s*(.*)$/))) {
      const h = m[1].replace(/\s/g, "");
      sec = /年間|数字/.test(h) ? "numbers" : /メンバー|member/i.test(h) ? "members" : /TOP|トップ|ハイライト/i.test(h) ? "top5" : /締め|クロージング|最後/.test(h) ? "closing" : null;
      if (!sec) warn.push(`「${line}」：見出しを認識できませんでした`);
      cur = null; continue;
    }
    if ((m = line.match(/^(名前|ラベル|年|1枚の秒数|秒数)\s*[:：]\s*(.*)$/)) && sec !== "month") {
      const k = m[1], v = m[2].trim();
      if (k === "名前") d.name = v; else if (k === "ラベル") d.label = v;
      else if (k === "年") d.year = parseInt(v, 10) || d.year;
      else { const s = parseFloat(v); if (s >= 5 && s <= 60) d.seconds = s; else warn.push("1枚の秒数は5〜60で指定してください"); }
      continue;
    }
    if (sec === "month") {
      if ((m = line.match(/^数字\s*[:：]\s*([\d.,]+)\s*([^|｜]*?)\s*[|｜]\s*(.+)$/))) {
        Object.assign(cur, parseNum(m[1]), { unit: m[2].trim(), label: m[3].trim() }); continue;
      }
      if ((m = line.match(/^[-*・]\s*(.+)$/))) { cur.events.push(m[1].trim()); continue; }
      warn.push(`「${line}」：月の中の行は「- 出来事」か「数字: 値 単位 | 説明」で書いてください`); continue;
    }
    if (sec === "numbers") {
      if ((m = line.match(/^[-*・]\s*([\d.,]+)\s*([^|｜]*?)\s*[|｜]\s*(.+)$/))) {
        d.numbers.push(Object.assign(parseNum(m[1]), { unit: m[2].trim(), label: m[3].trim() })); continue;
      }
      warn.push(`「${line}」：年間の数字は「- 値 単位 | 説明」で書いてください`); continue;
    }
    if (sec === "top5") {
      if ((m = line.match(/^(?:\d+\s*[.．)）]|[-*・])\s*(.+)$/))) {
        let title = m[1].trim(), month = "";
        const mm = title.match(/^(.*?)\s*[（(]\s*(\d{1,2})\s*月\s*[)）]\s*$/);
        if (mm) { title = mm[1]; month = mm[2] + "月"; }
        d.top5.push({ title, month }); continue;
      }
      continue;
    }
    if (sec === "members") {
      if ((m = line.match(/^[-*・]\s*([^|｜]+?)\s*[|｜]\s*(.+)$/))) { d.members.push({ name: m[1].trim(), text: m[2].trim() }); continue; }
      warn.push(`「${line}」：メンバーは「- 名前 | ハイライト」で書いてください`); continue;
    }
    if (sec === "closing") { const mm = line.match(/^[-*・]?\s*(.+)$/); d.closing.push(mm[1].trim()); continue; }
  }
  return finalize(d, warn);
}
function parseJSON(text) {
  const j = JSON.parse(text), warn = [];
  const num = (o) => o && o.value != null ? Object.assign(parseNum(String(o.value)), { unit: o.unit || "", label: o.label || "" }) : {};
  const d = {
    year: j.year, name: j.name || "", label: j.label || "", seconds: j.seconds || 10,
    numbers: (j.numbers || []).map(num),
    months: Array.from({ length: 12 }, (_, i) => { const m = (j.months || [])[i]; return m ? Object.assign({ theme: m.theme || "", events: m.events || [] }, num(m)) : null; }),
    top5: (j.top5 || []).map(t => ({ title: t.title, month: t.month ? (String(t.month).replace(/月$/, "") + "月") : "" })),
    members: (j.members || []).map(x => ({ name: x.name || "", text: x.text || "" })),
    closing: j.closing || [],
  };
  return finalize(d, warn);
}
function finalize(d, warn) {
  if (!d.year) d.year = new Date().getFullYear();
  d.months.forEach((m, i) => { if (!m) { warn.push(`${i + 1}月がありません（空のまま表示します）`); d.months[i] = { theme: "", events: [] }; } });
  d.months.forEach((m, i) => { if (m.events.length > 4) { warn.push(`${i + 1}月：出来事は4個までです（5個目以降は省略）`); m.events = m.events.slice(0, 4); } });
  if (d.numbers.length > 4) { warn.push("年間の数字は4個までです"); d.numbers = d.numbers.slice(0, 4); }
  if (d.top5.length > 5) { warn.push("TOP5は5個までです"); d.top5 = d.top5.slice(0, 5); }
  if (d.members.length > 6) { warn.push("メンバーは6人までです"); d.members = d.members.slice(0, 6); }
  if (!d.closing.length) d.closing = [`${d.year}年の振り返りは、ここまで。`, `ここから、${d.year + 1}年の話へ。`];
  return { data: d, warn };
}

// ---------------- drawing helpers ----------------
const ease = (x) => { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); };
const wrapV = (v, lo, span) => ((((v - lo) % span) + span) % span) + lo;
function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const U = (r, a, b) => a + (b - a) * r();
function text(ctx, s, x, y, font, color, align = "left") { ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = "alphabetic"; ctx.fillText(s, x, y); }
function wrap(ctx, s, font, width) {
  ctx.font = font; const out = []; let cur = "";
  for (const ch of String(s || "")) { if (ctx.measureText(cur + ch).width > width && cur) { out.push(cur); cur = ch; } else cur += ch; }
  if (cur) out.push(cur); return out;
}
function enter(ctx, t, start, fn, rise = 28, d = 0.55) {
  const p = ease((t - start) / d); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha *= p; ctx.translate(0, rise * (1 - p)); fn(); ctx.restore();
}
function fmtNum(n, p) {
  const v = n.value * p;
  return v.toLocaleString("ja-JP", { minimumFractionDigits: n.dec, maximumFractionDigits: n.dec, useGrouping: n.comma });
}
function glow(ctx, x, y, r, rgb, a, mid = 0.45) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(mid, `rgba(${rgb},${a * 0.35})`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

// ---------------- seasonal effects ----------------
function petalPath(ctx, s) {
  ctx.beginPath(); ctx.moveTo(0, s * 0.45);
  ctx.bezierCurveTo(s * 0.45, s * 0.2, s * 0.35, -s * 0.45, s * 0.08, -s * 0.45);
  ctx.lineTo(0, -s * 0.32); ctx.lineTo(-s * 0.08, -s * 0.45);
  ctx.bezierCurveTo(-s * 0.35, -s * 0.45, -s * 0.45, s * 0.2, 0, s * 0.45); ctx.closePath();
}
function leafPath(ctx, s) {
  ctx.beginPath(); ctx.moveTo(0, -s / 2); ctx.quadraticCurveTo(s * 0.42, 0, 0, s / 2); ctx.quadraticCurveTo(-s * 0.42, 0, 0, -s / 2); ctx.closePath();
}
const MAPLE = (() => {
  const p = new Path2D();
  for (let k = 0; k <= 720; k++) {
    const phi = (k / 2) * Math.PI / 180, lobe = Math.pow(Math.abs(Math.cos(2.5 * phi)), 1.8);
    let r = 0.13 + 0.33 * lobe + 0.035 * Math.abs(Math.cos(17.5 * phi)) * (0.4 + lobe);
    const dev = Math.abs((((k / 2) + 180) % 360) - 180); if (dev > 110) r *= 0.78;
    const x = Math.sin(phi) * r, y = -Math.cos(phi) * r + 0.02;
    k ? p.lineTo(x, y) : p.moveTo(x, y);
  }
  p.closePath(); p.moveTo(0, 0.02); p.lineTo(0.03, 0.48); return p;
})();
function falling(seed, n, o) {
  const r = rng(seed);
  const parts = Array.from({ length: n }, () => ({
    x: U(r, 0, W), y: U(r, -100, H), vy: U(r, ...o.vy), vx: U(r, ...o.vx), A: U(r, ...o.sway), f: U(r, 0.4, 1.1), ph: U(r, 0, 6.28),
    rot: U(r, 0, 6.28), sp: U(r, ...o.spin), s: o.sizes[Math.floor(r() * o.sizes.length)], c: o.colors[Math.floor(r() * o.colors.length)], a: U(r, ...o.alpha),
  }));
  return (ctx, t) => {
    for (const p of parts) {
      const y = wrapV(p.y + p.vy * t, -100, H + 200), x = wrapV(p.x + p.vx * t + p.A * Math.sin(p.f * t + p.ph), -100, W + 200);
      ctx.save(); ctx.translate(x, y); ctx.rotate(p.rot + p.sp * t); ctx.globalAlpha = p.a; ctx.fillStyle = p.c; ctx.strokeStyle = p.c;
      o.draw(ctx, p.s); ctx.restore();
    }
  };
}
function fxSnow() {
  const r = rng(11);
  const fl = Array.from({ length: 90 }, () => ({ x: U(r, 0, W), y: U(r, 0, H), vy: U(r, 35, 90), A: U(r, 10, 40), f: U(r, 0.3, 0.9), ph: U(r, 0, 6.3), s: [3, 4, 5, 6, 8, 10][Math.floor(r() * 6)], a: U(r, 0.35, 0.9) }));
  return (ctx, t) => { for (const p of fl) glow(ctx, wrapV(p.x + p.A * Math.sin(p.f * t + p.ph), -40, W + 80), wrapV(p.y + p.vy * t, -40, H + 80), p.s * 2, "255,255,255", p.a, 0.4); };
}
function fxSakura() {
  return falling(21, 34, { vy: [45, 85], vx: [25, 70], sway: [20, 50], spin: [-1.6, 1.6], alpha: [0.6, 0.95], sizes: [28, 36, 44],
    colors: ["#f4becd", "#fad2de", "#ecaabe"], draw: (ctx, s) => { petalPath(ctx, s); ctx.fill(); } });
}
function fxShinryoku() {
  const leaves = falling(31, 18, { vy: [25, 50], vx: [10, 35], sway: [30, 70], spin: [-0.7, 0.7], alpha: [0.5, 0.85], sizes: [40, 54, 68],
    colors: ["#96c878", "#78b464", "#afd78c"], draw: (ctx, s) => { leafPath(ctx, s); ctx.fill(); ctx.globalAlpha *= 0.25; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, -s * 0.42); ctx.lineTo(0, s * 0.46); ctx.stroke(); } });
  const r = rng(32);
  const bok = Array.from({ length: 16 }, () => ({ x: U(r, 0, W), y: U(r, 0, H), rr: [60, 90, 130][Math.floor(r() * 3)], vx: U(r, -8, 8), vy: U(r, -10, -3), ph: U(r, 0, 6.3) }));
  return (ctx, t) => {
    for (const b of bok) glow(ctx, wrapV(b.x + b.vx * t, -150, W + 300), wrapV(b.y + b.vy * t, -150, H + 300), b.rr / 2, "190,230,150", 0.2 * (0.6 + 0.4 * Math.sin(0.6 * t + b.ph)), 0.6);
    leaves(ctx, t);
  };
}
function fxMoushou(cx = 330, cy = 820) {
  const r = rng(41);
  const heat = Array.from({ length: 40 }, () => ({ x: U(r, 0, W), y: U(r, 0, H), vy: U(r, 20, 55), A: U(r, 6, 20), f: U(r, 1, 2.2), ph: U(r, 0, 6.3), s: [7, 10, 14][Math.floor(r() * 3)] }));
  return (ctx, t) => {
    glow(ctx, cx, cy, 450, "255,170,80", 0.43 * (0.85 + 0.15 * Math.sin(t * 1.4)), 0.35);
    glow(ctx, cx, cy, 130, "255,220,150", 0.9, 0.6);
    for (const p of heat) glow(ctx, p.x + p.A * Math.sin(p.f * t + p.ph), wrapV(p.y - p.vy * t, -40, H + 80), p.s, "255,190,110", 0.55 * (0.35 + 0.35 * Math.pow(Math.sin(p.f * t * 0.7 + p.ph), 2)));
  };
}
function fxTsukiyo(cx = 330, cy = 800) {
  const r = rng(51);
  const stars = Array.from({ length: 80 }, () => ({ x: U(r, 0, W), y: U(r, 0, H * 0.95), s: [2, 2, 3, 4][Math.floor(r() * 4)], f: U(r, 0.8, 2.5), ph: U(r, 0, 6.3) }));
  const cloud = document.createElement("canvas"); cloud.width = 1000; cloud.height = 320;
  const cc = cloud.getContext("2d"); cc.filter = "blur(28px)"; cc.fillStyle = "rgba(60,62,80,0.6)";
  for (const [x, y, w, h] of [[130, 140, 420, 80], [350, 110, 420, 100], [570, 145, 320, 70]]) { cc.beginPath(); cc.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, 7); cc.fill(); }
  return (ctx, t) => {
    for (const s of stars) glow(ctx, s.x, s.y, s.s * 2.5, "255,255,240", 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.f * t + s.ph)), 0.3);
    glow(ctx, cx, cy, 260, "230,225,200", 0.27, 0.4);
    ctx.fillStyle = "#f0e8cd"; ctx.beginPath(); ctx.arc(cx, cy, 90, 0, 7); ctx.fill();
    ctx.fillStyle = "#ded6bc"; for (const [x, y, rr] of [[-30, -35, 16], [20, 10, 22], [-20, 35, 12], [35, -40, 9]]) { ctx.beginPath(); ctx.arc(cx + x, cy + y, rr, 0, 7); ctx.fill(); }
    ctx.drawImage(cloud, -1050 + 70 * t, cy - 160);
  };
}
function fxKouyou() {
  return falling(61, 22, { vy: [55, 100], vx: [-25, 25], sway: [30, 80], spin: [-2.1, 2.1], alpha: [0.6, 0.95], sizes: [52, 66, 82],
    colors: ["#cd5032", "#e17832", "#be3c37", "#e1a53c"], draw: (ctx, s) => { ctx.scale(s, s); ctx.fill(MAPLE); ctx.lineWidth = 0.035; ctx.stroke(new Path2D("M0 0.02 L0.03 0.48")); } });
}

// ---------------- scenes ----------------
let D = null, FX = [], SCENES = [], TOTAL = 0;
function buildScenes() {
  FX = [fxSnow, fxSnow, fxSakura, fxSakura, fxShinryoku, fxShinryoku, fxMoushou, fxMoushou, fxTsukiyo, fxTsukiyo, fxKouyou, fxKouyou].map(f => f());
  const s = D.seconds;
  SCENES = [{ dur: s, draw: drawOpen }, { dur: s, draw: drawNumbers }];
  for (let i = 0; i < 12; i++) SCENES.push({ dur: s, draw: (c, t) => drawMonth(c, t, i) });
  if (D.top5.length) SCENES.push({ dur: s, draw: drawTop5 });
  if (D.members.length) SCENES.push({ dur: s, draw: drawMembers });
  SCENES.push({ dur: s, draw: drawClose });
  TOTAL = SCENES.reduce((a, b) => a + b.dur, 0);
}
function footer(ctx) {
  if (D.label) text(ctx, D.label, 96, 1040, F(22, 400), DIM);
  text(ctx, `${D.name}  |  ${D.year}`, W - 96, 1040, F(22, 400), DIM, "right");
}
function progress(ctx, cur, acc) {
  const x0 = 96, x1 = W - 96, gap = 10, seg = (x1 - x0 - gap * 11) / 12;
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = i === cur ? acc : i < cur ? SUB : DIM;
    const x = x0 + i * (seg + gap); ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, 52, seg, 6, 3) : ctx.rect(x, 52, seg, 6); ctx.fill();
  }
}
function counter(ctx, t, start, dur, n, x, y, fnum, funit, col, ucol) {
  if (t < start) return;
  const p = ease((t - start) / dur), a = Math.min(1, (t - start) / 0.3);
  ctx.save(); ctx.globalAlpha *= a;
  const s = fmtNum(n, p); text(ctx, s, x, y, fnum, col); ctx.font = fnum;
  text(ctx, n.unit, x + ctx.measureText(s).width + 14, y, funit, ucol); ctx.restore();
}
function drawOpen(ctx, t) {
  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); footer(ctx);
  enter(ctx, t, 0.2, () => text(ctx, `${D.name} の`, 160, 300, F(44, 500), SUB));
  enter(ctx, t, 0.5, () => text(ctx, String(D.year), 150, 600, F(300, 700), FG), 40, 0.7);
  enter(ctx, t, 1.3, () => text(ctx, "1月から12月まで、振り返る。", 160, 760, F(60, 500), FG));
  for (let i = 0; i < 12; i++) {
    const x = 168 + i * 120, appear = ease((t - 1.5) / 0.4), p = ease((t - (2.2 + i * 0.2)) / 0.35);
    if (appear <= 0) continue;
    ctx.save(); ctx.globalAlpha = appear; ctx.fillStyle = DIM; ctx.beginPath(); ctx.arc(x, 860, 14, 0, 7); ctx.fill();
    if (p > 0) { ctx.globalAlpha = p; ctx.fillStyle = QACC[Math.floor(i / 3)]; ctx.beginPath(); ctx.arc(x, 860, 14, 0, 7); ctx.fill(); text(ctx, `${i + 1}月`, x, 930, F(26, 400), SUB, "center"); }
    ctx.restore();
  }
}
function drawNumbers(ctx, t) {
  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); footer(ctx);
  enter(ctx, t, 0.2, () => text(ctx, `${D.year}年を、数字で。`, 96, 230, F(72, 700), FG));
  const n = Math.max(1, D.numbers.length), colw = (W - 192) / n;
  D.numbers.forEach((num, i) => {
    const x = 96 + i * colw, st = 0.9 + i * 0.7;
    if (i) { ctx.fillStyle = DIM; ctx.fillRect(x, 480, 2, 380); }
    counter(ctx, t, st, 1.3, num, x + 36, 740, F(170, 700), F(52, 500), FG, ACC);
    enter(ctx, t, st + 0.2, () => wrap(ctx, num.label, F(38, 500), colw - 72).forEach((l, k) => text(ctx, l, x + 36, 820 + k * 54, F(38, 500), SUB)));
  });
}
function drawMonth(ctx, t, i) {
  const m = D.months[i], q = Math.floor(i / 3), acc = QACC[q], RX = 760, RW = W - RX - 120;
  ctx.fillStyle = QBG[q]; ctx.fillRect(0, 0, W, H);
  FX[i](ctx, t);
  progress(ctx, i, acc); footer(ctx);
  ctx.fillStyle = DIM; ctx.fillRect(RX - 70, 190, 2, 710);
  enter(ctx, t, 0.0, () => text(ctx, String(i + 1).padStart(2, "0"), 84, 430, F(320, 700), acc), 40, 0.7);
  enter(ctx, t, 0.3, () => text(ctx, `${i + 1}月  ${EN[i]}`, 100, 545, F(40, 500), SUB));
  enter(ctx, t, 0.5, () => text(ctx, "この月のテーマ", RX, 215, F(30, 400), SUB));
  const th = wrap(ctx, m.theme, F(76, 700), RW);
  enter(ctx, t, 0.6, () => th.forEach((l, k) => text(ctx, l, RX, 300 + k * 100, F(76, 700), FG)));
  let y = 300 + (Math.max(1, th.length) - 1) * 100 + 125;
  m.events.forEach((ev, k) => {
    const ls = wrap(ctx, ev, F(42, 500), RW - 50), y0 = y;
    enter(ctx, t, 1.0 + k * 0.45, () => { ctx.fillStyle = acc; ctx.fillRect(RX, y0 - 17, 22, 6); ls.forEach((l, j) => text(ctx, l, RX + 50, y0 + j * 58, F(42, 500), FG)); });
    y += ls.length * 58 + 38;
  });
  if (m.value != null && !isNaN(m.value)) {
    const ny = Math.max(y + 120, 900);
    counter(ctx, t, 2.4, 1.0, m, RX, ny, F(130, 700), F(48, 500), FG, SUB);
    enter(ctx, t, 2.6, () => text(ctx, m.label, RX, ny + 58, F(34, 500), SUB));
  }
}
function drawTop5(ctx, t) {
  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); footer(ctx);
  enter(ctx, t, 0.2, () => text(ctx, `${D.year}年のハイライト`, 96, 190, F(72, 700), FG));
  enter(ctx, t, 0.4, () => text(ctx, `TOP ${D.top5.length}`, 96, 272, F(40, 700), ACC));
  D.top5.forEach((it, k) => {
    const y = 350 + k * 128;
    enter(ctx, t, 0.8 + k * 0.5, () => {
      text(ctx, String(k + 1), 96, y + 86, F(80, 700), ACC);
      const ls = wrap(ctx, it.title, F(48, 500), W - 192 - 130 - 160);
      text(ctx, ls[0] + (ls.length > 1 ? "…" : ""), 226, y + 76, F(48, 500), FG);
      if (it.month) text(ctx, it.month, W - 96, y + 74, F(36, 400), SUB, "right");
      ctx.fillStyle = DIM; ctx.fillRect(96, y + 108, W - 192, 1);
    });
  });
}
function drawMembers(ctx, t) {
  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); footer(ctx);
  enter(ctx, t, 0.2, () => text(ctx, "メンバーのハイライト", 96, 190, F(72, 700), FG));
  const n = D.members.length, cols = n <= 4 ? 2 : 3, rows = Math.ceil(n / cols);
  const gx = 40, gy = 36, x0 = 96, y0 = 280, cw = (W - 192 - gx * (cols - 1)) / cols, ch = Math.min(300, (1000 - y0 - gy * (rows - 1)) / rows);
  D.members.forEach((mb, k) => {
    const c = k % cols, r = Math.floor(k / cols), x = x0 + c * (cw + gx), y = y0 + r * (ch + gy);
    enter(ctx, t, 0.8 + k * 0.4, () => {
      ctx.fillStyle = "rgba(255,255,255,0.04)"; ctx.fillRect(x, y, cw, ch);
      ctx.fillStyle = ACC; ctx.fillRect(x, y, 6, ch);
      text(ctx, mb.name, x + 40, y + 70, F(44, 700), FG);
      wrap(ctx, mb.text, F(34, 500), cw - 80).slice(0, Math.max(1, Math.floor((ch - 110) / 48))).forEach((l, j) => text(ctx, l, x + 40, y + 130 + j * 48, F(34, 500), SUB));
    });
  });
}
function drawClose(ctx, t) {
  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); footer(ctx);
  enter(ctx, t, 0.3, () => text(ctx, D.closing[0] || "", 160, 510, F(76, 700), FG));
  if (D.closing[1]) enter(ctx, t, 1.4, () => text(ctx, D.closing[1], 160, 620, F(52, 500), ACC));
}
function renderAt(ctx, T) {
  let acc = 0;
  for (const s of SCENES) {
    if (T < acc + s.dur || s === SCENES[SCENES.length - 1]) {
      const t = Math.min(T - acc, s.dur);
      ctx.save(); s.draw(ctx, t); ctx.restore();
      const fade = Math.max(0, 1 - t / 0.3, (t - (s.dur - 0.45)) / 0.45);
      if (fade > 0) { ctx.fillStyle = `rgba(0,0,0,${Math.min(1, fade)})`; ctx.fillRect(0, 0, W, H); }
      return;
    }
    acc += s.dur;
  }
}

// ---------------- UI ----------------
const cv = document.getElementById("cv"), ctx = cv.getContext("2d");
const $ = (id) => document.getElementById(id);
let cur = 0, playing = false, exporting = false, t0 = 0, c0 = 0;
const mm = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
function show(T) { cur = Math.max(0, Math.min(TOTAL, T)); renderAt(ctx, cur); $("seek").value = Math.round(cur / TOTAL * 1000); $("time").textContent = `${mm(cur)} / ${mm(TOTAL)}`; }
function status(msg, err) { const s = $("status"); s.textContent = msg; s.className = "status" + (err ? " err" : ""); }
function load(text, name = "") {
  try {
    const isJSON = /\.json$/i.test(name) || /^\s*\{/.test(text);
    const { data, warn } = isJSON ? parseJSON(text) : parseMarkdown(text);
    D = data; buildScenes(); show(0);
    $("warn").innerHTML = warn.map(w => `<li>${w.replace(/</g, "&lt;")}</li>`).join("");
    status(`読み込みました（${mm(TOTAL)}）`);
  } catch (e) { status("読み込みに失敗しました：" + e.message, true); }
}
function loop() {
  if (!playing) return;
  const T = c0 + (performance.now() - t0) / 1000;
  if (T >= TOTAL) { show(TOTAL); stop(); if (exporting) finishExport(); return; }
  show(T);
  if (exporting) $("fmt").textContent = `書き出し中… ${Math.floor(T / TOTAL * 100)}%`;
  requestAnimationFrame(loop);
}
function play(from) { c0 = from >= TOTAL ? 0 : from; t0 = performance.now(); playing = true; $("play").textContent = "❚❚ 停止"; requestAnimationFrame(loop); }
function stop() { playing = false; $("play").textContent = "▶ 再生"; }
$("play").onclick = () => { if (exporting) return; playing ? stop() : play(cur); };
$("seek").oninput = (e) => { if (exporting) return; stop(); show(e.target.value / 1000 * TOTAL); };
$("apply").onclick = () => { stop(); load($("src").value); };
$("dl-md").onclick = () => download(new Blob([$("src").value], { type: "text/markdown" }), `${CONFIG.mode}_${D ? D.year : ""}.md`);
$("file").onchange = (e) => readFile(e.target.files[0]);
const drop = $("drop");
drop.ondragover = (e) => { e.preventDefault(); drop.classList.add("over"); };
drop.ondragleave = () => drop.classList.remove("over");
drop.ondrop = (e) => { e.preventDefault(); drop.classList.remove("over"); readFile(e.dataTransfer.files[0]); };
function readFile(f) { if (!f) return; const r = new FileReader(); r.onload = () => { $("src").value = r.result; stop(); load(r.result, f.name); }; r.readAsText(f, "utf-8"); }
function download(blob, name) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); }

// export
const TYPES = ["video/mp4;codecs=avc1.640028", "video/mp4;codecs=avc1", "video/mp4", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"];
const MIME = window.MediaRecorder ? TYPES.find(t => MediaRecorder.isTypeSupported(t)) : null;
$("fmt").textContent = MIME ? `出力形式：${MIME.startsWith("video/mp4") ? "MP4" : "WebM"}` : "このブラウザは書き出しに対応していません（Edge／Chromeを使ってください）";
if (!MIME) $("export").disabled = true;
let rec = null, chunks = [];
let saveHandle = null;
$("export").onclick = async () => {
  if (exporting) return;
  const ext = MIME.startsWith("video/mp4") ? "mp4" : "webm", fname = `${D.year}_${CONFIG.output}.${ext}`;
  saveHandle = null;
  if (window.showSaveFilePicker) {
    try {
      saveHandle = await window.showSaveFilePicker({ id: "year-review-output", suggestedName: fname,
        types: [{ description: ext.toUpperCase() + " video", accept: { [MIME.split(";")[0]]: ["." + ext] } }] });
    } catch (e) {
      if (e && e.name === "AbortError") { status("書き出しをキャンセルしました。"); return; }
      saveHandle = null; // 使えない環境ではダウンロードに切り替える
    }
  }
  stop(); exporting = true; chunks = [];
  ["export", "play", "apply", "seek"].forEach(id => $(id).disabled = true);
  const stream = cv.captureStream(FPS);
  rec = new MediaRecorder(stream, { mimeType: MIME, videoBitsPerSecond: 12000000 });
  rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
  rec.onstop = async () => {
    const blob = new Blob(chunks, { type: MIME.split(";")[0] });
    let msg;
    try {
      if (saveHandle) { const w = await saveHandle.createWritable(); await w.write(blob); await w.close(); msg = `保存しました：${saveHandle.name}`; }
      else { download(blob, fname); msg = "書き出しが完了しました。ダウンロードフォルダを確認してください。"; }
    } catch (e) { download(blob, fname); msg = "選んだ場所に保存できなかったため、ダウンロードフォルダに保存しました。"; }
    ["export", "play", "apply", "seek"].forEach(id => $(id).disabled = false);
    $("fmt").textContent = `出力形式：${ext.toUpperCase()}`; status(msg);
    exporting = false;
  };
  show(0); rec.start(1000); status("書き出し中です。このタブを前面に表示したままにしてください。");
  play(0);
};
function finishExport() { setTimeout(() => rec && rec.state !== "inactive" && rec.stop(), 300); }

// start
const fontReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
$("src").value = TEMPLATE_MD;
fontReady.then(() => load(TEMPLATE_MD));
window.__renderAt = (T) => show(T);
