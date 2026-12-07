// Scenes for Keeper's Lantern: three painted rooms, drawn with canvas shapes.
// Each scene paints its background, lists its hotspots (name, rectangle, the
// spot Wren walks to), and says where the floor lets Wren walk.

import { state } from './state.js';

export const W = 1280;
export const H = 720;
const FLOOR_TOP = 470;
const FLOOR_BOTTOM = 640;

function sky(ctx, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function box(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function glint(ctx, x, y, t) {
  const s = 5 + Math.sin(t / 300 + x) * 2;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,230,160,0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x - s, y);
  ctx.lineTo(x + s, y);
  ctx.moveTo(x, y - s);
  ctx.lineTo(x, y + s);
  ctx.stroke();
  ctx.restore();
}

function rain(ctx, t, strength) {
  ctx.strokeStyle = 'rgba(170,200,235,0.35)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  const n = Math.floor(90 * strength);
  for (let i = 0; i < n; i++) {
    const x = ((i * 173 + t * 0.55) % (W + 80)) - 40;
    const y = ((i * 97 + t * 1.5) % H);
    ctx.moveTo(x, y);
    ctx.lineTo(x - 7, y + 22);
  }
  ctx.stroke();
}

function drawWren(ctx, p, t) {
  const bob = p.walking ? Math.abs(Math.sin(t / 90)) * 5 : Math.sin(t / 700) * 1.2;
  const x = p.x;
  const y = p.y - bob;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(p.facing, 1);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 4, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // legs
  ctx.strokeStyle = '#2c3444';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  const step = p.walking ? Math.sin(t / 90) * 10 : 0;
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(step, 0);
  ctx.moveTo(0, -34);
  ctx.lineTo(-step, 0);
  ctx.stroke();
  // coat (mustard oilskin)
  ctx.fillStyle = '#d9a13b';
  ctx.beginPath();
  ctx.moveTo(-15, -34);
  ctx.lineTo(-11, -78);
  ctx.lineTo(11, -78);
  ctx.lineTo(15, -34);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#b9822a';
  ctx.fillRect(-15, -44, 30, 5);
  // arm
  ctx.strokeStyle = '#d9a13b';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(8, -72);
  ctx.lineTo(17, -48 + (p.walking ? -step * 0.5 : 0));
  ctx.stroke();
  // head + sou'wester hat
  ctx.fillStyle = '#f0c8a0';
  ctx.beginPath();
  ctx.arc(0, -88, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a5f1d';
  ctx.beginPath();
  ctx.ellipse(0, -94, 17, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-9, -104, 18, 9);
  ctx.restore();
}

function drawMarta(ctx, x, y, t) {
  const sway = Math.sin(t / 900) * 1.5;
  ctx.save();
  ctx.translate(x + sway, y);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 4, 30, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // long skirt + shawl
  ctx.fillStyle = '#4a3b5e';
  ctx.beginPath();
  ctx.moveTo(-24, 0);
  ctx.lineTo(-12, -80);
  ctx.lineTo(12, -80);
  ctx.lineTo(24, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a5c8f';
  ctx.beginPath();
  ctx.moveTo(-16, -78);
  ctx.lineTo(0, -52);
  ctx.lineTo(16, -78);
  ctx.lineTo(10, -92);
  ctx.lineTo(-10, -92);
  ctx.closePath();
  ctx.fill();
  // head, grey bun, spectacles
  ctx.fillStyle = '#eec39b';
  ctx.beginPath();
  ctx.arc(0, -100, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cfcfcf';
  ctx.beginPath();
  ctx.arc(0, -108, 10, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-9, -112, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2b2b2b';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(-4, -100, 3.4, 0, Math.PI * 2);
  ctx.arc(4, -100, 3.4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function paintCottage(ctx, t) {
  sky(ctx, '#2a1f16', '#171009');
  // back wall planks
  for (let i = 0; i < 9; i++) box(ctx, 0, 60 + i * 52, W, 3, 'rgba(0,0,0,0.25)');
  box(ctx, 0, 0, W, 60, '#241a10');
  // floor
  const fg = ctx.createLinearGradient(0, FLOOR_TOP, 0, H);
  fg.addColorStop(0, '#4d3520');
  fg.addColorStop(1, '#2e1e10');
  ctx.fillStyle = fg;
  ctx.fillRect(0, FLOOR_TOP, W, H - FLOOR_TOP);
  for (let i = 0; i < 12; i++) box(ctx, i * 110, FLOOR_TOP, 3, H - FLOOR_TOP, 'rgba(0,0,0,0.3)');
  // rug
  ctx.fillStyle = '#7a3030';
  ctx.beginPath();
  ctx.ellipse(640, 585, 330, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9a24d';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(640, 585, 300, 42, 0, 0, Math.PI * 2);
  ctx.stroke();
  // window with storm outside (left)
  box(ctx, 90, 120, 210, 210, '#0d1626');
  ctx.strokeStyle = '#5e4416';
  ctx.lineWidth = 10;
  ctx.strokeRect(90, 120, 210, 210);
  ctx.beginPath();
  ctx.moveTo(195, 120);
  ctx.lineTo(195, 330);
  ctx.moveTo(90, 225);
  ctx.lineTo(300, 225);
  ctx.stroke();
  glow(ctx, 195, 225, 170, 'rgba(90,130,190,0.20)');
  // stove with fire (centre-left)
  box(ctx, 400, 330, 150, 150, '#23272e');
  box(ctx, 385, 315, 180, 18, '#31363f');
  ctx.fillStyle = '#ff8c3a';
  ctx.beginPath();
  ctx.ellipse(475, 410, 34, 24 + Math.sin(t / 160) * 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd23a';
  ctx.beginPath();
  ctx.ellipse(475, 416, 16, 12 + Math.cos(t / 130) * 3, 0, 0, Math.PI * 2);
  ctx.fill();
  glow(ctx, 475, 410, 190, 'rgba(255,140,58,0.28)');
  box(ctx, 455, 180, 40, 140, '#2c3038');
  if (!state.flags.tookKettle) {
    // kettle on the stove
    ctx.fillStyle = '#7d8aa0';
    ctx.beginPath();
    ctx.moveTo(450, 315);
    ctx.lineTo(500, 315);
    ctx.lineTo(496, 288);
    ctx.lineTo(454, 288);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#33404f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(475, 288, 14, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  // mantel shelf with matches tin (above stove)
  box(ctx, 380, 250, 190, 10, '#5e4416');
  if (!state.flags.tookMatches) {
    box(ctx, 520, 226, 34, 24, '#8a3b2e');
    ctx.fillStyle = '#e8dcc0';
    ctx.font = 'bold 9px Georgia';
    ctx.fillText('MATCH', 523, 241);
    glint(ctx, 537, 232, t);
  }
  // dresser with drawer (right)
  box(ctx, 880, 300, 260, 180, '#4d3520');
  box(ctx, 880, 300, 260, 14, '#6b4a2a');
  const open = state.flags.drawerOpen;
  box(ctx, 910, 340, 200, 52, open ? '#2e1e10' : '#5e4023');
  ctx.strokeStyle = '#2e1e10';
  ctx.lineWidth = 3;
  ctx.strokeRect(910, 340, 200, 52);
  if (open) box(ctx, 910, 392, 200, 26, '#6b4a2a');
  ctx.fillStyle = '#c9a24d';
  ctx.beginPath();
  ctx.arc(1010, 366, 6, 0, Math.PI * 2);
  ctx.fill();
  if (!open) glint(ctx, 1010, 360, t);
  // plates on dresser
  ctx.fillStyle = '#d9d3c3';
  ctx.beginPath();
  ctx.ellipse(950, 292, 26, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(1030, 292, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // door to the yard (far right)
  box(ctx, 1190, 250, 80, 230, '#3a2a16');
  ctx.strokeStyle = '#20160a';
  ctx.lineWidth = 4;
  ctx.strokeRect(1190, 250, 80, 230);
  ctx.fillStyle = '#c9a24d';
  ctx.beginPath();
  ctx.arc(1206, 370, 6, 0, Math.PI * 2);
  ctx.fill();
  // hanging lamp
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(640, 0);
  ctx.lineTo(640, 70);
  ctx.stroke();
  glow(ctx, 640, 105, 260, 'rgba(255,200,110,0.30)');
  ctx.fillStyle = '#ffca6a';
  ctx.beginPath();
  ctx.ellipse(640, 105, 22, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  drawMarta(ctx, 760, 520, t);
}

function paintYard(ctx, t) {
  sky(ctx, '#101c30', '#1d2c44');
  // sea + horizon
  box(ctx, 0, 300, W, 170, '#16324e');
  ctx.fillStyle = 'rgba(200,225,255,0.5)';
  for (let i = 0; i < 26; i++) {
    const y = 315 + (i % 6) * 24;
    const x = ((i * 211 + t * 0.12) % (W + 60)) - 30;
    ctx.fillRect(x, y, 26, 2);
  }
  // distant ship with a light
  const shipX = 980 - Math.sin(t / 4000) * 12;
  ctx.fillStyle = '#0a1220';
  ctx.beginPath();
  ctx.moveTo(shipX - 60, 300);
  ctx.lineTo(shipX + 70, 300);
  ctx.lineTo(shipX + 45, 282);
  ctx.lineTo(shipX - 35, 282);
  ctx.closePath();
  ctx.fill();
  box(ctx, shipX - 4, 240, 8, 44, '#0a1220');
  glow(ctx, shipX, 236, 60, 'rgba(255,220,150,0.5)');
  ctx.fillStyle = '#ffe2a0';
  ctx.beginPath();
  ctx.arc(shipX, 236, 4, 0, Math.PI * 2);
  ctx.fill();
  // rocky ground
  const gg = ctx.createLinearGradient(0, FLOOR_TOP, 0, H);
  gg.addColorStop(0, '#3a3f47');
  gg.addColorStop(1, '#22262d');
  ctx.fillStyle = gg;
  ctx.fillRect(0, FLOOR_TOP, W, H - FLOOR_TOP);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  for (let i = 0; i < 14; i++) {
    ctx.beginPath();
    ctx.ellipse((i * 137) % W, 500 + ((i * 53) % 150), 40 + (i % 4) * 14, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // lighthouse tower (centre)
  const lit = state.flags.lampLit;
  ctx.fillStyle = '#d9d3c3';
  ctx.beginPath();
  ctx.moveTo(560, 470);
  ctx.lineTo(590, 150);
  ctx.lineTo(690, 150);
  ctx.lineTo(720, 470);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a03a30';
  ctx.beginPath();
  ctx.moveTo(575, 330);
  ctx.lineTo(705, 330);
  ctx.lineTo(712, 395);
  ctx.lineTo(568, 395);
  ctx.closePath();
  ctx.fill();
  // lamp room glass
  box(ctx, 585, 92, 110, 62, lit ? '#ffd23a' : '#33404f');
  if (lit) glow(ctx, 640, 123, 420, 'rgba(255,210,58,0.45)');
  ctx.strokeStyle = '#1c1c1c';
  ctx.lineWidth = 4;
  ctx.strokeRect(585, 92, 110, 62);
  ctx.beginPath();
  ctx.moveTo(640, 92);
  ctx.lineTo(640, 154);
  ctx.stroke();
  ctx.fillStyle = '#23272e';
  ctx.beginPath();
  ctx.moveTo(575, 92);
  ctx.lineTo(640, 58);
  ctx.lineTo(705, 92);
  ctx.closePath();
  ctx.fill();
  // tower door
  box(ctx, 612, 380, 56, 90, '#3a2a16');
  ctx.fillStyle = '#c9a24d';
  ctx.beginPath();
  ctx.arc(656, 428, 5, 0, Math.PI * 2);
  ctx.fill();
  // storeroom shed (left) with oil can
  box(ctx, 60, 300, 300, 175, '#3d2c18');
  ctx.fillStyle = '#241a10';
  ctx.beginPath();
  ctx.moveTo(40, 300);
  ctx.lineTo(210, 245);
  ctx.lineTo(380, 300);
  ctx.closePath();
  ctx.fill();
  box(ctx, 85, 335, 250, 12, '#5e4416');
  if (!state.flags.tookOil) {
    ctx.fillStyle = '#c9973f';
    ctx.beginPath();
    ctx.moveTo(180, 335);
    ctx.lineTo(185, 300);
    ctx.lineTo(215, 300);
    ctx.lineTo(220, 335);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#5e4416';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(200, 300);
    ctx.lineTo(200, 290);
    ctx.lineTo(224, 283);
    ctx.stroke();
    glint(ctx, 200, 312, t);
  }
  // barrels
  for (const bx of [110, 250]) {
    ctx.fillStyle = '#5e4023';
    ctx.beginPath();
    ctx.ellipse(bx, 420, 30, 46, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#2e1e10';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(bx, 420, 30, 46, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx - 30, 400);
    ctx.lineTo(bx + 30, 400);
    ctx.moveTo(bx - 30, 440);
    ctx.lineTo(bx + 30, 440);
    ctx.stroke();
  }
  // hand pump (right)
  ctx.fillStyle = '#31363f';
  box(ctx, 1010, 380, 26, 95, '#31363f');
  box(ctx, 990, 460, 66, 16, '#23272e');
  ctx.strokeStyle = '#31363f';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(1023, 385);
  ctx.lineTo(1095, 350 + Math.sin(t / 600) * 2);
  ctx.stroke();
  box(ctx, 1036, 400, 30, 10, '#31363f');
  // cottage door (far right edge)
  box(ctx, 1200, 320, 70, 155, '#3a2a16');
  ctx.fillStyle = '#ffca6a';
  box(ctx, 1218, 345, 34, 40, '#ffca6a');
  glow(ctx, 1235, 365, 90, 'rgba(255,202,106,0.35)');
  rain(ctx, t, 1);
}

function paintLamp(ctx, t) {
  sky(ctx, '#131a26', '#0b0f16');
  // great window onto the storm
  box(ctx, 300, 70, 680, 300, '#16283e');
  ctx.fillStyle = 'rgba(200,225,255,0.45)';
  for (let i = 0; i < 18; i++) {
    const x = 320 + ((i * 173 + t * 0.1) % 640);
    ctx.fillRect(x, 300 + (i % 4) * 14, 30, 2);
  }
  const shipX = 760;
  ctx.fillStyle = '#0a1220';
  ctx.beginPath();
  ctx.moveTo(shipX - 55, 300);
  ctx.lineTo(shipX + 60, 300);
  ctx.lineTo(shipX + 40, 284);
  ctx.lineTo(shipX - 30, 284);
  ctx.closePath();
  ctx.fill();
  glow(ctx, shipX, 262, 50, 'rgba(255,220,150,0.5)');
  ctx.fillStyle = '#ffe2a0';
  ctx.beginPath();
  ctx.arc(shipX, 262, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5e4416';
  ctx.lineWidth = 10;
  ctx.strokeRect(300, 70, 680, 300);
  ctx.beginPath();
  ctx.moveTo(640, 70);
  ctx.lineTo(640, 370);
  ctx.stroke();
  rain(ctx, t, 0.7);
  // floor: iron grating
  box(ctx, 0, FLOOR_TOP, W, H - FLOOR_TOP, '#23272e');
  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 76, FLOOR_TOP);
    ctx.lineTo(i * 76, H);
    ctx.stroke();
  }
  // the great lamp on its pedestal (centre)
  box(ctx, 590, 400, 100, 80, '#31363f');
  box(ctx, 575, 385, 130, 16, '#454c58');
  const f = state.flags;
  // glass chimney
  ctx.fillStyle = f.lampLit ? 'rgba(255,210,58,0.85)' : 'rgba(140,170,200,0.35)';
  ctx.beginPath();
  ctx.moveTo(612, 385);
  ctx.lineTo(618, 300);
  ctx.lineTo(662, 300);
  ctx.lineTo(668, 385);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#9db8cc';
  ctx.lineWidth = 2;
  ctx.stroke();
  if (f.lampWicked) {
    ctx.fillStyle = '#e8dcc0';
    ctx.fillRect(636, 345, 8, 40);
  }
  if (f.lampLit) {
    ctx.fillStyle = '#ff8c3a';
    ctx.beginPath();
    ctx.ellipse(640, 335, 13, 22 + Math.sin(t / 140) * 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3b0';
    ctx.beginPath();
    ctx.ellipse(640, 342, 6, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    glow(ctx, 640, 330, 520, 'rgba(255,200,80,0.5)');
    // rotating beam
    ctx.save();
    ctx.translate(640, 330);
    ctx.rotate(Math.sin(t / 2600) * 0.5);
    const beam = ctx.createLinearGradient(0, 0, 900, 0);
    beam.addColorStop(0, 'rgba(255,220,130,0.35)');
    beam.addColorStop(1, 'rgba(255,220,130,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(900, -90);
    ctx.lineTo(900, 90);
    ctx.lineTo(0, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // oil reservoir gauge
  box(ctx, 700, 330, 26, 55, '#31363f');
  box(ctx, 704, f.lampFilled ? 340 : 372, 18, f.lampFilled ? 42 : 10, '#c9973f');
  // workbench with tools (left)
  box(ctx, 90, 400, 230, 16, '#5e4416');
  box(ctx, 105, 416, 14, 60, '#4d3520');
  box(ctx, 290, 416, 14, 60, '#4d3520');
  ctx.strokeStyle = '#9db8cc';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(150, 398);
  ctx.lineTo(185, 398);
  ctx.stroke();
  ctx.fillStyle = '#8a3b2e';
  box(ctx, 225, 378, 40, 22, '#8a3b2e');
  // logbook lectern (right): a sloped stand with the open book on top
  box(ctx, 1005, 420, 40, 60, '#4d3520');
  box(ctx, 985, 472, 80, 10, '#3a2a16');
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(975, 420);
  ctx.lineTo(1025, 408);
  ctx.lineTo(1075, 420);
  ctx.lineTo(1075, 432);
  ctx.lineTo(1025, 420);
  ctx.lineTo(975, 432);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a7a55';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(1025, 408);
  ctx.lineTo(1025, 420);
  ctx.stroke();
  glint(ctx, 1025, 412, t);
  // stairs down (far right)
  ctx.fillStyle = '#31363f';
  for (let i = 0; i < 5; i++) box(ctx, 1180 + i * 4, 480 - i * 18, 90 - i * 4, 12, '#31363f');
  // hanging tools + spare lens panel
  ctx.strokeStyle = '#9db8cc';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(170, 120);
  ctx.lineTo(170, 170);
  ctx.moveTo(210, 120);
  ctx.lineTo(210, 165);
  ctx.stroke();
  box(ctx, 1080, 120, 90, 130, 'rgba(140,170,200,0.25)');
  ctx.strokeStyle = '#5e6a78';
  ctx.strokeRect(1080, 120, 90, 130);
}

export const SCENES = {
  cottage: {
    name: "Keeper's Cottage",
    paint: paintCottage,
    spawn: { x: 420, y: 560 },
    hotspots: [
      { id: 'marta', name: 'Marta the keeper', x: 715, y: 395, w: 95, h: 130, walkTo: { x: 690, y: 560 } },
      { id: 'stove', name: 'Iron stove', x: 385, y: 300, w: 180, h: 185, walkTo: { x: 475, y: 560 } },
      { id: 'mantel', name: 'Mantel shelf', x: 505, y: 215, w: 60, h: 45, walkTo: { x: 530, y: 560 } },
      { id: 'drawer', name: "Marta's drawer", x: 900, y: 330, w: 220, h: 75, walkTo: { x: 1010, y: 560 } },
      { id: 'window', name: 'Storm window', x: 90, y: 120, w: 210, h: 210, walkTo: { x: 195, y: 560 } },
      { id: 'door-yard', name: 'Door to the yard', x: 1185, y: 245, w: 90, h: 240, walkTo: { x: 1150, y: 560 } },
    ],
  },
  yard: {
    name: 'Gullrock Yard',
    paint: paintYard,
    spawn: { x: 1150, y: 560 },
    hotspots: [
      { id: 'oilcan', name: 'Oil can', x: 170, y: 275, w: 70, h: 65, walkTo: { x: 210, y: 560 } },
      { id: 'barrels', name: 'Oil barrels', x: 70, y: 360, w: 230, h: 120, walkTo: { x: 180, y: 560 } },
      { id: 'pump', name: 'Hand pump', x: 980, y: 335, w: 130, h: 145, walkTo: { x: 1020, y: 560 } },
      { id: 'tower-door', name: 'Lighthouse door', x: 605, y: 370, w: 70, h: 105, walkTo: { x: 640, y: 560 } },
      { id: 'ship', name: 'Ship on the horizon', x: 900, y: 220, w: 170, h: 90, walkTo: { x: 980, y: 560 } },
      { id: 'door-cottage', name: 'Cottage door', x: 1195, y: 310, w: 80, h: 170, walkTo: { x: 1150, y: 560 } },
    ],
  },
  lamp: {
    name: 'Lamp Room',
    paint: paintLamp,
    spawn: { x: 1100, y: 560 },
    hotspots: [
      { id: 'lamp', name: 'The great lamp', x: 570, y: 290, w: 180, h: 200, walkTo: { x: 640, y: 560 } },
      { id: 'logbook', name: "Keeper's logbook", x: 970, y: 370, w: 110, h: 115, walkTo: { x: 1025, y: 560 } },
      { id: 'bench', name: 'Workbench', x: 85, y: 370, w: 240, h: 110, walkTo: { x: 200, y: 560 } },
      { id: 'window', name: 'Storm window', x: 300, y: 70, w: 680, h: 300, walkTo: { x: 640, y: 560 } },
      { id: 'stairs', name: 'Stairs down', x: 1175, y: 380, w: 100, h: 110, walkTo: { x: 1120, y: 560 } },
    ],
  },
};

export function clampToFloor(x, y) {
  return {
    x: Math.max(40, Math.min(W - 40, x)),
    y: Math.max(FLOOR_TOP + 30, Math.min(FLOOR_BOTTOM, y)),
  };
}

export function paintScene(ctx, t, hovered) {
  const scene = SCENES[state.scene];
  scene.paint(ctx, t);
  // a soft pulse on the hovered hotspot so usable things read at a glance
  if (hovered) {
    const pulse = 0.5 + Math.sin(t / 180) * 0.22;
    ctx.save();
    ctx.strokeStyle = `rgba(255,184,77,${pulse})`;
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 7]);
    ctx.strokeRect(hovered.x + 2, hovered.y + 2, hovered.w - 4, hovered.h - 4);
    ctx.restore();
    glow(ctx, hovered.x + hovered.w / 2, hovered.y + hovered.h / 2, Math.max(hovered.w, hovered.h) * 0.75, 'rgba(255,184,77,0.13)');
  }
  drawWren(ctx, state.player, t);
  // vignette
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 0.95);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}

export function hotspotAt(x, y) {
  const scene = SCENES[state.scene];
  // smallest hotspot wins, so the oil can beats the barrels behind it
  let best = null;
  for (const h of scene.hotspots) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) {
      if (!best || h.w * h.h < best.w * best.h) best = h;
    }
  }
  return best;
}
