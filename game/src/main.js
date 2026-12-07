// Keeper's Lantern — the engine: walking, clicking, verbs, scene changes.
// A small original point-and-click adventure. Wren, the lighthouse keeper's
// apprentice, must relight Gullrock's lamp before the storm drives the ship
// Marigold onto the rocks: oil, a fresh wick, and a flame, in that order.

import { state, resetState, hasItem, giveItem } from './state.js';
import { SCENES, paintScene, hotspotAt, clampToFloor, W, H } from './scenes.js';
import {
  talkToMarta, giveTeaToMarta, useStove, useMantel, useDrawer, lookWindowCottage,
  useOilCan, useBarrels, usePump, lookShip, useLamp, useLogbook, useBench,
  lookWindowLamp, lookAt,
} from './story.js';
import {
  say, initDialog, dialogOpen, refreshInventory, refreshGoal, toast, announce,
  hideEnd, setVerb, showHotLabel, hideHotLabel,
} from './ui.js';
import { startAmbience, sfx } from './audio.js';
import { itemName } from './inventory.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');

function fitCanvas() {
  const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
  canvas.style.width = W * scale + 'px';
  canvas.style.height = H * scale + 'px';
  canvas.style.left = (window.innerWidth - W * scale) / 2 + 'px';
  canvas.style.top = (window.innerHeight - H * scale) / 2 + 'px';
  canvas.style.position = 'absolute';
}

function toGame(ev) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - r.left) / r.width) * W,
    y: ((ev.clientY - r.top) / r.height) * H,
    cx: ev.clientX,
    cy: ev.clientY,
  };
}

function goToScene(id) {
  state.scene = id;
  const s = SCENES[id].spawn;
  state.player.x = s.x;
  state.player.y = s.y;
  state.player.tx = s.x;
  state.player.ty = s.y;
  state.player.pending = null;
  state.player.walking = false;
  announce(SCENES[id].name);
  toast(SCENES[id].name);
}

function walkTo(x, y, then) {
  const c = clampToFloor(x, y);
  state.player.tx = c.x;
  state.player.ty = c.y;
  state.player.pending = then || null;
  state.player.walking = true;
}

function interact(h) {
  const id = h.id;
  const verb = state.verb;
  if (verb === 'look') { lookAt(id); return; }
  if (id === 'marta') {
    if (state.selectedItem === 'tea') { giveTeaToMarta(); return; }
    talkToMarta();
    return;
  }
  if (verb === 'talk') {
    say([{ who: '', text: 'You clear your throat at it. It does not answer. Marta is the talkative one here.' }]);
    return;
  }
  switch (id) {
    case 'stove': useStove(); break;
    case 'mantel': useMantel(); break;
    case 'drawer': useDrawer(); break;
    case 'window': state.scene === 'lamp' ? lookWindowLamp() : lookWindowCottage(); break;
    case 'door-yard': goToScene('yard'); break;
    case 'oilcan': useOilCan(); break;
    case 'barrels': useBarrels(); break;
    case 'pump': usePump(); break;
    case 'tower-door': goToScene('lamp'); break;
    case 'ship': lookShip(); break;
    case 'door-cottage': goToScene('cottage'); break;
    case 'lamp': useLamp(); break;
    case 'logbook': useLogbook(); break;
    case 'bench': useBench(); break;
    case 'stairs': goToScene('yard'); break;
    default: lookAt(id); break;
  }
  if (state.selectedItem && !hasItem(state.selectedItem)) state.selectedItem = null;
  refreshInventory();
}

function onClick(ev) {
  startAmbience();
  if (dialogOpen()) return;
  const p = toGame(ev);
  const h = hotspotAt(p.x, p.y);
  if (h) {
    walkTo(h.walkTo.x, h.walkTo.y, () => interact(h));
  } else {
    walkTo(p.x, p.y, null);
  }
}

let hoveredHotspot = null;

function onMove(ev) {
  if (dialogOpen()) { hideHotLabel(); hoveredHotspot = null; return; }
  const p = toGame(ev);
  const h = hotspotAt(p.x, p.y);
  hoveredHotspot = h;
  if (!h) { hideHotLabel(); canvas.style.cursor = 'pointer'; return; }
  canvas.style.cursor = 'pointer';
  const verbWord = state.verb === 'look' ? 'Look at' : state.verb === 'talk' ? 'Talk to' : state.selectedItem ? `Use ${itemName(state.selectedItem)} on` : 'Use';
  showHotLabel(`<b>${verbWord}</b> ${h.name}`, p.cx, p.cy);
}

function onContext(ev) {
  ev.preventDefault();
  if (dialogOpen()) return;
  const p = toGame(ev);
  const h = hotspotAt(p.x, p.y);
  if (h) walkTo(h.walkTo.x, h.walkTo.y, () => lookAt(h.id));
}

function stepPlayer(dt) {
  const p = state.player;
  const dx = p.tx - p.x;
  const dy = p.ty - p.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 4) {
    p.walking = false;
    if (p.pending) {
      const fn = p.pending;
      p.pending = null;
      fn();
    }
    return;
  }
  const speed = 340 * (dt / 1000);
  const move = Math.min(speed, dist);
  p.x += (dx / dist) * move;
  p.y += (dy / dist) * move * 0.55;
  p.facing = dx >= 0 ? 1 : -1;
  p.walking = true;
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(50, now - last);
  last = now;
  stepPlayer(dt);
  paintScene(ctx, now, hoveredHotspot);
  requestAnimationFrame(frame);
}

// Screenshot staging: ?shot=cover|yard|lamp|end puts the game in a rich,
// honest mid-play state so the maker's screenshots show the real game.
function stageShot(name) {
  if (name === 'cover') {
    state.scene = 'cottage';
    state.flags.metMarta = true;
    state.flags.tookKettle = true;
    state.flags.tookMatches = true;
    giveItem('kettlefull');
    giveItem('matches');
    state.player.x = 170; state.player.y = 560; state.player.tx = 170; state.player.ty = 560;
    say([{ who: 'Marta', text: 'Oil, a fresh wick, and a flame, Wren — in that order. The Marigold is counting on that light.' }]);
  } else if (name === 'yard') {
    state.scene = 'yard';
    state.flags.metMarta = true;
    state.flags.tookOil = true;
    giveItem('oilcan');
    giveItem('matches');
    state.player.x = 640; state.player.y = 560; state.player.tx = 640; state.player.ty = 560;
  } else if (name === 'lamp') {
    state.scene = 'lamp';
    state.flags.metMarta = true;
    state.flags.lampFilled = true;
    state.flags.lampWicked = true;
    giveItem('matches');
    giveItem('key');
    state.player.x = 170; state.player.y = 560; state.player.tx = 170; state.player.ty = 560;
    say([{ who: '', text: 'Oil in, wick trimmed. The great lamp waits for one thing only: a flame.' }]);
  } else if (name === 'end') {
    state.scene = 'lamp';
    state.flags.metMarta = true;
    state.flags.lampFilled = true;
    state.flags.lampWicked = true;
    state.flags.lampLit = true;
    state.player.x = 640; state.player.y = 560; state.player.tx = 640; state.player.ty = 560;
  }
  refreshInventory();
  refreshGoal();
}

function intro() {
  say([
    { who: '', text: 'Gullrock Lighthouse, first night of the storm season. The great lamp has gone out — and a ship is feeling for the rocks.' },
    { who: 'Wren', text: 'Marta? The lamp room’s dark. What do I do?' },
  ]);
}

function boot() {
  fitCanvas();
  window.addEventListener('resize', fitCanvas);
  canvas.addEventListener('click', onClick);
  canvas.addEventListener('mousemove', onMove);
  canvas.addEventListener('contextmenu', onContext);
  canvas.addEventListener('mouseleave', hideHotLabel);
  initDialog();
  for (const v of ['look', 'talk', 'use']) {
    document.getElementById('verb-' + v).addEventListener('click', () => { setVerb(v); sfx('click'); });
  }
  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'l' || ev.key === 'L') setVerb('look');
    if (ev.key === 't' || ev.key === 'T') setVerb('talk');
    if (ev.key === 'u' || ev.key === 'U' || ev.key === 'Escape') { setVerb('use'); state.selectedItem = null; refreshInventory(); }
  });
  document.getElementById('end-restart').addEventListener('click', () => {
    resetState();
    hideEnd();
    refreshInventory();
    intro();
  });
  refreshInventory();
  refreshGoal();
  const shot = new URLSearchParams(location.search).get('shot');
  if (shot) stageShot(shot);
  else intro();
  requestAnimationFrame(frame);
}

boot();
