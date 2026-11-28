/* script.js — Lab Virtual Uji Golongan Darah ABO & Rhesus (Kelompok 6, Pendidikan Biologi FMIPA Unimed)
   Bagian 1: penggambar visual realistis (kanvas) · Bagian 2: alur praktikum S1–S7 */

/* ================= BAGIAN 1 · VISUAL ================= */
/* lab.js — penggambar visual realistis (kanvas) untuk Lab Virtual Uji Golongan Darah ABO & Rhesus.
   Latar laboratorium, meja kerja, tabung EDTA, plat porselen 4 sumur (dengan animasi tetes & aglutinasi),
   botol serum, tangan bersarung tangan nitril memegang pipet, batang pengaduk, wadah, dan mikroskop 400×. */
(function(){
'use strict';
const LAB = window.LAB = {};
const lcg = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
LAB.lcg = lcg;
LAB.SERUM = [
  { name: 'Anti-A', liq: 'rgba(36,104,206,.93)', tint: 'rgba(36,104,206,1)' },
  { name: 'Anti-B', liq: 'rgba(238,196,30,.93)', tint: 'rgba(238,196,30,1)' },
  { name: 'Anti-AB', liq: 'rgba(226,238,245,.82)', tint: null },
  { name: 'Anti-D', liq: 'rgba(226,238,245,.82)', tint: null }];
LAB.fit = (cv, maxD = 2) => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, maxD); const w = Math.max(1, Math.round(r.width * d)), h = Math.max(1, Math.round(r.height * d)); if (cv.width !== w || cv.height !== h){ cv.width = w; cv.height = h; } return [w, h]; };
const shadow = (x, cx, cy, rx, ry, a = .35) => { x.save(); x.translate(cx, cy); x.scale(1, ry / rx); const g = x.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, rx, 0, 7); x.fill(); x.restore(); };
const rrect = (x, X, Y, W, H, R) => { x.beginPath(); x.moveTo(X + R, Y); x.arcTo(X + W, Y, X + W, Y + H, R); x.arcTo(X + W, Y + H, X, Y + H, R); x.arcTo(X, Y + H, X, Y, R); x.arcTo(X, Y, X + W, Y, R); x.closePath(); };

/* ---------- latar halaman ---------- */
LAB.background = function(cv){
  const [w, h] = LAB.fit(cv, 1.5), x = cv.getContext('2d'), r = lcg(7);
  let g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8d9ca7'); g.addColorStop(.48, '#c3ccd3'); g.addColorStop(.6, '#7b8893'); g.addColorStop(.61, '#e9edf0'); g.addColorStop(1, '#c0c8ce');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  g = x.createRadialGradient(w * .2, h * .18, 0, w * .2, h * .18, w * .5); g.addColorStop(0, 'rgba(236,248,255,.7)'); g.addColorStop(1, 'rgba(236,248,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h * .6);
  x.save(); x.filter = `blur(${Math.max(4, Math.round(w / 170))}px)`;
  for (let i = 0; i < 6; i++){ x.fillStyle = 'rgba(70,88,104,.16)'; x.fillRect(w * i / 6, 0, 4, h * .6); }
  x.fillStyle = 'rgba(232,240,245,.55)'; x.fillRect(w * .05, h * .1, w * .2, h * .26);
  x.fillStyle = 'rgba(205,214,221,.85)'; x.fillRect(w * .77, h * .08, w * .17, h * .5);
  [.22, .42].forEach(sy => { x.fillStyle = 'rgba(60,72,84,.5)'; x.fillRect(w * .3, h * sy, w * .42, h * .016);
    for (let i = 0; i < 13; i++){ const bx = w * (.31 + r() * .39), bh = h * (.05 + r() * .07), bw = w * (.012 + r() * .016), c = [[180, 50, 55], [120, 170, 200], [215, 195, 90], [150, 190, 160]][i % 4]; x.fillStyle = `rgba(${c},.65)`; x.fillRect(bx, h * sy - bh, bw, bh); } });
  for (let i = 0; i < 24; i++){ const bx = r() * w, by = r() * h * .55, br = w * (.008 + r() * .026), gg = x.createRadialGradient(bx, by, 0, bx, by, br); gg.addColorStop(0, 'rgba(255,248,235,.24)'); gg.addColorStop(1, 'rgba(255,248,235,0)'); x.fillStyle = gg; x.beginPath(); x.arc(bx, by, br, 0, 7); x.fill(); }
  x.restore();
  x.fillStyle = 'rgba(255,255,255,.7)'; x.fillRect(0, h * .608, w, Math.max(1, h * .003));
  g = x.createRadialGradient(w / 2, h * .45, h * .25, w / 2, h * .5, Math.max(w, h) * .8); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,20,30,.35)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
};

/* ---------- meja kerja: dinding keramik + meja resin gelap ---------- */
LAB.bench = function(cv){
  const [w, h] = LAB.fit(cv, 1.5), x = cv.getContext('2d'), r = lcg(19), edge = h * .3;
  let g = x.createLinearGradient(0, 0, 0, edge); g.addColorStop(0, '#eef2f4'); g.addColorStop(1, '#dce2e6'); x.fillStyle = g; x.fillRect(0, 0, w, edge);
  const tw = Math.max(40, w / 14), th = tw * .5; x.strokeStyle = 'rgba(150,165,178,.45)'; x.lineWidth = 1;
  for (let y = 0; y < edge; y += th){ x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); const off = (y / th) % 2 ? tw / 2 : 0; for (let X = off; X < w; X += tw){ x.beginPath(); x.moveTo(X, y); x.lineTo(X, y + th); x.stroke(); } }
  g = x.createRadialGradient(w * .3, 0, 0, w * .3, 0, w * .6); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, edge);
  g = x.createLinearGradient(0, edge, 0, h); g.addColorStop(0, '#46525c'); g.addColorStop(.06, '#2f3a43'); g.addColorStop(1, '#1d252c'); x.fillStyle = g; x.fillRect(0, edge, w, h - edge);
  x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(0, edge, w, Math.max(1.5, h * .006));
  for (let i = 0; i < 900; i++){ x.fillStyle = `rgba(255,255,255,${.02 + r() * .05})`; x.fillRect(r() * w, edge + r() * (h - edge), 1.2, 1.2); }
  g = x.createLinearGradient(0, edge, 0, h); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(.35, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, edge, w, h - edge);
};

/* ---------- tabung darah EDTA ---------- */
LAB.tube = function(cv, label, state){
  const [w, h] = LAB.fit(cv), x = cv.getContext('2d'); x.clearRect(0, 0, w, h);
  const tw = w * .46, cx = w / 2, top = h * .06, th = h * .86, L = cx - tw / 2;
  shadow(x, cx, top + th + tw * .1, tw * .9, tw * .2, .3);
  let g = x.createLinearGradient(L, 0, L + tw, 0); g.addColorStop(0, '#5e0a10'); g.addColorStop(.35, '#a5141e'); g.addColorStop(.7, '#8a0f17'); g.addColorStop(1, '#4d070c');
  x.fillStyle = g; x.beginPath(); x.moveTo(L + tw * .08, top + th * .4); x.lineTo(L + tw * .92, top + th * .4); x.lineTo(L + tw * .92, top + th - tw * .45); x.arc(cx, top + th - tw * .45, tw * .42, 0, Math.PI); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(225,238,246,.9)'; x.lineWidth = Math.max(1, tw * .06); x.beginPath(); x.moveTo(L, top + th * .1); x.lineTo(L, top + th - tw * .5); x.arc(cx, top + th - tw * .5, tw / 2, Math.PI, 0, true); x.lineTo(L + tw, top + th * .1); x.stroke();
  x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(L + tw * .14, top + th * .14, tw * .1, th * .75);
  g = x.createLinearGradient(L, 0, L + tw, 0); g.addColorStop(0, '#5b3a8f'); g.addColorStop(.45, '#a47ed9'); g.addColorStop(1, '#4a2d78'); x.fillStyle = g;
  rrect(x, L - tw * .12, top - th * .02, tw * 1.24, th * .15, tw * .15); x.fill();
  x.fillStyle = '#fbfbf7'; x.fillRect(L + tw * .05, top + th * .2, tw * .9, th * .3); x.strokeStyle = 'rgba(0,0,0,.12)'; x.lineWidth = 1; x.strokeRect(L + tw * .05, top + th * .2, tw * .9, th * .3);
  x.fillStyle = '#1c2630'; x.font = `700 ${Math.round(tw * .36)}px "JetBrains Mono", monospace`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(label, cx, top + th * .35);
  if (state === 'done'){ x.fillStyle = 'rgba(47,191,113,.95)'; x.beginPath(); x.arc(L + tw, top + th * .62, tw * .32, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = tw * .08; x.beginPath(); x.moveTo(L + tw * .84, top + th * .62); x.lineTo(L + tw * .96, top + th * .66); x.lineTo(L + tw * 1.14, top + th * .57); x.stroke(); }
};

/* ---------- plat porselen 4 sumur ----------
   state: {kind:'empty'|'blood'|'drop'|'mixing'|'react'|'homo'|'agg', tint, p (0–1 animasi), n (jumlah tetes)} */
LAB.WELL_Y = .44;
LAB.wellR = (w, h) => Math.min(w / 10.4, h * .29);
function clumps(x, cx, cy, r, seed, p){
  const rr = lcg(seed);
  for (let i = 0; i < 58; i++){ const a = rr() * 7, d = Math.sqrt(rr()) * r * .72, s = r * (.04 + rr() * .12) * (.35 + .65 * p), px = cx + Math.cos(a) * d * (1.15 - .15 * p), py = cy + Math.sin(a) * d * (1.15 - .15 * p);
    const gc = x.createRadialGradient(px - s * .3, py - s * .3, 0, px, py, s); gc.addColorStop(0, '#c62b34'); gc.addColorStop(1, '#5e0a10'); x.globalAlpha = Math.min(1, p * 1.4); x.fillStyle = gc; x.beginPath(); x.ellipse(px, py, s * 1.2, s, a, 0, 7); x.fill(); }
  x.globalAlpha = 1;
}
function bloodPool(x, cx, cy, r, alpha = 1){
  x.globalAlpha = alpha; const g = x.createRadialGradient(cx - r * .3, cy - r * .35, r * .1, cx, cy, r); g.addColorStop(0, '#c3242d'); g.addColorStop(.7, '#8f111a'); g.addColorStop(1, '#5a080d'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r * .88, 0, 7); x.fill(); x.globalAlpha = 1;
}
function well(x, cx, cy, r, st, seed){
  // cincin cetak + cekungan porselen
  x.strokeStyle = 'rgba(70,95,125,.45)'; x.lineWidth = Math.max(1, r * .05); x.beginPath(); x.arc(cx, cy, r * 1.22, 0, 7); x.stroke();
  let g = x.createRadialGradient(cx - r * .3, cy - r * .3, r * .1, cx, cy, r * 1.15); g.addColorStop(0, '#ffffff'); g.addColorStop(.72, '#d8dde1'); g.addColorStop(1, '#a9b2b9');
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r * 1.12, 0, 7); x.fill();
  x.fillStyle = 'rgba(0,0,0,.13)'; x.beginPath(); x.arc(cx, cy + r * .06, r, 0, 7); x.fill();
  if (!st || st.kind === 'empty') return;
  const p = st.p == null ? 1 : st.p;
  if (st.kind === 'blood' && p < 1){ bloodPool(x, cx, cy, r * (.35 + .65 * p)); }
  else if (st.kind === 'agg' || st.kind === 'react'){
    const q = st.kind === 'agg' ? 1 : p;
    bloodPool(x, cx, cy, r, 1 - q * .85);
    g = x.createRadialGradient(cx, cy, r * .1, cx, cy, r); g.addColorStop(0, 'rgba(238,196,186,.96)'); g.addColorStop(1, 'rgba(206,142,132,.96)'); x.globalAlpha = q; x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r * .88, 0, 7); x.fill(); x.globalAlpha = 1;
    if (st.tint){ x.globalAlpha = .2 * q; x.fillStyle = st.tint; x.beginPath(); x.arc(cx, cy, r * .88, 0, 7); x.fill(); x.globalAlpha = 1; }
    clumps(x, cx, cy, r, seed, q);
  } else {
    bloodPool(x, cx, cy, r);
    const tint = st.tint || 'rgba(240,246,250,.95)';
    if (st.kind === 'drop'){ // serum belum diaduk: genangan di atas darah, melebar sesuai p dan jumlah tetes
      const rad = r * (.16 + .2 * Math.min(2, st.n || 1)) * (.4 + .6 * p);
      x.globalAlpha = st.tint ? .82 : .5; x.fillStyle = tint; x.beginPath(); x.ellipse(cx + r * .12, cy + r * .04, rad * 1.1, rad * .85, 0, 0, 7); x.fill(); x.globalAlpha = 1;
      if (p < 1){ x.strokeStyle = `rgba(255,255,255,${.6 * (1 - p)})`; x.lineWidth = Math.max(1, r * .03); x.beginPath(); x.arc(cx + r * .12, cy + r * .04, rad * (1 + p * .6), 0, 7); x.stroke(); }
    }
    if (st.kind === 'mixing'){ // sedang diaduk: warna serum tersebar
      x.globalAlpha = (st.tint ? .26 : .12) * (1 - p * .4); x.fillStyle = tint; x.beginPath(); x.arc(cx, cy, r * .88, 0, 7); x.fill(); x.globalAlpha = 1;
      x.strokeStyle = 'rgba(255,255,255,.18)'; x.lineWidth = r * .05; x.beginPath(); x.arc(cx, cy, r * .5, p * 12, p * 12 + 2.4); x.stroke();
    }
    if (st.kind === 'homo' && st.tint){ x.globalAlpha = .14; x.fillStyle = st.tint; x.beginPath(); x.arc(cx, cy, r * .88, 0, 7); x.fill(); x.globalAlpha = 1; }
  }
  x.fillStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.ellipse(cx - r * .35, cy - r * .42, r * .28, r * .12, -.5, 0, 7); x.fill();
}
LAB.plate = function(cv, states, code, tilt){
  const [w, h] = LAB.fit(cv), x = cv.getContext('2d'); x.clearRect(0, 0, w, h);
  x.save(); if (tilt){ x.translate(w / 2, h / 2); x.rotate(tilt); x.translate(-w / 2, -h / 2); }
  const pw = w * .96, ph = h * .82, cx = w / 2, cy = h * .47;
  shadow(x, cx, cy + ph * .56, pw * .52, ph * .13, .55);
  let g = x.createLinearGradient(0, cy - ph / 2, 0, cy + ph / 2); g.addColorStop(0, '#ffffff'); g.addColorStop(.85, '#e4e8eb'); g.addColorStop(1, '#c9cfd4');
  x.fillStyle = g; rrect(x, cx - pw / 2, cy - ph / 2, pw, ph, ph * .1); x.fill();
  x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = Math.max(1, h * .008); rrect(x, cx - pw / 2 + 2, cy - ph / 2 + 2, pw - 4, ph - 4, ph * .1); x.stroke();
  const r = LAB.wellR(w, h);
  for (let i = 0; i < 4; i++){ const wx = w * (i + .5) / 4; well(x, wx, h * LAB.WELL_Y, r, states[i], i * 7 + 3);
    x.fillStyle = '#2b5f9a'; x.font = `700 ${Math.round(Math.min(h * .09, w * .032))}px Barlow, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillText(LAB.SERUM[i].name, wx, h * .8); }
  if (code){ x.save(); x.translate(w * .035, h * .2); x.rotate(-.08); x.fillStyle = '#1b1f8a'; x.font = `italic 700 ${Math.round(h * .085)}px "Comic Sans MS","Segoe Print",cursive`; x.textAlign = 'left'; x.fillText(code, 0, 0); x.restore(); }
  x.restore();
};

/* ---------- botol serum (tertutup / terbuka saat pipet diambil) ---------- */
LAB.bottle = function(cv, i, open){
  const [w, h] = LAB.fit(cv), x = cv.getContext('2d'); x.clearRect(0, 0, w, h);
  const s = LAB.SERUM[i], bw = w * .64, cx = w / 2, top = h * .06, bh = h * .88, L = cx - bw / 2;
  shadow(x, cx, h * .96, bw * .62, bw * .13, .45);
  x.fillStyle = s.liq; rrect(x, L + bw * .06, top + bh * .44, bw * .88, bh * .53, bw * .12); x.fill();
  let g = x.createLinearGradient(L, 0, L + bw, 0); g.addColorStop(0, 'rgba(210,225,235,.55)'); g.addColorStop(.16, 'rgba(255,255,255,.92)'); g.addColorStop(.5, 'rgba(220,232,240,.2)'); g.addColorStop(1, 'rgba(180,198,210,.6)');
  x.fillStyle = g; rrect(x, L, top + bh * .3, bw, bh * .7, bw * .16); x.fill(); x.strokeStyle = 'rgba(140,160,175,.85)'; x.lineWidth = 1; x.stroke();
  x.fillStyle = '#f1f4f6'; x.fillRect(L + bw * .3, top + bh * .18, bw * .4, bh * .13);
  if (!open){ g = x.createLinearGradient(L, 0, L + bw, 0); g.addColorStop(0, '#cfd6db'); g.addColorStop(.5, '#ffffff'); g.addColorStop(1, '#b7c0c7'); x.fillStyle = g; x.beginPath(); x.ellipse(cx, top + bh * .1, bw * .26, bh * .1, 0, 0, 7); x.fill();
    x.fillStyle = 'rgba(225,236,244,.95)'; x.fillRect(cx - bw * .05, top + bh * .17, bw * .1, bh * .06); }
  else { x.fillStyle = '#7d8a94'; x.beginPath(); x.ellipse(cx, top + bh * .18, bw * .2, bh * .03, 0, 0, 7); x.fill(); }
  x.fillStyle = '#fff'; x.fillRect(L + bw * .08, top + bh * .54, bw * .84, bh * .26); x.fillStyle = s.tint || '#9fb3c3'; x.fillRect(L + bw * .08, top + bh * .54, bw * .84, bh * .05);
  x.fillStyle = '#1c2630'; x.font = `700 ${Math.round(bw * .19)}px Barlow, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s.name, cx, top + bh * .67);
  x.fillStyle = '#5b6977'; x.font = `600 ${Math.round(bw * .09)}px Barlow, sans-serif`; x.fillText('monoklonal · IVD', cx, top + bh * .755);
};

/* ---------- tangan bersarung tangan nitril memegang pipet (squeeze 0–1) ---------- */
LAB.hand = function(cv, i, squeeze = 0){
  const [w, h] = LAB.fit(cv), x = cv.getContext('2d'); x.clearRect(0, 0, w, h);
  const s = LAB.SERUM[i], cx = w * .3, tip = h * .985, bulbY = h * .3;
  // badan pipet kaca/plastik
  x.fillStyle = 'rgba(228,238,245,.92)'; x.strokeStyle = 'rgba(120,140,155,.9)'; x.lineWidth = 1;
  x.beginPath(); x.moveTo(cx - w * .06, bulbY + h * .06); x.lineTo(cx + w * .06, bulbY + h * .06); x.lineTo(cx + w * .02, tip); x.lineTo(cx - w * .02, tip); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = s.liq; x.fillRect(cx - w * .035, h * .62, w * .07, h * .3);
  // bulb karet
  const bw = w * .14 * (1 - squeeze * .3), bh = h * .1;
  let g = x.createRadialGradient(cx - bw * .3, bulbY - bh * .3, 0, cx, bulbY, bw * 1.2); g.addColorStop(0, '#fff'); g.addColorStop(.5, '#e4e8eb'); g.addColorStop(1, '#97a2aa'); x.fillStyle = g; x.beginPath(); x.ellipse(cx, bulbY, bw, bh, 0, 0, 7); x.fill();
  // sarung tangan nitril biru: telapak, jari menggenggam bulb, ibu jari menekan
  const glove = (gx, gy, rx, ry, rot) => { const gg = x.createRadialGradient(gx - rx * .3, gy - ry * .4, 0, gx, gy, Math.max(rx, ry) * 1.2); gg.addColorStop(0, '#9cc8f3'); gg.addColorStop(.55, '#4f8fd8'); gg.addColorStop(1, '#25578f'); x.fillStyle = gg; x.beginPath(); x.ellipse(gx, gy, rx, ry, rot, 0, 7); x.fill(); };
  glove(cx + w * .36, bulbY - h * .16, w * .3, h * .2, -.5);               // punggung tangan
  glove(cx + w * .58, bulbY - h * .34, w * .16, h * .14, -.7);             // pergelangan
  for (let k = 0; k < 3; k++) glove(cx + w * .16, bulbY - h * .08 + k * h * .055, w * .13, h * .032, .15); // jari di belakang bulb
  glove(cx - w * .02 - squeeze * w * .03, bulbY - h * .02, w * .07, h * .075, -.35); // ibu jari
  x.strokeStyle = 'rgba(20,50,90,.35)'; x.lineWidth = 1; x.beginPath(); x.ellipse(cx + w * .36, bulbY - h * .16, w * .3, h * .2, -.5, 0, 7); x.stroke();
};

/* ---------- batang pengaduk sekali pakai & wadah ---------- */
LAB.stick = function(cv){
  const [w, h] = LAB.fit(cv), x = cv.getContext('2d'); x.clearRect(0, 0, w, h);
  const g = x.createLinearGradient(w * .4, 0, w * .6, 0); g.addColorStop(0, '#d9c49a'); g.addColorStop(.5, '#fff3d6'); g.addColorStop(1, '#bfa778'); x.fillStyle = g;
  rrect(x, w * .4, h * .02, w * .2, h * .96, w * .1); x.fill(); x.fillStyle = 'rgba(120,90,40,.35)'; x.fillRect(w * .4, h * .84, w * .2, h * .12);
};
LAB.cup = function(cv, n){
  const [w, h] = LAB.fit(cv), x = cv.getContext('2d'); x.clearRect(0, 0, w, h);
  shadow(x, w / 2, h * .95, w * .42, h * .05, .5);
  for (let i = 0; i < n; i++){ const sx = w * (.3 + (i % 5) * .1), ang = (i - 2) * .06; x.save(); x.translate(sx, h * .5); x.rotate(ang); const g = x.createLinearGradient(-3, 0, 3, 0); g.addColorStop(0, '#d9c49a'); g.addColorStop(.5, '#fff3d6'); g.addColorStop(1, '#bfa778'); x.fillStyle = g; x.fillRect(-w * .025, -h * .48, w * .05, h * .5); x.restore(); }
  const g = x.createLinearGradient(w * .18, 0, w * .82, 0); g.addColorStop(0, 'rgba(200,215,225,.6)'); g.addColorStop(.25, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(170,190,205,.65)');
  x.fillStyle = g; x.beginPath(); x.moveTo(w * .18, h * .42); x.lineTo(w * .82, h * .42); x.lineTo(w * .76, h * .94); x.lineTo(w * .24, h * .94); x.closePath(); x.fill(); x.strokeStyle = 'rgba(120,140,155,.8)'; x.stroke();
};
LAB.bin = function(cv){
  const [w, h] = LAB.fit(cv), x = cv.getContext('2d'); x.clearRect(0, 0, w, h);
  shadow(x, w / 2, h * .95, w * .42, h * .05, .5);
  let g = x.createLinearGradient(w * .2, 0, w * .8, 0); g.addColorStop(0, '#b8202a'); g.addColorStop(.4, '#e5484d'); g.addColorStop(1, '#8d1820'); x.fillStyle = g;
  x.beginPath(); x.moveTo(w * .2, h * .3); x.lineTo(w * .8, h * .3); x.lineTo(w * .74, h * .94); x.lineTo(w * .26, h * .94); x.closePath(); x.fill();
  x.fillStyle = '#f6c84a'; x.fillRect(w * .2, h * .24, w * .6, h * .08);
  x.fillStyle = '#fff'; x.font = `700 ${Math.round(w * .11)}px Barlow, sans-serif`; x.textAlign = 'center'; x.fillText('LIMBAH', w / 2, h * .62);
};

/* ---------- bidang pandang mikroskop 400× dengan animasi reaksi ----------
   Semua sampel diawali eritrosit yang bergerak acak dan menyebar (gerak Brown).
   mode 'agg' : setelah ± 1 detik sel perlahan saling mendekat lalu menggumpal (aglutinasi, tidak homogen).
   mode 'homo': sel tetap bergerak acak dan tersebar merata (homogen, tanpa aglutinasi).
   Mengembalikan fungsi stop; properti stop.progress() = 0–1 kemajuan reaksi. */
LAB.REACT_MS = 5200;
LAB.field = function(cv, mode){
  const r = lcg(mode === 'agg' ? 41 : 17), N0 = 118, cells = [];
  for (let i = 0; i < N0; i++) cells.push({ x: .08 + r() * .84, y: .08 + r() * .84, s: .85 + r() * .3,
    a1: .018 + r() * .03, a2: .01 + r() * .02, f1: .5 + r() * .9, f2: .9 + r() * 1.4, p1: r() * 7, p2: r() * 7, p3: r() * 7, tx: 0, ty: 0, free: true });
  if (mode === 'agg'){
    // pusat gumpalan; setiap sel diberi tempat di dalam gumpalan terdekat (susunan spiral agar padat)
    const centers = [[.3, .3], [.68, .27], [.5, .58], [.25, .72], [.77, .67], [.55, .85]].map(([x, y]) => ({ x, y, n: 0 }));
    const order = cells.map((c, i) => i).sort(() => r() - .5);
    order.forEach((idx, k) => { const c = cells[idx]; if (k >= N0 - 9) return; // beberapa sel tetap bebas
      let best = centers[0], bd = 9; for (const z of centers){ const d = Math.hypot(z.x - c.x, z.y - c.y) + z.n * .012; if (d < bd){ bd = d; best = z; } }
      const j = best.n++, rad = .032 * Math.sqrt(j), ang = j * 2.39996; c.tx = best.x + Math.cos(ang) * rad; c.ty = best.y + Math.sin(ang) * rad * .9; c.free = false; c.cl = best; });
  }
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const t0 = performance.now(); let raf = 0, alive = true;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const prog = () => mode === 'agg' ? Math.max(0, Math.min(1, (performance.now() - t0 - 1000) / (LAB.REACT_MS - 1000))) : Math.min(1, (performance.now() - t0) / LAB.REACT_MS);
  const frame = () => {
    if (!alive || !cv.isConnected) return;
    const [N] = LAB.fit(cv), x = cv.getContext('2d'), R = N * .034, t = (performance.now() - t0) / 1000;
    let g = x.createRadialGradient(N / 2, N / 2, N * .05, N / 2, N / 2, N * .6); g.addColorStop(0, '#fbf3df'); g.addColorStop(1, '#e6dbc1'); x.fillStyle = g; x.fillRect(0, 0, N, N);
    const q = mode === 'agg' ? ease(reduce ? 1 : prog()) : 0;
    for (const c of cells){
      // gerak acak (Brown): gabungan gelombang lambat per sel
      const wx = c.x + Math.sin(t * c.f1 + c.p1) * c.a1 + Math.sin(t * c.f2 + c.p2) * c.a2;
      const wy = c.y + Math.cos(t * c.f1 * .9 + c.p2) * c.a1 + Math.sin(t * c.f2 * 1.1 + c.p3) * c.a2;
      let px = wx, py = wy;
      if (!c.free){ const jit = .004 * (1 - q) + .0015; const cx = c.tx + Math.sin(t * .4 + c.cl.x * 9) * .006, cy = c.ty + Math.cos(t * .35 + c.cl.y * 9) * .006;
        px = wx + (cx - wx) * q + Math.sin(t * 3 + c.p1) * jit * q; py = wy + (cy - wy) * q + Math.cos(t * 3 + c.p2) * jit * q; }
      const X = px * N, Y = py * N, s = R * c.s;
      const cg = x.createRadialGradient(X, Y, s * .1, X, Y, s); cg.addColorStop(0, 'rgba(238,154,138,.95)'); cg.addColorStop(.42, 'rgba(226,120,105,.9)'); cg.addColorStop(.8, 'rgba(186,52,48,.96)'); cg.addColorStop(1, 'rgba(148,28,28,.9)');
      x.fillStyle = cg; x.beginPath(); x.arc(X, Y, s, 0, 7); x.fill(); x.strokeStyle = 'rgba(120,20,20,.35)'; x.lineWidth = Math.max(.5, s * .06); x.stroke();
    }
    g = x.createRadialGradient(N / 2, N / 2, N * .36, N / 2, N / 2, N * .5); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.85, 'rgba(0,0,0,.55)'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, N, N);
    // garis skala okuler: eritrosit ± 7,5 µm
    x.fillStyle = '#111'; x.fillRect(N * .56, N * .86, N * .18, Math.max(1.5, N * .006)); x.font = `700 ${Math.round(N * .034)}px Barlow, sans-serif`; x.textAlign = 'center'; x.fillText('20 µm', N * .65, N * .845);
    if (!reduce) raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  const stop = () => { alive = false; cancelAnimationFrame(raf); };
  stop.progress = () => reduce ? 1 : prog();
  return stop;
};

/* ---------- suara efek sederhana (WebAudio) ---------- */
let AC = null;
LAB.muted = false;
LAB.sfx = function(kind){
  if (LAB.muted) return;
  try{ AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime;
    const tone = (f1, f2, dur, type = 'sine', vol = .12, at = 0) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f1, t + at); o.frequency.exponentialRampToValueAtTime(Math.max(40, f2), t + at + dur); g.gain.setValueAtTime(vol, t + at); g.gain.exponentialRampToValueAtTime(.0001, t + at + dur); o.connect(g).connect(AC.destination); o.start(t + at); o.stop(t + at + dur + .02); };
    if (kind === 'drop') tone(1100, 320, .12, 'sine', .14);
    else if (kind === 'stir') tone(380 + Math.random() * 80, 300, .05, 'triangle', .04);
    else if (kind === 'ok'){ tone(660, 660, .12, 'sine', .1); tone(990, 990, .18, 'sine', .1, .1); }
    else if (kind === 'bad') tone(220, 140, .25, 'sawtooth', .07);
    else if (kind === 'click') tone(800, 600, .04, 'square', .03);
  }catch(e){}
};
})();

/* ================= BAGIAN 2 · ALUR PRAKTIKUM ================= */
/* app.js — alur Lab Virtual Uji Golongan Darah ABO & Rhesus (S1–S7).
   Data tersimpan sementara di localStorage perangkat. */
(function(){
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const STEPS = ['S1','S2','S3a','S3b','S3c','S4','S5','S6','S7'];
const STEP_TITLE = { S1:'Orientasi & K3 Digital', S2:'Persiapan Rak Sampel', S3a:'Prosedur: Tetes Serum', S3b:'Prosedur: Pengadukan', S3c:'Prosedur: Mikroskop 400×', S4:'Pencatatan Data', S5:'Identifikasi & Validasi', S6:'Analisis HOTS', S7:'Kesimpulan & Kartu Identitas' };
const CODES = ['P01','P02','P03','P04','P05','P06','P07','P08'];
// kunci backend: [Anti-A, Anti-B, Anti-AB, Anti-D] (1 = menggumpal), fenotipe, kemungkinan genotipe, antigen, antibodi
const KEY = {
  P01:[[1,0,1,1],'A','Rh+','IᴬIᴬ / Iᴬi · RR / Rr','A, D','Anti-B'],
  P02:[[1,0,1,0],'A','Rh−','IᴬIᴬ / Iᴬi · rr','A','Anti-B'],
  P03:[[0,1,1,1],'B','Rh+','IᴮIᴮ / Iᴮi · RR / Rr','B, D','Anti-A'],
  P04:[[0,1,1,0],'B','Rh−','IᴮIᴮ / Iᴮi · rr','B','Anti-A'],
  P05:[[1,1,1,1],'AB','Rh+','IᴬIᴮ · RR / Rr','A, B, D','Tidak ada'],
  P06:[[1,1,1,0],'AB','Rh−','IᴬIᴮ · rr','A, B','Tidak ada'],
  P07:[[0,0,0,1],'O','Rh+','ii · RR / Rr','D','Anti-A, Anti-B'],
  P08:[[0,0,0,0],'O','Rh−','ii · rr','Tidak ada','Anti-A, Anti-B']};
const WELL_ANTIGEN = ['A','B','A atau B','D (Rhesus)'];
const WELL_NAME = ['Anti-A','Anti-B','Anti-AB','Anti-D'];
const PRED_OPTS = ['A Rh+','A Rh−','B Rh+','AB Rh+','O Rh+'];

/* ---------------- penyimpanan ---------------- */
const SKEY = 'abo-lab-v2';
const fresh = () => ({ step:'S1', pred:'', reason:'', tested:{}, cur:null, pick:null, ident:{}, valid:{}, valTries:0, firstValid:null, hots:{1:{},2:{},3:{}}, hotsTab:1, refl:'', done:false, t0:Date.now() });
let S; try{ S = Object.assign(fresh(), JSON.parse(localStorage.getItem(SKEY) || '{}')); }catch(e){ S = fresh(); }
const save = () => { try{ localStorage.setItem(SKEY, JSON.stringify(S)); }catch(e){} };

/* ---------------- utilitas UI ---------------- */
let toastT;
function toast(msg, kind=''){ const t = $('#toast'); t.textContent = msg; t.className = 'toast ' + kind; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 3200); }
let stopField = null;
function openModal(html, onOpen){ $('#modalBody').innerHTML = html; $('#modal').hidden = false; onOpen && onOpen(); $('#modalX').focus(); }
function closeModal(){ $('#modal').hidden = true; if (stopField){ stopField(); stopField = null; } render(); }
$('#modalX').onclick = closeModal; $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').hidden) closeModal(); });
const MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="#e6f6ff" stroke-width="1.8" stroke-linecap="round"><path d="M9 3h4l1 6h-6z"/><path d="M11 9v4"/><path d="M6 21h12M8 21c0-4 3-6 7-6"/><circle cx="16" cy="15" r="2"/></svg>';
const ribbon = () => `<h2 class="ribbon"><span class="n">${S.step}</span>${STEP_TITLE[S.step]}</h2>`;
const nTested = () => Object.keys(S.tested).length;

/* ================= LAYAR ================= */
const VIEWS = {};

/* ---------- S1 ---------- */
VIEWS.S1 = () => `${ribbon()}<div class="grid2">
  <div class="stack">
    <div class="panel k3"><h3>🛡 Bebas jarum &amp; risiko medis</h3><p>Praktikum ini memakai darah virtual. Tidak ada penusukan lancet, limbah medis infeksius, sterilisasi alkohol, atau kontak darah langsung.</p></div>
    <div class="panel"><h3>Tujuan praktikum</h3><ol>
      <li>Mengidentifikasi reaksi aglutinasi pada empat sumur uji (Anti-A, Anti-B, Anti-AB, Anti-D) dari 8 sampel darah virtual (P01–P08).</li>
      <li>Menentukan fenotipe dan kemungkinan genotipe golongan darah ABO serta Rhesus berdasarkan bukti pengamatan.</li>
      <li>Menganalisis interaksi aglutinogen (antigen eritrosit) dan aglutinin (antibodi plasma/serum).</li>
      <li>Memprediksi kemungkinan golongan darah dan Rhesus orang tua berdasarkan data golongan darah anak (hukum Mendel, alel ganda).</li>
      <li>Menganalisis risiko transfusi darah dan inkompatibilitas Rhesus (eritroblastosis fetalis).</li></ol></div>
    <div class="panel dark"><h3>Pertanyaan penyelidikan</h3><p>Bagaimana perbedaan pola reaksi aglutinasi pada empat sumur reagen dapat dipakai untuk mengidentifikasi golongan darah ABO dan Rhesus dari berbagai sampel, serta bagaimana prinsip pewarisan sifat dan kecocokan antigen-antibodi menentukan keselamatan transfusi darah?</p></div>
  </div>
  <div class="panel"><h3>Prediksi awal</h3>
    <p>Setetes darah menggumpal pada sumur <b>Anti-A</b>, <b>Anti-AB</b>, dan <b>Anti-D</b>, tetapi tetap rata pada sumur <b>Anti-B</b>. Menurutmu, golongan darahnya adalah…</p>
    <div id="predOpts">${PRED_OPTS.map(o => `<label class="opt"><input type="radio" name="pred" value="${o}" ${S.pred===o?'checked':''}> ${o}</label>`).join('')}</div>
    <label class="lbl" for="reason">Alasan ilmiahmu</label>
    <textarea id="reason" placeholder="Contoh: karena eritrositnya memiliki antigen … sehingga …">${S.reason}</textarea>
    <p class="note" style="margin-top:6px">Prediksimu akan dibandingkan dengan hasil praktikum di akhir (S7).</p></div></div>`;
function bindS1(){
  $$('#predOpts input').forEach(r => r.onchange = () => { S.pred = r.value; save(); updateNav(); });
  $('#reason').oninput = e => { S.reason = e.target.value; save(); updateNav(); };
}

/* ---------------- status sumur & animasi plat ---------------- */
const anim = {};          // anim[i] = {type, t0, dur}
let stirProg = {}, tilt = 0;
const aP = i => { const a = anim[i]; if (!a) return 1; return Math.max(0, Math.min(1, (performance.now() - a.t0) / a.dur)); };
function wellStates(){
  const c = S.cur; if (!c) return [0,1,2,3].map(() => ({ kind:'empty' }));
  return [0,1,2,3].map(i => {
    const tint = LAB.SERUM[i].tint, a = anim[i];
    if (c.stir[i]) return a && a.type === 'react' ? { kind:'react', p:aP(i), tint } : { kind: KEY[c.code][0][i] ? 'agg' : 'homo', tint };
    if (stirProg[i] != null) return { kind:'mixing', p: stirProg[i], tint };
    if (c.drops[i] > 0) return { kind:'drop', n:c.drops[i], p: a && a.type === 'drop' ? aP(i) : 1, tint };
    if (a && a.type === 'blood') return { kind:'blood', p:aP(i) };
    return c.filled[i] ? { kind:'blood' } : { kind:'empty' };
  });
}
function plateHTML(extra='', live=false){ return `<div class="platewrap ${live?'live':''}" id="pw"><canvas id="plateCv" aria-label="Plat uji porselen 4 sumur"></canvas>${[0,1,2,3].map(i => `<div class="hot" data-w="${i}" style="left:${(i+.5)*25}%;top:${LAB.WELL_Y*100}%" aria-label="Sumur ${WELL_NAME[i]}"></div>`).join('')}${extra}</div>`; }
const drawPlate = () => { const cv = $('#plateCv'); if (cv) LAB.plate(cv, wellStates(), S.cur && S.cur.code, tilt); };
let plateRaf = 0;
function animate(i, type, dur, delay = 0){ anim[i] = { type, t0: performance.now() + delay, dur }; if (!plateRaf) plateRaf = requestAnimationFrame(loopPlate); }
function loopPlate(){
  drawPlate(); const now = performance.now(); let live = false;
  for (const k in anim){ if (now - anim[k].t0 < anim[k].dur) live = true; else if (now >= anim[k].t0 + anim[k].dur){ delete anim[k]; } }
  if (live || Object.keys(anim).length){ plateRaf = requestAnimationFrame(loopPlate); } else { plateRaf = 0; drawPlate(); }
}
const benchBg = () => `<canvas class="benchCv" aria-hidden="true"></canvas>`;
const drawBench = () => $$('.benchCv').forEach(cv => LAB.bench(cv));
function wellCenter(i){ const r = $(`.hot[data-w="${i}"]`).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 }; }
function hitWell(x, y){ for (const h of $$('.hot')){ const r = h.getBoundingClientRect(); if (Math.hypot(x-(r.left+r.width/2), y-(r.top+r.height/2)) < r.width*.62) return +h.dataset.w; } return null; }
function fallDrop(w, color, fromPct = 30){ const pw = $('#pw'); if (!pw) return; const d = document.createElement('span'); d.className = 'dropanim'; d.style.left = ((w+.5)*25) + '%'; d.style.top = (LAB.WELL_Y*100) + '%'; d.style.background = color; d.style.setProperty('--from', fromPct); pw.appendChild(d); setTimeout(() => d.remove(), 600); }
function markWells(kind){ $$('.hot').forEach(h => { const i = +h.dataset.w; if (S.cur[kind][i]) h.insertAdjacentHTML('beforeend', '<span class="ok">✓</span>'); }); }
function dragGhost(e, make, onMove, onDrop, origin){
  // pembantu seret: membuat bayangan objek yang mengikuti jari/kursor
  const el = e.currentTarget; e.preventDefault(); el.setPointerCapture?.(e.pointerId);
  const st = { x:e.clientX, y:e.clientY }; let ghost = null, moved = false;
  const move = ev => { if (!moved && Math.hypot(ev.clientX-st.x, ev.clientY-st.y) > 6){ moved = true; ghost = make(); document.body.appendChild(ghost); }
    if (!ghost) return; ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px'; onMove && onMove(ev); };
  const up = ev => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
    if (!moved) return onDrop(null, true);
    const ok = onDrop(ev, false); if (ok) ghost.remove(); else { const r = origin.getBoundingClientRect(); ghost.classList.add('back'); ghost.style.left = (r.left + r.width/2) + 'px'; ghost.style.top = (r.top + r.height*.5) + 'px'; setTimeout(() => ghost.remove(), 380); } };
  el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
}

/* ---------- S2 ---------- */
const resumeStep = () => { const c = S.cur; return !c.serum.every(Boolean) ? 'S3a' : !c.stir.every(Boolean) ? 'S3b' : !c.obs.every(Boolean) ? 'S3c' : 'S4'; };
VIEWS.S2 = () => S.cur && !busy ? `${ribbon()}<div class="grid-lab"><div class="stack"><div class="bench">${benchBg()}<div class="rack" id="rack">${CODES.map(c => `<button class="tubebtn ${S.cur.code===c?'sel':''} ${S.tested[c]?'done':''}" data-c="${c}" disabled aria-label="Sampel ${c}"><canvas></canvas><span>${c}</span></button>`).join('')}</div><div style="margin-top:16px">${plateHTML()}</div></div></div>
  <div class="stack"><div class="task">⚠ Sampel <b>${S.cur.code}</b> sedang diuji dan belum selesai. Selesaikan dulu agar datanya tidak hilang.</div>
    <div class="panel"><h3>Lanjutkan pengujian</h3><p>Tahap berikutnya: <b>${STEP_TITLE[resumeStep()]}</b>.</p><div class="row" style="margin-top:10px"><button class="btn green" id="resumeB">Lanjutkan ${S.cur.code} ▶</button></div></div></div></div>` : `${ribbon()}<div class="grid-lab">
  <div class="stack"><div class="bench">${benchBg()}<div class="rack" id="rack">${CODES.map(c => `<button class="tubebtn ${S.pick===c?'sel':''} ${S.tested[c]?'done':''}" data-c="${c}" ${S.tested[c]?'disabled':''} aria-label="Sampel ${c}"><canvas></canvas><span>${c}</span></button>`).join('')}</div>
    <div style="margin-top:16px">${plateHTML()}</div></div></div>
  <div class="stack">
    <div class="task ${nTested()===8?'ok':''}">${nTested()===8 ? '✓ Kedelapan sampel sudah diuji dan dicatat. Tekan Lanjut ke identifikasi (S5).' : '👉 Pilih satu tabung sampel, lalu tekan “Uji sampel ini”. Darah akan diteteskan ke 4 sumur uji.'}</div>
    <div class="panel"><h3>Status pengujian</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${CODES.map(c => `<div class="row" style="justify-content:space-between;background:#fff;border:1px solid #d5dde3;border-radius:7px;padding:5px 8px"><b style="font-family:var(--f-mono)">${c}</b><span class="chip ${S.tested[c]?'ok':S.pick===c?'run':''}">${S.tested[c]?'Selesai':S.pick===c?'Dipilih':'Belum'}</span></div>`).join('')}</div>
      <p class="note" style="margin-top:8px">Kode sampel anonim (blind sample): identitas golongan darah disembunyikan.</p>
      <div class="row" style="margin-top:10px"><button class="btn dark" id="rand" ${nTested()===8?'disabled':''}>🔀 Acak sampel</button><button class="btn" id="testB" ${!S.pick||nTested()===8?'disabled':''}>Uji sampel ini</button></div></div>
  </div></div>`;
function bindS2(){
  drawBench();
  if ($('#resumeB')){ $$('#rack .tubebtn').forEach(b => LAB.tube(b.querySelector('canvas'), b.dataset.c, S.tested[b.dataset.c] ? 'done' : '')); drawPlate(); $('#resumeB').onclick = () => go(resumeStep()); return; }
  $$('#rack .tubebtn').forEach(b => { LAB.tube(b.querySelector('canvas'), b.dataset.c, S.tested[b.dataset.c] ? 'done' : ''); b.onclick = () => { LAB.sfx('click'); S.pick = b.dataset.c; save(); render(); }; });
  drawPlate();
  $('#rand').onclick = () => { const left = CODES.filter(c => !S.tested[c]); S.pick = left[Math.random()*left.length|0]; save(); render(); toast(`Sampel ${S.pick} terpilih secara acak.`); };
  $('#testB').onclick = () => { if (!S.pick || busy) return; busy = true; $('#testB').disabled = true; $('#rand').disabled = true; $$('#rack .tubebtn').forEach(b => b.disabled = true);
    S.cur = { code:S.pick, filled:[0,0,0,0], drops:[0,0,0,0], serum:[0,0,0,0], stir:[0,0,0,0], obs:[0,0,0,0], rec:[null,null,null,null] };
    for (let i = 0; i < 4; i++) setTimeout(() => { fallDrop(i, 'radial-gradient(circle at 35% 30%,#d33a43,#8a0f17)'); LAB.sfx('drop'); S.cur.filled[i] = 1; animate(i, 'blood', 450, 280); }, i * 420);
    setTimeout(() => { busy = false; save(); go('S3a'); toast(`Sampel ${S.cur.code} dikunci. Darah sudah diteteskan ke 4 sumur.`); }, 4 * 420 + 900);
  };
}

/* ---------- S3a: seret pipet bertangan, lalu tekan bulb untuk meneteskan (2 tetes) ---------- */
let pending = null, selBottle = null, busy = false;
VIEWS.S3a = () => `${ribbon()}<div class="grid-lab">
  <div class="stack"><div class="bench" id="bench">${benchBg()}
    <div class="bottles">${[0,1,2,3].map(i => `<button class="bottle ${S.cur.serum[i]?'used':''}" data-b="${i}" aria-label="Botol serum ${WELL_NAME[i]}"><canvas></canvas></button>`).join('')}</div>
    ${plateHTML('', true)}</div></div>
  <div class="stack">
    <div class="task">👉 Seret pipet dari botol serum ke sumur yang labelnya sama. Setelah pipet di atas sumur, <b>ketuk pipet</b> untuk menekan bulbnya: satu ketukan = satu tetes.</div>
    <div class="panel"><h3>Sampel ${S.cur.code} · status sumur</h3>${[0,1,2,3].map(i => `<div class="row" style="justify-content:space-between;margin:4px 0"><b>${WELL_NAME[i]}</b><span data-chip="${i}" class="chip ${S.cur.serum[i]?'ok':S.cur.drops[i]?'run':''}">${S.cur.serum[i]?'✓ 2 tetes':S.cur.drops[i]?S.cur.drops[i]+'/2 tetes':'Belum'}</span></div>`).join('')}
      <p class="note" style="margin-top:6px">Dosis dikunci 2 tetes per sumur. Warna reagen monoklonal: Anti-A biru, Anti-B kuning, Anti-AB dan Anti-D bening. Pipet kembali ke botolnya sendiri agar serum tidak tercampur.</p></div></div></div>`;
function placeHand(w){
  pending = { w }; $('#pw .handpos')?.remove();
  const h = document.createElement('canvas'); h.className = 'handpos'; h.setAttribute('role', 'button'); h.setAttribute('tabindex', '0'); h.setAttribute('aria-label', `Tekan pipet ${WELL_NAME[w]} untuk meneteskan`);
  h.style.left = ((w+.5)*25) + '%'; h.style.top = (LAB.WELL_Y*100 - 4) + '%'; $('#pw').appendChild(h); LAB.hand(h, w, 0);
  const tip = document.createElement('span'); tip.className = 'squeeze-tip'; tip.id = 'sqTip'; tip.style.left = ((w+.5)*25) + '%'; tip.style.transform = w === 0 ? 'translateX(-12%)' : w === 3 ? 'translateX(-88%)' : 'translateX(-50%)'; tip.textContent = `Ketuk pipet · ${S.cur.drops[w]}/2 tetes`; $('#pw').appendChild(tip);
  h.addEventListener('pointerdown', e => { e.preventDefault(); squeeze(); });
  h.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter'){ e.preventDefault(); squeeze(); } });
  $$('.bottle').forEach(b => LAB.bottle(b.querySelector('canvas'), +b.dataset.b, +b.dataset.b === w));
  h.focus({ preventScroll:true });
}
function squeeze(){
  if (!pending) return; const w = pending.w, h = $('#pw .handpos');
  if (S.cur.drops[w] + (pending.inFlight || 0) >= 2) return toast('Dosis dikunci 2 tetes. Tetes berlebih tidak diperlukan.', 'warn');
  pending.inFlight = (pending.inFlight || 0) + 1;
  let k = 0; const sq = () => { k++; LAB.hand(h, w, k < 4 ? k / 4 : (8 - k) / 4); if (k < 8) requestAnimationFrame(sq); }; sq();
  setTimeout(() => { if (!pending) return; pending.inFlight--; fallDrop(w, LAB.SERUM[w].liq); LAB.sfx('drop'); S.cur.drops[w] = Math.min(2, S.cur.drops[w] + 1); animate(w, 'drop', 520, 260); $('#sqTip') && ($('#sqTip').textContent = `Ketuk pipet · ${S.cur.drops[w]}/2 tetes`);
    if (S.cur.drops[w] >= 2){ S.cur.serum[w] = 1; save(); pending.done = true; setTimeout(() => { pending = null; toast(`✓ 2 tetes serum ${WELL_NAME[w]} masuk. Pipet dikembalikan ke botolnya.`); LAB.sfx('ok'); refreshS3a(); }, 900); } else save(); }, 140);
}
function refreshS3a(){
  if (S.step !== 'S3a' || !$('#pw')) return;
  $('#pw .handpos')?.remove(); $('#sqTip')?.remove();
  $$('.bottle').forEach(b => { const i = +b.dataset.b; LAB.bottle(b.querySelector('canvas'), i, false); b.classList.toggle('used', !!S.cur.serum[i]); b.classList.remove('sel'); });
  $$('.hot').forEach(h => { h.classList.remove('selw'); const i = +h.dataset.w; if (S.cur.serum[i] && !h.querySelector('.ok')) h.insertAdjacentHTML('beforeend', '<span class="ok">✓</span>'); });
  $$('[data-chip]').forEach(c => { const i = +c.dataset.chip; c.className = 'chip ' + (S.cur.serum[i] ? 'ok' : S.cur.drops[i] ? 'run' : ''); c.textContent = S.cur.serum[i] ? '✓ 2 tetes' : S.cur.drops[i] ? S.cur.drops[i] + '/2 tetes' : 'Belum'; });
  selBottle = null; updateNav();
}
function bindS3a(){
  pending = null; selBottle = null; drawBench();
  $$('.bottle').forEach(b => LAB.bottle(b.querySelector('canvas'), +b.dataset.b, false));
  drawPlate(); markWells('serum');
  $$('.bottle').forEach(b => b.addEventListener('pointerdown', e => {
    const i = +b.dataset.b; if (S.cur.serum[i]) return toast(`Serum ${WELL_NAME[i]} sudah diteteskan.`, 'warn');
    if (pending && !pending.done) return toast('Selesaikan tetesan pada sumur yang sedang dikerjakan dulu.', 'warn');
    if (pending && pending.done) return;
    dragGhost(e, () => { const g = document.createElement('canvas'); g.className = 'ghost hand'; LAB.bottle(b.querySelector('canvas'), i, true); requestAnimationFrame(() => LAB.hand(g, i, 0)); return g; },
      ev => { const o = hitWell(ev.clientX, ev.clientY); $$('.hot').forEach(h => h.classList.toggle('target', +h.dataset.w === o)); },
      (ev, click) => { $$('.hot').forEach(h => h.classList.remove('target'));
        if (click){ selBottle = i; LAB.sfx('click'); $$('.bottle').forEach(x => x.classList.toggle('sel', +x.dataset.b === i)); toast(`Pipet ${WELL_NAME[i]} diambil. Ketuk sumur tujuan.`); return true; }
        const w = hitWell(ev.clientX, ev.clientY); const ok = w !== null && tryWell(i, w); if (!ok) LAB.bottle(b.querySelector('canvas'), i, false); return ok; }, b);
  }));
  $$('.hot').forEach(h => h.onclick = () => { if (pending && pending.done) return; if (pending) return squeeze(); if (selBottle === null) return toast('Ambil pipet dari botol serum dulu (seret atau ketuk botolnya).', 'warn'); tryWell(selBottle, +h.dataset.w); });
}
function tryWell(b, w){
  if (S.cur.serum[w]){ toast(`Sumur ${WELL_NAME[w]} sudah berisi serum.`, 'warn'); return false; }
  if (b !== w){ LAB.sfx('bad'); toast('✗ Label serum tidak sesuai dengan sumur uji!', 'bad'); return false; }
  placeHand(w); LAB.sfx('click'); toast(`Pipet ${WELL_NAME[w]} di atas sumurnya. Ketuk pipet untuk meneteskan.`); return true;
}

/* ---------- S3b: batang pengaduk sekali pakai + gerakan melingkar 3 detik ---------- */
let stirW = null, stirAcc = 0;
VIEWS.S3b = () => `${ribbon()}<div class="grid-lab">
  <div class="stack"><div class="bench">${benchBg()}
    <div class="tools-row"><button class="cupbtn" id="cup" aria-label="Wadah batang pengaduk bersih"><canvas></canvas><span>Batang pengaduk bersih</span></button><div class="binbox" id="bin"><canvas></canvas><span>Limbah</span></div></div>
    ${plateHTML([0,1,2,3].map(i => `<div class="ring" id="ring${i}" style="left:${(i+.5)*25}%;top:${LAB.WELL_Y*100 - 31}%;--p:${S.cur.stir[i]?100:0}"><span>${S.cur.stir[i]?'3,0':'0,0'}</span></div>`).join(''), true)}</div></div>
  <div class="stack">
    <div class="task">👉 Seret satu <b>batang pengaduk bersih</b> ke sumur, lalu <b>aduk dengan gerakan melingkar</b> di dalam sumur minimal 3 detik. Pakai batang baru untuk tiap sumur.</div>
    <div class="panel"><h3>Sampel ${S.cur.code} · pengadukan</h3>${[0,1,2,3].map(i => `<div class="row" style="justify-content:space-between;margin:4px 0"><b>${WELL_NAME[i]}</b><span data-schip="${i}" class="chip ${S.cur.stir[i]?'ok':i===stirW?'run':''}">${S.cur.stir[i]?'✓ Teraduk':i===stirW?'Batang siap':'Belum'}</span></div>`).join('')}
      <p class="note" style="margin-top:6px">Batang pengaduk dipakai sekali lalu dibuang, agar serum dari satu sumur tidak terbawa ke sumur lain. Waktu reaksi 2 menit dipercepat.</p>
      <div class="row" style="margin-top:10px"><button class="btn dark" id="holdB">✋ Aduk otomatis (tahan 3 detik)</button></div></div></div></div>`;
function insertStick(w){
  stirW = w; stirAcc = 0; $('#pw .stickin')?.remove();
  const s = document.createElement('canvas'); s.className = 'stickin'; s.id = 'stickIn'; s.style.left = ((w+.5)*25) + '%'; s.style.top = (LAB.WELL_Y*100) + '%'; $('#pw').appendChild(s); LAB.stick(s);
  $$('.hot').forEach(h => h.classList.toggle('selw', +h.dataset.w === w)); LAB.sfx('click'); refreshS3b();
  toast(`Batang pengaduk di sumur ${WELL_NAME[w]}. Aduk melingkar di dalam sumur.`);
}
function setRing(i, ms){ const r = $('#ring' + i); if (!r) return; r.style.setProperty('--p', Math.min(100, ms/30)); r.querySelector('span').textContent = (Math.min(3000, ms)/1000).toFixed(1).replace('.', ','); }
function stirDone(w){
  S.cur.stir[w] = 1; delete stirProg[w]; save(); LAB.sfx('ok'); animate(w, 'react', 2200);
  const s = $('#stickIn'), bin = $('#bin'); if (s && bin){ const br = bin.getBoundingClientRect(), pr = $('#pw').getBoundingClientRect(); s.style.transition = 'left .6s ease, top .6s ease, opacity .6s'; s.style.left = ((br.left + br.width/2 - pr.left) / pr.width * 100) + '%'; s.style.top = ((br.top - pr.top) / pr.height * 100) + '%'; s.style.opacity = '.2'; }
  if (s) s.removeAttribute('id');
  stirW = null; toast(`✓ ${WELL_NAME[w]} teraduk. Batang dibuang ke limbah. Perhatikan reaksi di sumur.`);
  setTimeout(() => { s && s.remove(); }, 700); refreshS3b();
}
function refreshS3b(){
  if (S.step !== 'S3b' || !$('#pw')) return;
  LAB.cup($('#cup canvas'), 4 - S.cur.stir.filter(Boolean).length + 1);
  $$('.hot').forEach(h => { const i = +h.dataset.w; h.classList.toggle('selw', i === stirW); if (S.cur.stir[i] && !h.querySelector('.ok')) h.insertAdjacentHTML('beforeend', '<span class="ok">✓</span>'); });
  $$('[data-schip]').forEach(c => { const i = +c.dataset.schip; c.className = 'chip ' + (S.cur.stir[i] ? 'ok' : i === stirW ? 'run' : ''); c.textContent = S.cur.stir[i] ? '✓ Teraduk' : i === stirW ? 'Batang siap' : 'Belum'; });
  updateNav();
}
function bindS3b(){
  drawBench(); LAB.cup($('#cup canvas'), 4 - S.cur.stir.filter(Boolean).length + 1); LAB.bin($('#bin canvas'));
  drawPlate(); markWells('stir');
  if (stirW !== null && !S.cur.stir[stirW]) insertStick(stirW);
  // seret batang dari wadah
  $('#cup').addEventListener('pointerdown', e => dragGhost(e, () => { const g = document.createElement('canvas'); g.className = 'ghost stickghost'; requestAnimationFrame(() => LAB.stick(g)); return g; },
    ev => { const o = hitWell(ev.clientX, ev.clientY); $$('.hot').forEach(h => h.classList.toggle('target', +h.dataset.w === o)); },
    (ev, click) => { $$('.hot').forEach(h => h.classList.remove('target'));
      const w = click ? S.cur.stir.findIndex(v => !v) : hitWell(ev.clientX, ev.clientY);
      if (w === null || w < 0) return false;
      if (S.cur.stir[w]){ toast(`Sumur ${WELL_NAME[w]} sudah diaduk.`, 'warn'); return false; }
      if (stirW !== null && stirW !== w){ toast('Selesaikan dulu sumur yang batangnya sudah terpasang.', 'warn'); return false; }
      insertStick(w); return true; }, $('#cup')));
  // gerakan melingkar di dalam sumur
  const pw = $('#pw'); let last = null, lastT = 0, active = false, soundT = 0;
  pw.addEventListener('pointerdown', e => {
    if (stirW === null) return; const c = wellCenter(stirW); if (Math.hypot(e.clientX - c.x, e.clientY - c.y) > c.r * 1.3) return;
    e.preventDefault(); pw.setPointerCapture?.(e.pointerId); active = true; last = { x:e.clientX, y:e.clientY }; lastT = performance.now(); stirProg[stirW] = 0; });
  pw.addEventListener('pointermove', e => {
    if (!active || stirW === null) return; const c = wellCenter(stirW), now = performance.now(), dt = Math.min(80, now - lastT);
    const moved = Math.hypot(e.clientX - last.x, e.clientY - last.y); last = { x:e.clientX, y:e.clientY }; lastT = now;
    const dx = e.clientX - c.x, dy = e.clientY - c.y, d = Math.min(c.r * .7, Math.hypot(dx, dy)), a = Math.atan2(dy, dx);
    const s = $('#stickIn'); if (s){ const pr = pw.getBoundingClientRect(); s.style.left = ((c.x + Math.cos(a) * d - pr.left) / pr.width * 100) + '%'; s.style.top = ((c.y + Math.sin(a) * d - pr.top) / pr.height * 100) + '%'; }
    if (moved > 1.5){ stirAcc += dt; if (now - soundT > 140){ soundT = now; LAB.sfx('stir'); } }
    stirProg[stirW] = Math.min(1, stirAcc / 3000); setRing(stirW, stirAcc); drawPlate();
    if (stirAcc >= 3000){ active = false; stirDone(stirW); } });
  const end = () => { if (!active) return; active = false; if (stirW !== null && stirAcc < 3000){ stirAcc = 0; delete stirProg[stirW]; setRing(stirW, 0); drawPlate(); LAB.sfx('bad'); toast('Aduk minimal 3 detik agar campuran homogen!', 'bad'); } };
  pw.addEventListener('pointerup', end); pw.addEventListener('pointercancel', end);
  // tombol tahan (alternatif aksesibel)
  const btn = $('#holdB'); let t0 = 0, raf = 0, held = false;
  const tick = now => { if (!held) return; stirAcc = now - t0; stirProg[stirW] = Math.min(1, stirAcc / 3000); setRing(stirW, stirAcc); drawPlate(); if (now - (tick.s || 0) > 160){ tick.s = now; LAB.sfx('stir'); } if (stirAcc >= 3000){ held = false; btn.classList.remove('held'); stirDone(stirW); return; } raf = requestAnimationFrame(tick); };
  const start = e => { e && e.preventDefault(); if (held) return; if (stirW === null){ const w = S.cur.stir.findIndex(v => !v); if (w < 0) return; insertStick(w); } held = true; btn.classList.add('held'); t0 = performance.now(); raf = requestAnimationFrame(tick); };
  const stop = () => { if (!held) return; held = false; cancelAnimationFrame(raf); btn.classList.remove('held'); stirAcc = 0; delete stirProg[stirW]; setRing(stirW, 0); drawPlate(); LAB.sfx('bad'); toast('Aduk minimal 3 detik agar campuran homogen!', 'bad'); };
  btn.addEventListener('pointerdown', start); ['pointerup','pointerleave','pointercancel'].forEach(ev => btn.addEventListener(ev, stop));
  btn.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e); });
  btn.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') stop(); });
  btn.addEventListener('contextmenu', e => e.preventDefault());
}

/* ---------- S3c: mikroskop dengan pemutar fokus ---------- */
VIEWS.S3c = () => `${ribbon()}<div class="grid-lab">
  <div class="stack"><div class="bench">${benchBg()}${plateHTML([0,1,2,3].map(i => `<button class="micon ${S.cur.obs[i]?'done':''}" data-m="${i}" style="left:${(i+.5)*25}%;top:${LAB.WELL_Y*100 - 36}%" aria-label="Amati sumur ${WELL_NAME[i]} dengan mikroskop">${MIC}</button>`).join(''))}</div>
    <p class="note" style="background:rgba(255,255,255,.85);border-radius:8px;padding:8px 10px">Gumpalan (aglutinasi) pada sumur sudah tampak dengan mata telanjang. Mikroskop 400× dipakai untuk memastikan reaksi, terutama bila gumpalannya halus.</p></div>
  <div class="stack">
    <div class="task">👉 Ketuk ikon mikroskop di atas tiap sumur, lalu putar pemutar fokus sampai eritrosit tampak tajam.</div>
    <div class="panel"><h3>Sampel ${S.cur.code} · pengamatan</h3>${[0,1,2,3].map(i => `<div class="row" style="justify-content:space-between;margin:4px 0"><b>${WELL_NAME[i]}</b><span class="chip ${S.cur.obs[i]?'ok':''}">${S.cur.obs[i]?'Terobservasi':'Belum'}</span></div>`).join('')}</div></div></div>`;
function microscope(code, i, after, preFocused){
  const pos = KEY[code][0][i], TARGET = 62;
  openModal(`<div class="mgrid"><div><div class="eye"><canvas id="fieldCv"></canvas></div>
      <div class="reactbar" aria-hidden="true"><i id="reactFill"></i></div><p class="note" id="reactTxt" style="color:#8ea3b3;text-align:center;margin-top:4px">Eritrosit bergerak acak di dalam campuran…</p>
      <label class="lbl" for="focusR" style="color:#8ea3b3">Pemutar halus (fokus)</label><input type="range" id="focusR" min="0" max="100" value="${preFocused?TARGET:28}" class="focus">
      <label class="lbl" for="lightR" style="color:#8ea3b3">Intensitas cahaya</label><input type="range" id="lightR" min="20" max="100" value="70" class="focus">
      <div class="row" style="margin-top:8px"><button class="btn dark" id="replayB">↺ Ulangi animasi</button></div></div>
    <div><h3>Sumur ${WELL_NAME[i]} · 400×</h3><span class="chip" id="obsChip">Belum fokus</span>
      <div id="obsText"><p>Gambar masih buram. Putar pemutar halus perlahan sampai tepi eritrosit tampak tajam, lalu amati gerakan sel sampai reaksinya selesai.</p></div></div></div>`,
    () => {
      const cv = $('#fieldCv'), fr = $('#focusR'), lr = $('#lightR'); let doneOnce = false, poll = 0;
      const startField = () => { if (stopField) stopField(); stopField = LAB.field(cv, pos ? 'agg' : 'homo'); };
      startField();
      const upd = () => {
        if (!cv.isConnected){ clearInterval(poll); return; }
        const b = Math.abs(+fr.value - TARGET) * .28, L = +lr.value / 100, pr = stopField && stopField.progress ? stopField.progress() : 1;
        cv.style.filter = `blur(${b.toFixed(1)}px) brightness(${(.45 + L * .75).toFixed(2)})`;
        $('#reactFill').style.width = Math.round(pr * 100) + '%';
        $('#reactTxt').textContent = pr < 1 ? (pos ? (pr < .05 ? 'Eritrosit bergerak acak di dalam campuran…' : 'Eritrosit mulai saling mendekat dan melekat…') : 'Eritrosit bergerak acak dan tetap menyebar…') : (pos ? 'Reaksi selesai: eritrosit menggumpal.' : 'Reaksi selesai: eritrosit tetap tersebar merata.');
        const focused = b < 1.1;
        if (focused && pr >= 1){
          $('#obsChip').className = 'chip ok'; $('#obsChip').textContent = 'Terobservasi';
          $('#obsText').innerHTML = `<p>${pos ? `Mula-mula eritrosit bergerak acak, lalu saling mendekat dan melekat hingga membentuk gumpalan besar dengan ruang plasma kosong di antaranya. Antibodi ${WELL_NAME[i]} dalam serum mengikat antigen ${WELL_ANTIGEN[i]} pada permukaan beberapa eritrosit sekaligus, sehingga sel-sel terhubung satu sama lain (sebaran tidak homogen).` : `Eritrosit terus bergerak acak dan tetap tersebar merata tanpa saling melekat. Tidak ada antigen ${WELL_ANTIGEN[i]} pada eritrosit yang dapat diikat oleh antibodi ${WELL_NAME[i]}, sehingga campuran tetap homogen.`}</p>
            <span class="verdict ${pos?'p':'m'}">${pos ? 'Tampak: menggumpal (aglutinasi +)' : 'Tampak: tersebar merata (homogen, −)'}</span>
            <p class="note" style="color:#8ea3b3">Sampel ${code}. Eritrosit berdiameter ± 7–8 µm; bagian tengahnya lebih pucat karena bentuknya bikonkaf. Catat hasilnya di tabel pengamatan (S4).</p>`;
          if (!doneOnce){ doneOnce = true; LAB.sfx('ok'); after && after(); }
        } else if (!doneOnce){
          $('#obsChip').className = 'chip'; $('#obsChip').textContent = !focused ? (b < 3 ? 'Hampir tajam' : 'Belum fokus') : 'Reaksi berlangsung';
          $('#obsText').innerHTML = focused ? '<p>Gambar sudah tajam. Perhatikan gerakan eritrosit sampai bilah reaksi penuh.</p>' : '<p>Gambar masih buram. Putar pemutar halus perlahan sampai tepi eritrosit tampak tajam, lalu amati gerakan sel sampai reaksinya selesai.</p>';
        }
      };
      fr.oninput = upd; lr.oninput = upd; $('#replayB').onclick = () => { LAB.sfx('click'); startField(); upd(); };
      poll = setInterval(upd, 150); upd();
    });
}
function bindS3c(){
  drawBench(); drawPlate();
  $$('.micon').forEach(m => m.onclick = () => { const i = +m.dataset.m;
    if (!S.cur.stir[i]){ m.classList.remove('blink'); void m.offsetWidth; m.classList.add('blink'); LAB.sfx('bad'); return toast('Aduk campuran darah dan serum terlebih dahulu!', 'bad'); }
    LAB.sfx('click'); microscope(S.cur.code, i, () => { S.cur.obs[i] = 1; save(); }); });
}

/* ---------- S4: pencatatan data ---------- */
VIEWS.S4 = () => { const c = S.cur;
  return `${ribbon()}<div class="grid-lab">
  <div class="panel"><h3>Tabel pengamatan 8 sampel × 4 sumur</h3><div class="tbl"><table class="dt"><tr><th>Sampel</th>${WELL_NAME.map(w => `<th>${w}</th>`).join('')}<th>Status</th></tr>
    ${CODES.map(code => { const rec = S.tested[code]; const isCur = c && c.code === code;
      return `<tr class="${isCur?'cur':''}"><td>${code}</td>${[0,1,2,3].map(i => rec ? `<td><span class="pm ${rec[i]?'p':'m'}">${rec[i]?'+':'−'}</span></td>` : isCur ? `<td><span class="tog" data-i="${i}"><button class="p ${c.rec[i]===1?'on':''}" data-v="1" aria-label="${WELL_NAME[i]} menggumpal">+</button><button class="m ${c.rec[i]===0?'on':''}" data-v="0" aria-label="${WELL_NAME[i]} rata">−</button></span></td>` : `<td><span class="pm e">?</span></td>`).join('')}
        <td><span class="chip ${rec?'ok':isCur?'run':''}">${rec?'Tersimpan':isCur?'Diuji':'Belum'}</span></td></tr>`; }).join('')}</table></div>
    <p class="note" style="margin-top:6px">+ = menggumpal (aglutinasi), − = rata (homogen).</p></div>
  <div class="stack">${c ? `<div class="task">👉 Isi hasil keempat sumur sampel ${c.code}, lalu tekan Simpan data.</div>
    <div class="panel dark"><h3>Buka ulang mikroskop</h3><div class="row">${[0,1,2,3].map(i => `<button class="btn dark" data-re="${i}">🔬 ${WELL_NAME[i]}</button>`).join('')}</div>
      <div class="row" style="margin-top:12px"><button class="btn green" id="saveB" ${c.rec.some(v => v===null)?'disabled':''}>Simpan data</button></div></div>`
    : `<div class="task ${nTested()===8?'ok':''}">${nTested()===8?'✓ Data 8 sampel lengkap. Tekan Lanjut ke identifikasi (S5).':'Data tersimpan. Kembali ke rak sampel untuk menguji sampel berikutnya.'}</div>`}
    <div class="panel"><h3>Kemajuan</h3><p><b>${nTested()}</b> dari 8 sampel tercatat.</p></div></div></div>`; };
function bindS4(){
  $$('.tog').forEach(t => t.querySelectorAll('button').forEach(b => b.onclick = () => { S.cur.rec[+t.dataset.i] = +b.dataset.v; save(); render(); }));
  $$('[data-re]').forEach(b => b.onclick = () => microscope(S.cur.code, +b.dataset.re, null, true));
  const sb = $('#saveB'); if (sb) sb.onclick = () => { S.tested[S.cur.code] = S.cur.rec.slice(); const done = S.cur.code; S.cur = null; S.pick = null; save();
    if (nTested() < 8){ go('S2'); toast(`Data ${done} tersimpan. Pilih sampel berikutnya.`); } else { toast('Data 8 sampel lengkap!'); render(); } };
}

/* ---------- S5: identifikasi & validasi ---------- */
VIEWS.S5 = () => `${ribbon()}<div class="grid-lab">
  <div class="panel"><h3>Ringkasan &amp; identifikasi golongan darah</h3><div class="tbl"><table class="dt"><tr><th>Sampel</th><th>A</th><th>B</th><th>AB</th><th>D</th><th>ABO</th><th>Rhesus</th><th></th></tr>
    ${CODES.map(code => { const rec = S.tested[code] || [0,0,0,0], id = S.ident[code] || {}, v = S.valid[code];
      return `<tr class="${v===true?'good':v===false?'bad':''}"><td>${code}</td>${rec.map(r => `<td><span class="pm ${r?'p':'m'}">${r?'+':'−'}</span></td>`).join('')}
        <td><select class="sm" data-k="abo" data-c="${code}" ${v===true?'disabled':''} aria-label="Golongan ABO ${code}"><option value="">pilih</option>${['A','B','AB','O'].map(o => `<option ${id.abo===o?'selected':''}>${o}</option>`).join('')}</select></td>
        <td><select class="sm" data-k="rh" data-c="${code}" ${v===true?'disabled':''} aria-label="Rhesus ${code}"><option value="">pilih</option>${['Rh+','Rh−'].map(o => `<option ${id.rh===o?'selected':''}>${o}</option>`).join('')}</select></td>
        <td>${v===true?'✓':v===false?'⚠':''}</td></tr>`; }).join('')}</table></div></div>
  <div class="stack"><div class="panel" style="background:var(--warnbg);border-color:#e8c76a"><h3 style="color:#8a5a00">Petunjuk</h3><div id="hints">${hintsHTML()}</div></div>
    <div class="panel dark"><h3>Validasi</h3><p>${CODES.filter(c => S.valid[c]===true).length} benar · ${CODES.filter(c => S.valid[c]===false).length} perlu diperbaiki</p>
      <div class="row" style="margin-top:10px"><button class="btn green" id="valB">Validasi identifikasi</button></div></div></div></div>`;
function hintsHTML(){
  const bad = CODES.filter(c => S.valid[c] === false);
  if (!bad.length) return CODES.every(c => S.valid[c]) ? '<p>✓ Semua identifikasi benar. Kartu identitas digital sudah terbit.</p>' : '<p>Pilih golongan ABO dan Rhesus tiap sampel berdasarkan pola gumpalan, lalu tekan Validasi.</p>';
  return bad.slice(0, 3).map(c => { const k = KEY[c], id = S.ident[c] || {}, rec = S.tested[c] || [], msgs = [];
    if (rec.some((r, i) => r !== k[0][i])) msgs.push('Catatan pengamatanmu untuk sampel ini berbeda dengan hasil reaksi. Periksa ulang lewat mikroskop di S4.');
    if (id.abo !== k[1]) msgs.push('Sumur Anti-A menunjukkan ada atau tidaknya antigen A, sumur Anti-B menunjukkan antigen B. Golongan ABO dinamai menurut antigen yang dimiliki eritrosit; tidak punya keduanya berarti golongan O.');
    if (id.rh !== k[2]) msgs.push('Rhesus ditentukan dari sumur Anti-D: eritrosit yang memiliki antigen D akan menggumpal dengan Anti-D.');
    return `<p style="margin-bottom:8px"><b>${c}:</b> ${msgs.join(' ')}</p>`; }).join('');
}
function bindS5(){
  $$('select[data-k]').forEach(s => s.onchange = () => { const c = s.dataset.c; S.ident[c] = Object.assign(S.ident[c] || {}, { [s.dataset.k]: s.value }); if (S.valid[c] === false) delete S.valid[c]; save(); });
  $('#valB').onclick = () => {
    const missing = CODES.filter(c => !S.ident[c] || !S.ident[c].abo || !S.ident[c].rh);
    if (missing.length) return toast(`Lengkapi pilihan untuk: ${missing.join(', ')}.`, 'warn');
    S.valTries++; CODES.forEach(c => { S.valid[c] = S.ident[c].abo === KEY[c][1] && S.ident[c].rh === KEY[c][2]; });
    const ok = CODES.filter(c => S.valid[c]).length; if (S.firstValid === null) S.firstValid = ok; save(); render();
    toast(ok === 8 ? '✓ Kedelapan identifikasi benar! Kartu identitas digital terbit.' : `${ok} dari 8 benar. Perbaiki yang ditandai kuning.`, ok === 8 ? '' : 'warn');
  };
}

/* ---------- S6: analisis HOTS ---------- */
const HOTS = {
  1: { tab:'Silsilah ayah', title:'Soal HOTS 1 · Prediksi silsilah genetik ayah',
    stem:'Seorang ibu bergolongan darah <b>O Rh−</b> (seperti sampel P08) memiliki anak pertama bergolongan <b>B Rh+</b> (seperti P03). Tentukan kemungkinan fenotipe dan genotipe ayah, lalu jelaskan laki-laki mana yang tidak mungkin menjadi ayah kandungnya.',
    pedi:true,
    pg:{ q:'Kemungkinan fenotipe ayah kandung adalah…', opts:['A Rh+ atau O Rh+','B Rh+ atau AB Rh+','B Rh− atau AB Rh−','Semua golongan darah mungkin'], ans:1 },
    kw:[ ['Alel i dan r dari ibu', /(ii\s*rr|alel\s*i\b|\bi\s*(dan|&|,)\s*r\b|\bi\s*r\b|dari\s*ibu)/i],
         ['Alel Iᴮ dari ayah', /(i\s*\^?\s*b\b|iᴮ|alel\s*b\b|\bib\b)/i],
         ['Alel R (Rh+) dari ayah', /(\bR\b|\bRR\b|\bRr\b|[Rr]h\s*\+|[Rr]h\s*positif|dominan)/],
         ['Ayah B Rh+ atau AB Rh+', /(\bab\b|golongan\s*b\b|\bb\s*rh)/i],
         ['Eliminasi O, A, atau Rh−', /(tidak\s*mungkin|bukan|mustahil)/i] ],
    fb:'Anak menerima alel i dan r dari ibu O Rh− (ii rr). Karena anak bergolongan B Rh+ (Iᴮi Rr), alel Iᴮ dan R pasti berasal dari ayah. Ayah mungkin B Rh+ (IᴮIᴮ/Iᴮi, RR/Rr) atau AB Rh+ (IᴬIᴮ, RR/Rr). Laki-laki bergolongan O (ii), A (IᴬIᴬ/Iᴬi), atau Rh− (rr) tidak mungkin menjadi ayah kandungnya.' },
  2: { tab:'Eritroblastosis fetalis', title:'Soal HOTS 2 · Inkompatibilitas Rhesus (eritroblastosis fetalis)',
    stem:'Seorang ibu <b>A Rh−</b> (seperti P02) menikah dengan ayah <b>B Rh+ homozigot untuk Rhesus (RR)</b>. Kehamilan pertama (janin AB Rh+) lahir sehat, tetapi pada kehamilan kedua (janin AB Rh+) terjadi hemolisis pada janin. Jelaskan mekanismenya dan cara pencegahannya.',
    pg:{ q:'Penyebab hemolisis pada kehamilan kedua adalah…', opts:['Antibodi Anti-A dari janin menyerang eritrosit ibu','Anti-D (IgG) ibu yang terbentuk setelah persalinan pertama melintasi plasenta dan menghancurkan eritrosit janin Rh+','Antigen D ibu masuk ke tubuh janin','Ibu kekurangan zat besi selama kehamilan'], ans:1 },
    kw:[ ['Sensitisasi saat persalinan pertama', /(persalinan|melahirkan|kelahiran)\s*(pertama|ke-?1|i\b)|sensitisasi/i],
         ['Antibodi Anti-D (IgG)', /anti\s*-?\s*d|igg/i],
         ['Melintasi plasenta', /plasenta/i],
         ['Hemolisis eritrosit janin Rh+', /(hemolisis|menghancurkan|merusak|memecah|eritroblastosis)/i],
         ['Pencegahan dengan RhoGAM (imunoglobulin anti-D)', /(rhogam|imunoglobulin|suntik)/i] ],
    fb:'Saat persalinan pertama, eritrosit janin Rh+ masuk ke peredaran darah ibu Rh− sehingga ibu tersensitisasi dan membentuk Anti-D. Anti-D jenis IgG dapat melintasi plasenta; pada kehamilan kedua dengan janin Rh+, antibodi ini menghancurkan eritrosit janin (hemolisis/eritroblastosis fetalis). Pencegahan: ibu Rh− diberi imunoglobulin anti-D (RhoGAM) sekitar minggu ke-28 kehamilan dan dalam 72 jam setelah melahirkan bayi Rh+, agar eritrosit janin dibersihkan sebelum sistem imun ibu membentuk Anti-D sendiri.' },
  3: { tab:'Transfusi darurat', title:'Soal HOTS 3 · Transfusi darah darurat',
    stem:'Resipien bergolongan <b>AB Rh−</b> (seperti P06) membutuhkan 500 mL sel darah merah pekat (PRBC). Stok AB Rh− habis. Tersedia donor P02 (A Rh−), P04 (B Rh−), P07 (O Rh+), dan P08 (O Rh−). Tentukan donor yang aman dan jelaskan mengapa P07 tidak dipilih.',
    pg:{ q:'Donor yang tidak boleh dipilih beserta alasannya adalah…', opts:['P02, karena antigen A akan diserang Anti-A resipien','P08, karena golongan O tidak boleh diberikan ke AB','P07, karena antigen D-nya dapat memicu pembentukan Anti-D (sensitisasi) pada resipien Rh−','P04, karena antigen B akan diserang Anti-B resipien'], ans:2 },
    kw:[ ['Resipien AB tidak memiliki Anti-A dan Anti-B', /(tidak\s*(punya|memiliki|mempunyai)\s*(antibodi|anti\s*-?\s*a|aglutinin)|resipien\s*universal)/i],
         ['Donor aman: P02, P04, P08 (Rh−)', /(p0?2|p0?4|p0?8)/i],
         ['P07 memiliki antigen D', /antigen\s*d|rh\s*\+|rhesus\s*positif/i],
         ['Sensitisasi / pembentukan Anti-D', /(sensitisasi|membentuk\s*anti|pembentukan\s*anti|anti\s*-?\s*d)/i],
         ['Bahaya pada transfusi atau kehamilan berikutnya', /(berikutnya|selanjutnya|kedua|kehamilan|ulang)/i] ],
    fb:'Resipien AB Rh− memiliki antigen A dan B tetapi tidak memiliki Anti-A maupun Anti-B, sehingga sel darah merah golongan A, B, atau O aman dari sisi ABO. Karena resipien Rh−, donor harus Rh−: P02 (A Rh−), P04 (B Rh−), dan P08 (O Rh−) aman. P07 (O Rh+) tidak dipilih karena eritrositnya membawa antigen D. Resipien Rh− yang belum pernah terpapar belum memiliki Anti-D, jadi transfusi pertama ini umumnya tidak langsung menimbulkan reaksi berat; tetapi tubuhnya akan tersensitisasi dan membentuk Anti-D. Akibatnya, transfusi Rh+ berikutnya dapat memicu reaksi hemolitik, dan bila resipien perempuan, kehamilan dengan janin Rh+ berisiko eritroblastosis fetalis.' } };
VIEWS.S6 = () => { const k = S.hotsTab, H = HOTS[k], A = S.hots[k] || {}, locked = A.score != null;
  const hits = locked ? H.kw.map(([, re]) => re.test(A.essay || '')) : [];
  return `${ribbon()}<div class="tabs">${[1,2,3].map(i => `<button data-t="${i}" class="${i===k?'on':''} ${S.hots[i] && S.hots[i].score!=null?'done':''}">${i} · ${HOTS[i].tab}</button>`).join('')}</div>
  <div class="grid2"><div class="panel"><h3>${H.title}</h3><p>${H.stem}</p>
    ${H.pedi ? `<div class="pedi"><div class="m"><i>?</i>Ayah</div><b>×</b><div class="f"><i>O Rh−</i>Ibu · ii rr</div><b>→</b><div class="c"><i>B Rh+</i>Anak · Iᴮi Rr</div></div>` : ''}
    <label class="lbl">${H.pg.q}</label>${H.pg.opts.map((o, i) => `<label class="opt"><input type="radio" name="pg" value="${i}" ${A.pg==i?'checked':''} ${locked?'disabled':''}> ${o}</label>`).join('')}</div>
  <div class="stack"><div class="panel"><h3>Argumen ilmiahmu</h3><textarea id="essay" ${locked?'disabled':''} placeholder="Tuliskan jawabanmu dengan istilah genetika/imunologi yang tepat (misalnya alel Iᴬ, Iᴮ, i, R, r, antigen, antibodi)…">${A.essay || ''}</textarea>
      ${locked ? '' : '<div class="row" style="margin-top:10px"><button class="btn green" id="checkB">Periksa jawaban</button></div>'}</div>
    ${locked ? `<div class="panel dark"><div class="row" style="justify-content:space-between"><h3>Hasil analisis</h3><span class="score">${A.score}%</span></div>
      <p>Pilihan ganda: ${A.pg == H.pg.ans ? '✓ benar (40)' : '✗ belum tepat (0)'} · Esai: ${hits.filter(Boolean).length} dari ${H.kw.length} gagasan kunci (${Math.round(hits.filter(Boolean).length / H.kw.length * 60)})</p>
      <div class="kw">${H.kw.map(([n], i) => `<span class="${hits[i]?'hit':''}">${hits[i]?'✓':'○'} ${n}</span>`).join('')}</div>
      <p style="margin-top:10px"><b>Pembahasan:</b> ${H.fb}</p>
      <p class="note" style="color:#8ea3b3;margin-top:8px">Skor esai dihitung dari kata kunci, sehingga belum menilai nalar secara utuh. Guru tetap meninjau jawaban esai.</p></div>` : ''}</div></div>`; };
function bindS6(){
  $$('.tabs button').forEach(b => b.onclick = () => { S.hotsTab = +b.dataset.t; save(); render(); });
  const k = S.hotsTab, A = S.hots[k] = S.hots[k] || {};
  $$('input[name=pg]').forEach(r => r.onchange = () => { A.pg = +r.value; save(); });
  const es = $('#essay'); if (es) es.oninput = () => { A.essay = es.value; save(); };
  const cb = $('#checkB'); if (cb) cb.onclick = () => {
    if (A.pg == null) return toast('Pilih jawaban pilihan ganda dulu.', 'warn');
    if ((A.essay || '').trim().length < 30) return toast('Tulis argumenmu minimal 1–2 kalimat (± 30 karakter).', 'warn');
    const H = HOTS[k], hit = H.kw.filter(([, re]) => re.test(A.essay)).length;
    A.score = (A.pg === H.pg.ans ? 40 : 0) + Math.round(hit / H.kw.length * 60); save(); render();
    toast(A.score >= 80 ? 'Analisis sangat baik!' : 'Jawaban terkunci. Pelajari pembahasannya.', A.score >= 80 ? '' : 'warn');
    if ([1,2,3].some(i => !S.hots[i] || S.hots[i].score == null)){ const nx = [1,2,3].find(i => !S.hots[i] || S.hots[i].score == null); setTimeout(() => toast(`Lanjutkan ke soal ${nx}.`), 1600); }
  };
}

/* ---------- S7: kesimpulan ---------- */
const hotsAvg = () => Math.round([1,2,3].reduce((a, i) => a + (S.hots[i].score || 0), 0) / 3);
VIEWS.S7 = () => { const predOK = S.pred === 'A Rh+';
  return `${ribbon()}<div class="grid-lab"><div class="stack">
    <div class="panel"><h3>Kartu identitas digital 8 pasien</h3><div class="cards">${CODES.map(c => `<div class="idc"><small>${c}</small><b>${KEY[c][1]} ${KEY[c][2]}</b><small>Antigen: ${KEY[c][4]}</small><small>Antibodi: ${KEY[c][5]}</small></div>`).join('')}</div></div>
    <div class="panel dark"><h3>Prediksi S1 vs hasil praktikum</h3><p>Prediksimu: <b>${S.pred || '–'}</b>. Pola gumpal pada Anti-A, Anti-AB, dan Anti-D tetapi rata pada Anti-B dimiliki sampel <b>P01 = A Rh+</b>. ${predOK ? '<span class="chip ok">Sesuai</span>' : '<span class="chip no">Berbeda</span> Bandingkan alasan awalmu dengan bukti pengamatan.'}</p>
      <p style="margin-top:6px">Identifikasi benar pada percobaan pertama: <b>${S.firstValid ?? 0}/8</b> · Rata-rata skor HOTS: <b>${hotsAvg()}%</b></p></div></div>
  <div class="stack"><div class="panel"><h3>Refleksi</h3><textarea id="refl" placeholder="Apa yang kamu pahami tentang hubungan antigen, antibodi, dan golongan darah? Bagian mana yang masih membingungkan?">${S.refl}</textarea>
      <div class="row" style="margin-top:10px"><button class="btn dark" id="printB">🖨 Cetak / simpan PDF</button><button class="btn dark" id="dlB">📄 Unduh laporan</button><button class="btn green" id="finB">Selesai</button></div></div>
    ${S.done ? '<div class="panel" style="text-align:center"><div class="medal">Ahli Imunohematologi Muda</div><p>Selamat! Kamu menyelesaikan seluruh praktikum.</p></div>' : ''}</div></div>`; };
function reportHTML(){
  const rows = CODES.map(c => `<tr><td>${c}</td>${(S.tested[c] || []).map(v => `<td>${v ? '+' : '−'}</td>`).join('')}<td>${(S.ident[c] || {}).abo || ''} ${(S.ident[c] || {}).rh || ''}</td><td>${KEY[c][1]} ${KEY[c][2]}</td></tr>`).join('');
  return `<h1>Laporan Praktikum Virtual · Uji Golongan Darah ABO dan Rhesus</h1><p>Tanggal: ${new Date().toLocaleString('id-ID')} · Lama praktikum: ${Math.round((Date.now() - S.t0) / 60000)} menit</p>
  <h2>Prediksi awal</h2><p>${S.pred || '-'} — ${S.reason || '-'}</p>
  <h2>Data pengamatan dan identifikasi</h2><table><tr><th>Sampel</th><th>Anti-A</th><th>Anti-B</th><th>Anti-AB</th><th>Anti-D</th><th>Identifikasi siswa</th><th>Kunci</th></tr>${rows}</table>
  <p>Benar pada validasi pertama: ${S.firstValid ?? 0}/8 · Jumlah validasi: ${S.valTries}</p>
  <h2>Analisis HOTS</h2>${[1,2,3].map(i => `<p><b>${HOTS[i].title}</b> — skor ${S.hots[i].score ?? '-'}%<br>${(S.hots[i].essay || '-').replace(/</g, '&lt;')}</p>`).join('')}
  <h2>Refleksi</h2><p>${(S.refl || '-').replace(/</g, '&lt;')}</p>`;
}
function bindS7(){
  $('#refl').oninput = e => { S.refl = e.target.value; save(); };
  const AB = window.AndroidBridge && window.AndroidBridge.printPage;
  const doPrint = () => { $('#report').innerHTML = reportHTML(); if (AB){ toast('Pilih printer atau “Simpan sebagai PDF”.'); setTimeout(() => window.AndroidBridge.printPage(), 300); } else window.print(); };
  $('#printB').onclick = doPrint;
  $('#dlB').onclick = () => { if (AB) return doPrint(); const html = `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Laporan Praktikum Golongan Darah</title><style>body{font:15px/1.5 Arial,sans-serif;max-width:860px;margin:24px auto;padding:0 16px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #888;padding:6px;text-align:left}</style></head><body>${reportHTML()}</body></html>`;
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([html], { type:'text/html' })); a.download = 'Laporan-Praktikum-Golongan-Darah.html'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); toast('Laporan diunduh.'); };
  $('#finB').onclick = () => { if (S.refl.trim().length < 15) return toast('Isi refleksi singkat dulu sebelum menekan Selesai.', 'warn'); S.done = true; save(); render(); toast('🏅 Lencana “Ahli Imunohematologi Muda” diperoleh!'); };
}

/* ================= NAVIGASI ================= */
const BIND = { S1:bindS1, S2:bindS2, S3a:bindS3a, S3b:bindS3b, S3c:bindS3c, S4:bindS4, S5:bindS5, S6:bindS6, S7:bindS7 };
function guard(step){ // layar praktikum butuh sampel yang sedang diuji
  if (['S3a','S3b','S3c'].includes(step) && !S.cur) return 'S2';
  if (step === 'S4' && !S.cur && nTested() === 0) return 'S2';
  if (['S5','S6','S7'].includes(step) && nTested() < 8) return S.cur ? 'S3a' : 'S2';
  if (['S6','S7'].includes(step) && !CODES.every(c => S.valid[c])) return 'S5';
  if (step === 'S7' && [1,2,3].some(i => !S.hots[i] || S.hots[i].score == null)) return 'S6';
  return step;
}
function go(step){ $('#toast').hidden = true; clearTimeout(toastT); S.step = guard(step); save(); render(); window.scrollTo({ top:0 }); }
function canNext(){
  const c = S.cur;
  switch (S.step){
    case 'S1': return S.pred && S.reason.trim().length >= 10 ? '' : 'Isi prediksi dan alasan ilmiahmu untuk memulai.';
    case 'S2': return nTested() === 8 ? '' : 'Pilih sampel lalu tekan “Uji sampel ini”.';
    case 'S3a': return c.serum.every(Boolean) ? '' : `Teteskan serum ke ${c.serum.filter(v => !v).length} sumur lagi.`;
    case 'S3b': return c.stir.every(Boolean) ? '' : `Aduk ${c.stir.filter(v => !v).length} sumur lagi (tahan 3 detik).`;
    case 'S3c': return c.obs.every(Boolean) ? '' : `Amati ${c.obs.filter(v => !v).length} sumur lagi dengan mikroskop.`;
    case 'S4': return c ? 'Isi hasil dan tekan Simpan data.' : nTested() === 8 ? '' : 'Lanjut menguji sampel berikutnya.';
    case 'S5': return CODES.every(c => S.valid[c]) ? '' : 'Identifikasi kedelapan sampel dengan benar untuk melanjutkan.';
    case 'S6': return [1,2,3].every(i => S.hots[i] && S.hots[i].score != null) ? '' : 'Jawab dan periksa ketiga soal HOTS.';
    case 'S7': return S.done ? '' : 'Isi refleksi lalu tekan Selesai.';
  }
}
function nextStep(){
  switch (S.step){
    case 'S1': return 'S2'; case 'S2': return 'S5'; case 'S3a': return 'S3b'; case 'S3b': return 'S3c'; case 'S3c': return 'S4';
    case 'S4': return nTested() === 8 ? 'S5' : 'S2'; case 'S5': return 'S6'; case 'S6': return 'S7'; default: return null;
  }
}
function prevStep(){ return { S2:'S1', S3a:'S2', S3b:'S3a', S3c:'S3b', S4: S.cur ? 'S3c' : 'S2', S5:'S4', S6:'S5', S7:'S6' }[S.step] || null; }
function updateNav(){
  const why = canNext(), nx = $('#next'), ns = nextStep();
  nx.disabled = false; nx.classList.toggle('locked', !!why);
  nx.textContent = S.step === 'S7' ? (S.done ? '✓ Selesai' : 'Lanjut ▶') : S.step === 'S4' && !S.cur && nTested() < 8 ? 'Sampel berikutnya ▶' : S.step === 'S1' ? 'Mulai praktikum ▶' : 'Lanjut ▶';
  nx.hidden = !ns && S.step !== 'S7';
  $('#prev').hidden = !prevStep();
  $('#status').textContent = why || (S.step === 'S7' ? 'Praktikum selesai. Laporan dapat dicetak atau diunduh.' : 'Siap lanjut ke tahap berikutnya.');
  const idx = STEPS.indexOf(S.step);
  $('#steps').innerHTML = STEPS.map((s, i) => `<li class="${i < idx ? 'on' : i === idx ? 'now' : ''}">${s}</li>`).join('');
}
$('#next').onclick = () => { if (busy) return toast('Tunggu sebentar, darah sedang diteteskan ke sumur.', 'warn'); const why = canNext(); if (why) return toast(why, 'warn'); const ns = nextStep(); if (ns) go(ns); };
$('#prev').onclick = () => { if (busy) return toast('Tunggu sebentar, darah sedang diteteskan ke sumur.', 'warn'); const p = prevStep(); if (p) go(p); };
try{ LAB.muted = localStorage.getItem('abo-muted') === '1'; }catch(e){}
const muteBtn = $('#btnMute'); const setMuteUI = () => { muteBtn.textContent = LAB.muted ? '🔇' : '🔊'; muteBtn.setAttribute('aria-pressed', LAB.muted); };
muteBtn.onclick = () => { LAB.muted = !LAB.muted; try{ localStorage.setItem('abo-muted', LAB.muted ? '1' : '0'); }catch(e){} setMuteUI(); if (!LAB.muted) LAB.sfx('click'); }; setMuteUI();
let resetArm = 0;
$('#btnReset').onclick = () => { const b = $('#btnReset'); if (Date.now() - resetArm > 3500){ resetArm = Date.now(); b.textContent = 'Yakin? Ketuk lagi'; setTimeout(() => b.textContent = '↺ Ulang', 3500); return; }
  S = fresh(); save(); b.textContent = '↺ Ulang'; go('S1'); toast('Praktikum dimulai ulang.'); };

function render(){
  S.step = guard(S.step);
  $('#stage').innerHTML = VIEWS[S.step]();
  BIND[S.step]();
  updateNav();
}

/* latar & mulai */
const bg = () => LAB.background($('#labBg'));
function redrawCanvases(){ // gambar ulang kanvas saja, tanpa membangun ulang layar (tidak mengganggu seret/aduk)
  bg(); drawBench(); drawPlate();
  $$('#rack .tubebtn').forEach(b => LAB.tube(b.querySelector('canvas'), b.dataset.c, S.tested[b.dataset.c] ? 'done' : ''));
  $$('.bottle').forEach(b => LAB.bottle(b.querySelector('canvas'), +b.dataset.b, !!(pending && pending.w === +b.dataset.b)));
  const hp = $('#pw .handpos'); if (hp && pending) LAB.hand(hp, pending.w, 0);
  const si = $('#stickIn'); if (si) LAB.stick(si);
  if ($('#cup canvas')) LAB.cup($('#cup canvas'), 4 - S.cur.stir.filter(Boolean).length + 1);
  if ($('#bin canvas')) LAB.bin($('#bin canvas'));
}
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(redrawCanvases, 150); });
bg(); render();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if ($('#modal').hidden) render(); });
})();
