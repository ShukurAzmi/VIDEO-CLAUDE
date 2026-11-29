// MATKORD engine: lukis satu kad 360x640 (koordinat kad). Guna di storyboard & video.
const EMOJI_FONT = '"Noto Color Emoji"';
const FONT = 'Inter, "Liberation Sans", sans-serif';
const backOut = x => { const c = 1.9; x = Math.min(1, Math.max(0, x)); return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function wrap(ctx, text, maxW) { const w = text.split(' '); const lines = []; let cur = ''; for (const word of w) { const t = cur ? cur + ' ' + word : word; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = word; } else cur = t; } if (cur) lines.push(cur); return lines; }

// ---------- Latar ----------
function drawBG(ctx, beat, T) {
  const g = ctx.createLinearGradient(0, 0, 0, 640);
  if (beat.broll) { g.addColorStop(0, '#f6efe2'); g.addColorStop(1, '#e9dcc3'); }
  else { g.addColorStop(0, '#f3ece0'); g.addColorStop(1, '#ddcfb6'); }
  ctx.fillStyle = g; ctx.fillRect(0, 0, 360, 640);
  if (!beat.broll) { // lantai + dinding panel old money
    ctx.fillStyle = '#cbb894'; ctx.fillRect(0, 470, 360, 170);
    ctx.strokeStyle = 'rgba(120,95,60,.18)'; ctx.lineWidth = 2;
    for (let x = 30; x < 360; x += 80) { rr(ctx, x, 150, 60, 250, 6); ctx.stroke(); }
  } else { // bulatan cahaya lembut
    const rg = ctx.createRadialGradient(180, 300, 10, 180, 300, 220);
    rg.addColorStop(0, 'rgba(255,240,200,.8)'); rg.addColorStop(1, 'rgba(255,240,200,0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, 360, 640);
  }
  // debu terapung
  ctx.fillStyle = 'rgba(184,134,11,.25)';
  for (let i = 0; i < 14; i++) { const x = (i * 97 + T * 6 * (1 + i % 3)) % 360; const y = 130 + ((i * 53 - T * 9 * (1 + i % 2)) % 340 + 340) % 340; ctx.beginPath(); ctx.arc(x, y, 1.5 + i % 3, 0, 7); ctx.fill(); }
}

// ---------- Watak ----------
const POSES = { // [upperAngle, foreAngle] dalam darjah dari arah bawah; + = keluar
  stand: { R: [12, 4], L: [12, 4] }, point: { R: [95, 88], L: [12, 4] }, up: { R: [50, 170], L: [12, 4] },
  think: { R: [25, -150], L: [20, -70] }, wave: { R: [120, 175], L: [12, 4] }, hold: { R: [18, -75], L: [18, -75] },
  shrug: { R: [55, 140], L: [55, 140] }, thumb: { R: [35, 150], L: [12, 4] },
};
function drawChar(ctx, it, T) {
  const nf = it.who === 'naufal';
  const x = it.x, fy = it.y; const P = POSES[it.pose] || POSES.stand;
  const sway = Math.sin(T * 2.2 + x) * 4;
  const legC = nf ? '#d8c7a0' : '#6b4a2f', top = nf ? '#1e2b45' : '#efe3c8', shoe = '#3a2a1c';
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // kaki
  ctx.strokeStyle = legC; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(x - 7, fy - 78); ctx.lineTo(x - 9, fy - 4); ctx.moveTo(x + 7, fy - 78); ctx.lineTo(x + 9, fy - 4); ctx.stroke();
  ctx.fillStyle = shoe; ctx.beginPath(); ctx.ellipse(x - 13, fy - 2, 9, 4, 0, 0, 7); ctx.ellipse(x + 13, fy - 2, 9, 4, 0, 0, 7); ctx.fill();
  // badan
  const sy = fy - 140;
  ctx.fillStyle = top; rr(ctx, x - 17, sy - 2, 34, 68, 9); ctx.fill();
  if (nf) { // blazer: kemeja putih + tali leher
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x - 7, sy); ctx.lineTo(x + 7, sy); ctx.lineTo(x, sy + 26); ctx.fill();
    ctx.fillStyle = '#8a1c1c'; ctx.fillRect(x - 1.5, sy + 4, 3, 18);
    ctx.fillStyle = '#c9a227'; ctx.beginPath(); ctx.arc(x + 5, sy + 40, 1.8, 0, 7); ctx.arc(x + 5, sy + 50, 1.8, 0, 7); ctx.fill();
  } else { // sweater krim + kolar kemeja
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x - 8, sy); ctx.lineTo(x, sy + 8); ctx.lineTo(x + 8, sy); ctx.fill();
    ctx.strokeStyle = 'rgba(150,120,80,.35)'; ctx.lineWidth = 1; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x - 15, sy + 58 + k * 2); ctx.lineTo(x + 15, sy + 58 + k * 2); ctx.stroke(); }
  }
  // lengan
  const arm = (side, a) => {
    const s = side === 'R' ? 1 : -1; const sh = [x + s * 15, sy + 6];
    const sw = side === 'R' ? sway : -sway * 0.6;
    const a1 = (a[0] + sw) * Math.PI / 180, a2 = (a[1] + sw) * Math.PI / 180;
    const e = [sh[0] + s * Math.sin(a1) * 30, sh[1] + Math.cos(a1) * 30];
    const h = [e[0] + s * Math.sin(a2) * 28, e[1] + Math.cos(a2) * 28];
    ctx.strokeStyle = top; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...e); ctx.lineTo(...h); ctx.stroke();
    ctx.fillStyle = '#f2d9c0'; ctx.beginPath(); ctx.arc(h[0], h[1], 4.5, 0, 7); ctx.fill();
  };
  arm('L', P.L); arm('R', P.R);
  // kepala
  const hy = sy - 26;
  ctx.fillStyle = '#f2d9c0'; ctx.fillRect(x - 4, sy - 8, 8, 9);
  ctx.beginPath(); ctx.arc(x, hy, 22, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(x - 21, hy + 2, 4, 0, 7); ctx.arc(x + 21, hy + 2, 4, 0, 7); ctx.fill();
  // rambut gaya barber (sisi pendek, atas tebal, belah tepi)
  ctx.fillStyle = nf ? '#2b1d12' : '#4a3020';
  ctx.beginPath(); ctx.moveTo(x - 22, hy - 2); ctx.quadraticCurveTo(x - 24, hy - 30, x - 2, hy - 30); ctx.quadraticCurveTo(x + 24, hy - 32, x + 23, hy - 4);
  ctx.lineTo(x + 19, hy - 10); ctx.quadraticCurveTo(x + 4, hy - 20, x - 8, hy - 14); ctx.lineTo(x - 19, hy - 8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(43,29,18,.35)'; ctx.fillRect(x - 22, hy - 6, 3, 8); ctx.fillRect(x + 19, hy - 6, 3, 8);
  // muka
  const blink = (Math.sin(T * 1.3 + x) > 0.985);
  ctx.fillStyle = '#2b1d12';
  if (blink) { ctx.fillRect(x - 10, hy + 1, 6, 1.5); ctx.fillRect(x + 4, hy + 1, 6, 1.5); }
  else { ctx.beginPath(); ctx.arc(x - 7, hy + 1, 2.3, 0, 7); ctx.arc(x + 7, hy + 1, 2.3, 0, 7); ctx.fill(); }
  ctx.strokeStyle = '#2b1d12'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(x - 11, hy - 6); ctx.lineTo(x - 4, hy - 7); ctx.moveTo(x + 4, hy - 7); ctx.lineTo(x + 11, hy - 6); ctx.stroke();
  if (!nf) { ctx.strokeStyle = '#3a2a1c'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x - 7, hy + 1, 5.5, 0, 7); ctx.moveTo(x + 12.5, hy + 1); ctx.arc(x + 7, hy + 1, 5.5, 0, 7); ctx.moveTo(x - 1.5, hy); ctx.lineTo(x + 1.5, hy); ctx.stroke(); }
  ctx.fillStyle = 'rgba(230,140,130,.35)'; ctx.beginPath(); ctx.arc(x - 12, hy + 8, 3.5, 0, 7); ctx.arc(x + 12, hy + 8, 3.5, 0, 7); ctx.fill();
  ctx.strokeStyle = '#7a3b2e'; ctx.lineWidth = 1.8; ctx.beginPath();
  const ex = it.ex || 'smile';
  if (ex === 'o') { ctx.fillStyle = '#7a3b2e'; ctx.ellipse(x, hy + 12, 2.5, 3.2, 0, 0, 7); ctx.fill(); }
  else if (ex === 'worry') { ctx.arc(x, hy + 16, 5, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke(); }
  else { ctx.arc(x, hy + 8, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
}

// ---------- Prop ----------
function emo(ctx, e, x, y, s) { ctx.fillStyle = "#000"; ctx.font = `${s}px ${EMOJI_FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(e, x, y); }
function drawGold(ctx, x, y, s, lab) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createLinearGradient(-50, -30, 50, 30); g.addColorStop(0, '#fff1a8'); g.addColorStop(0.5, '#e0b12e'); g.addColorStop(1, '#a87410');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-50, 25); ctx.lineTo(50, 25); ctx.lineTo(36, -22); ctx.lineTo(-36, -22); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a5d08'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-30, -16, 50, 5);
  ctx.fillStyle = '#7a5200'; ctx.font = `bold 16px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(lab || '999.9', 0, 6);
  ctx.restore();
}
function drawItem(ctx, it, T, beat) {
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  switch (it.k) {
    case 'char': return drawChar(ctx, it, T);
    case 'emo': return emo(ctx, it.e, it.x, it.y + Math.sin(T * 2 + it.x) * 2, it.s);
    case 'txt': ctx.font = `800 ${it.s}px ${FONT}`; ctx.lineWidth = it.s / 6; ctx.strokeStyle = '#fff'; ctx.strokeText(it.t, it.x, it.y); ctx.fillStyle = it.col; ctx.fillText(it.t, it.x, it.y); return;
    case 'box': ctx.fillStyle = 'rgba(0,0,0,.15)'; rr(ctx, it.x - it.w / 2 + 3, it.y - it.h / 2 + 4, it.w, it.h, 10); ctx.fill();
      ctx.fillStyle = it.bg; rr(ctx, it.x - it.w / 2, it.y - it.h / 2, it.w, it.h, 10); ctx.fill();
      ctx.fillStyle = '#fff'; { let f = it.fs || 22; do { ctx.font = `800 ${f}px ${FONT}, ${EMOJI_FONT}`; f -= 1; } while (ctx.measureText(it.t).width > it.w - 14 && f > 8); } ctx.fillText(it.t, it.x, it.y + 1); return;
    case 'arr': { const a = Math.atan2(it.y2 - it.y1, it.x2 - it.x1); ctx.strokeStyle = '#b8860b'; ctx.fillStyle = '#b8860b'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(it.x1, it.y1); ctx.lineTo(it.x2 - 8 * Math.cos(a), it.y2 - 8 * Math.sin(a)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(it.x2, it.y2); ctx.lineTo(it.x2 - 13 * Math.cos(a - 0.5), it.y2 - 13 * Math.sin(a - 0.5)); ctx.lineTo(it.x2 - 13 * Math.cos(a + 0.5), it.y2 - 13 * Math.sin(a + 0.5)); ctx.fill(); return; }
    case 'bub': ctx.font = `700 14px ${FONT}`; { const L = wrap(ctx, it.t, 120); const h = L.length * 18 + 16; ctx.fillStyle = '#fff'; rr(ctx, it.x - 72, it.y - h / 2, 144, h, 12); ctx.fill(); ctx.strokeStyle = '#ddd'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#222'; L.forEach((l, i) => ctx.fillText(l, it.x, it.y - h / 2 + 17 + i * 18)); } return;
    case 'board': ctx.fillStyle = '#6b4a2f'; rr(ctx, it.x - 5, it.y - 5, it.w + 10, it.h + 10, 6); ctx.fill(); ctx.fillStyle = '#fbfaf5'; ctx.fillRect(it.x, it.y, it.w, it.h);
      ctx.fillStyle = '#1f4e8c'; ctx.font = `800 20px ${FONT}`; it.lines.forEach((l, i) => ctx.fillText(l, it.x + it.w / 2, it.y + 25 + i * 35)); return;
    case 'graph': { ctx.fillStyle = '#fff'; rr(ctx, it.x, it.y, it.w, it.h, 10); ctx.fill(); ctx.strokeStyle = '#ccc'; ctx.lineWidth = 1; ctx.stroke();
      const p = beat._static ? 1 : Math.max(0, Math.min(1, (T - (beat._st + it.c * beat._dur)) / 1.6));
      ctx.lineWidth = 4; ctx.strokeStyle = '#d4a017'; ctx.beginPath(); for (let i = 0; i <= 20 * p; i++) { const u = i / 20; ctx.lineTo(it.x + 20 + u * (it.w - 40), it.y + it.h - 30 - u * u * (it.h - 70)); } ctx.stroke();
      ctx.strokeStyle = '#8a1c1c'; ctx.beginPath(); for (let i = 0; i <= 20 * p; i++) { const u = i / 20; ctx.lineTo(it.x + 20 + u * (it.w - 40), it.y + 50 + u * (it.h - 100)); } ctx.stroke(); return; }
    case 'gold': return drawGold(ctx, it.x, it.y + Math.sin(T * 2) * 2, it.s, it.lab);
    case 'slip': ctx.fillStyle = '#fff'; ctx.save(); ctx.translate(it.x, it.y); ctx.rotate(-0.06); rr(ctx, -60, -45, 120, 90, 6); ctx.fill(); ctx.strokeStyle = '#bbb'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#666'; ctx.font = `700 13px ${FONT}`; ctx.fillText('SLIP ' + it.t, 0, -25); ctx.fillStyle = '#ddd'; ctx.fillRect(-45, -10, 90, 4); ctx.fillStyle = '#1d7a4a'; ctx.font = `800 24px ${FONT}`; ctx.fillText(it.v, 0, 20); ctx.restore(); return;
    case 'calc': ctx.fillStyle = '#2d2d2d'; rr(ctx, it.x - 85, it.y - 110, 170, 220, 16); ctx.fill(); ctx.fillStyle = '#e8f0d8'; rr(ctx, it.x - 70, it.y - 95, 140, 110, 8); ctx.fill();
      for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { ctx.fillStyle = c === 3 ? '#d4a017' : '#555'; rr(ctx, it.x - 70 + c * 36, it.y + 28 + r * 36, 30, 30, 6); ctx.fill(); } return;
    case 'jar': { ctx.save(); ctx.globalAlpha *= it.ghost ? 0.35 : 1; ctx.fillStyle = 'rgba(220,235,245,.7)'; rr(ctx, it.x - 35, it.y - 45, 70, 95, 14); ctx.fill(); ctx.strokeStyle = '#9ab'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#8b6b3e'; rr(ctx, it.x - 30, it.y - 55, 60, 14, 4); ctx.fill();
      if (!it.ghost) { ctx.fillStyle = it.col; rr(ctx, it.x - 32, it.y + (it.full ? -38 : 5), 64, it.full ? 83 : 40, 10); ctx.fill(); if (it.full) for (let i = 0; i < 6; i++) emo(ctx, '🪙', it.x - 18 + (i % 3) * 18, it.y - 22 + Math.floor(i / 3) * 26, 18); }
      ctx.fillStyle = '#fff'; rr(ctx, it.x - 30, it.y - 20, 60, 22, 5); ctx.fill(); ctx.fillStyle = '#222'; ctx.font = `800 13px ${FONT}`; ctx.fillText(it.lab, it.x, it.y - 9); ctx.restore(); return; }
    case 'wall': for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const g = ctx.createLinearGradient(0, 0, 40, 20); ctx.save(); ctx.translate(it.x - 60 + c * 40 + (r % 2) * 20 - 10, it.y - 30 + r * 24); g.addColorStop(0, '#fbe38a'); g.addColorStop(1, '#b8860b'); ctx.fillStyle = g; rr(ctx, 0, 0, 38, 22, 3); ctx.fill(); ctx.restore(); } return;
    case 'phone': ctx.fillStyle = '#111'; rr(ctx, it.x - 55, it.y - 95, 110, 190, 16); ctx.fill(); ctx.fillStyle = '#fff8e6'; rr(ctx, it.x - 48, it.y - 82, 96, 164, 8); ctx.fill();
      ctx.fillStyle = '#b8860b'; ctx.font = `800 15px ${FONT}`; ctx.fillText(it.t, it.x, it.y - 50); drawGold(ctx, it.x, it.y + 5, 0.55); ctx.fillStyle = '#1d7a4a'; rr(ctx, it.x - 35, it.y + 45, 70, 24, 12); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = `800 12px ${FONT}`; ctx.fillText('Daftar', it.x, it.y + 57); return;
  }
}

// ---------- Overlay tetap (koordinat kad, tanpa skala) ----------
function drawTag(ctx, text) {
  ctx.fillStyle = '#111'; rr(ctx, 20, 68, 296, 47, 10); ctx.fill(); ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#f4d26b'; { let f = 17; do { ctx.font = `800 ${f}px ${FONT}`; f -= 0.5; } while (ctx.measureText(text).width > 276 && f > 10); } ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 168, 92);
}
function drawSub(ctx, text) {
  ctx.fillStyle = 'rgba(255,255,255,.96)'; rr(ctx, 133, 425, 180, 50, 10); ctx.fill(); ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 1.5; ctx.stroke();
  let fs = 13; ctx.font = `700 ${fs}px ${FONT}`; let L = wrap(ctx, text, 168);
  while (L.length > 3 && fs > 9) { fs -= 0.5; ctx.font = `700 ${fs}px ${FONT}`; L = wrap(ctx, text, 168); }
  ctx.fillStyle = '#1a1a1a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const lh = fs * 1.2; L.forEach((l, i) => ctx.fillText(l, 223, 450 + (i - (L.length - 1) / 2) * lh));
}
function drawAdila(ctx, T, talk) {
  // pelekat 2D separuh badan: x -10..172, y 397..640
  ctx.save();
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; // garis pelekat
  const cx = 80, hy = 478 + Math.sin(T * 1.5) * 1.5;
  ctx.beginPath(); ctx.ellipse(cx, 610, 88, 60, 0, Math.PI, 0); ctx.lineTo(168, 640); ctx.lineTo(-8, 640); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, hy, 50, 62, 0, 0, 7); ctx.fill();
  // blazer hitam
  ctx.fillStyle = '#151515'; ctx.beginPath(); ctx.ellipse(cx, 615, 82, 55, 0, Math.PI, 0); ctx.lineTo(164, 640); ctx.lineTo(-4, 640); ctx.closePath(); ctx.fill();
  // tudung putih
  ctx.fillStyle = '#f7f4ee'; ctx.beginPath(); ctx.moveTo(cx - 46, hy); ctx.quadraticCurveTo(cx - 50, hy - 58, cx, hy - 58); ctx.quadraticCurveTo(cx + 50, hy - 58, cx + 46, hy);
  ctx.quadraticCurveTo(cx + 52, 560, cx + 40, 600); ctx.lineTo(cx - 40, 600); ctx.quadraticCurveTo(cx - 52, 560, cx - 46, hy); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,.08)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - 30, 560); ctx.quadraticCurveTo(cx, 585, cx + 30, 560); ctx.stroke();
  ctx.fillStyle = '#c9a227'; ctx.beginPath(); ctx.arc(cx + 30, 598, 3, 0, 7); ctx.fill();
  // muka
  ctx.fillStyle = '#f5ddc6'; ctx.beginPath(); ctx.ellipse(cx, hy + 4, 30, 36, 0, 0, 7); ctx.fill();
  const blink = Math.sin(T * 1.1) > 0.985;
  ctx.fillStyle = '#2b1d12';
  if (blink) { ctx.fillRect(cx - 15, hy, 9, 2); ctx.fillRect(cx + 6, hy, 9, 2); }
  else { ctx.beginPath(); ctx.ellipse(cx - 10, hy, 3, 3.8, 0, 0, 7); ctx.ellipse(cx + 10, hy, 3, 3.8, 0, 0, 7); ctx.fill(); }
  ctx.strokeStyle = '#3a2a1c'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(cx - 16, hy - 9); ctx.quadraticCurveTo(cx - 10, hy - 12, cx - 4, hy - 9); ctx.moveTo(cx + 4, hy - 9); ctx.quadraticCurveTo(cx + 10, hy - 12, cx + 16, hy - 9); ctx.stroke();
  ctx.fillStyle = 'rgba(235,130,120,.35)'; ctx.beginPath(); ctx.arc(cx - 17, hy + 12, 5, 0, 7); ctx.arc(cx + 17, hy + 12, 5, 0, 7); ctx.fill();
  const open = Math.max(0, Math.min(1, talk)) * 7;
  ctx.fillStyle = '#9b3b3b'; ctx.beginPath(); ctx.ellipse(cx, hy + 21, 7, 1.5 + open, 0, 0, 7); ctx.fill();
  ctx.restore();
}

function drawAdilaImg(ctx, img, T, talk) { // gambar Adila asli (matkord/assets/adila.png)
  const h = 243, w = img.width * h / img.height; const bob = Math.sin(T * 1.6) * 1.2 - talk * 2.2;
  const sc = 1 + talk * 0.012; ctx.save(); ctx.translate(-10 + w / 2, 648); ctx.rotate(Math.sin(T * 0.9) * 0.008); ctx.scale(sc, sc);
  ctx.drawImage(img, -w / 2, -h + bob, w, h); ctx.restore(); }
// ---------- Kad penuh ----------
// opts: {static:true} untuk storyboard (semua item muncul), talk (0..1), tag, noOverlay, onlyChars
function drawCard(ctx, beat, T, opts = {}) {
  beat._static = !!opts.static;
  if (!opts.itemsOnly) drawBG(ctx, beat, T);
  ctx.save();
  // zum perlahan + skala 0.8 sekitar (215,112)
  const loc = opts.static ? 1 : (T - beat._st);
  const z = 1 + 0.02 * Math.min(1, Math.max(0, loc / Math.max(1, beat._dur)));
  let shake = beat.shake && !opts.static ? Math.sin(T * 30) * 1.5 : 0;
  ctx.translate(215 + shake, 112); ctx.scale(0.8 * z, 0.8 * z); ctx.translate(-215, -112);
  for (const it of beat.it) {
    let k = 1;
    if (!opts.static) { const ct = beat._st + it.c * beat._dur - 0.12; const p = (T - ct) / 0.32; if (it.c > 0) { if (p <= 0) continue; k = backOut(p); } }
    if (it.shrink && !opts.static) { k *= 1 - 0.45 * Math.min(1, Math.max(0, (T - beat._st - beat._dur * 0.5) / 1.0)); }
    if (k !== 1) { const ax = it.x ?? (it.x1 + it.x2) / 2, ay = (it.k === 'char') ? it.y : (it.y ?? (it.y1 + it.y2) / 2); ctx.save(); ctx.translate(ax, ay); ctx.scale(k, k); ctx.translate(-ax, -ay); drawItem(ctx, it, T, beat); ctx.restore(); }
    else drawItem(ctx, it, T, beat);
  }
  if (beat.shine && !opts.itemsOnly) { const sx = ((T * 120) % 600) - 120; const g = ctx.createLinearGradient(sx, 0, sx + 80, 80); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,250,220,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 120, 360, 360); }
  ctx.restore();
  if (opts.noOverlay) return;
  drawTag(ctx, opts.tag);
  if (opts.adilaImg) drawAdilaImg(ctx, opts.adilaImg, T, opts.talk ?? 0.4);
  else if (opts.adilaPH) { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.setLineDash([6, 5]); ctx.strokeStyle = '#7b3fc4'; ctx.lineWidth = 2; rr(ctx, 2, 400, 128, 236, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7b3fc4'; ctx.font = `800 15px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('GAMBAR', 66, 500); ctx.fillText('ADILA', 66, 520); ctx.font = `600 11px ${FONT}`; ctx.fillText('(dari skill MATKORD)', 66, 542); ctx.restore(); }
  else drawAdila(ctx, T, opts.talk ?? 0.4);
  drawSub(ctx, beat.s);
}
if (typeof module !== 'undefined') module.exports = { drawCard };
