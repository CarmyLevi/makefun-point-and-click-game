// UI for Keeper's Lantern: the dialogue box, the satchel strip, toasts.
// The canvas paints the world; this module owns everything in the DOM.

import { state, goalText } from './state.js';
import { itemName, itemIcon, itemLook } from './inventory.js';
import { sfx } from './audio.js';

const $ = (id) => document.getElementById(id);

let queue = [];
let pendingChoices = null;
let onDone = null;
let typeTimer = null;

export function say(linesArr, choices = null, done = null) {
  queue = [...linesArr];
  pendingChoices = choices;
  onDone = done;
  state.dialog = true;
  showNextLine();
}

function showNextLine() {
  const box = $('dialog');
  const line = queue.shift();
  if (!line) {
    if (pendingChoices && pendingChoices.length) {
      renderChoices(pendingChoices);
      pendingChoices = null;
      return;
    }
    closeDialog();
    return;
  }
  box.style.display = 'block';
  $('dlg-who').textContent = line.who || '';
  $('dlg-choices').innerHTML = '';
  $('dlg-next').style.display = 'block';
  typeLine(line.text);
  announce(line.text);
}

function typeLine(text) {
  const el = $('dlg-line');
  el.textContent = '';
  clearInterval(typeTimer);
  let i = 0;
  typeTimer = setInterval(() => {
    i += 2;
    el.textContent = text.slice(0, i);
    if (i >= text.length) clearInterval(typeTimer);
  }, 12);
  el.onclick = () => {
    clearInterval(typeTimer);
    el.textContent = text;
  };
}

function renderChoices(choices) {
  const wrap = $('dlg-choices');
  wrap.innerHTML = '';
  $('dlg-next').style.display = 'none';
  $('dlg-who').textContent = 'Wren';
  $('dlg-line').textContent = '…';
  for (const c of choices) {
    const b = document.createElement('button');
    b.textContent = c.text;
    b.onclick = () => {
      sfx('click');
      wrap.innerHTML = '';
      pendingChoices = null;
      c.next();
    };
    wrap.appendChild(b);
  }
}

function closeDialog() {
  $('dialog').style.display = 'none';
  state.dialog = null;
  const done = onDone;
  onDone = null;
  if (done) done();
  refreshGoal();
}

export function dialogOpen() {
  return state.dialog != null;
}

export function initDialog() {
  $('dlg-next').addEventListener('click', () => {
    sfx('click');
    showNextLine();
  });
}

export function refreshInventory(onPick) {
  const wrap = $('inv-items');
  wrap.innerHTML = '';
  if (!state.inventory.length) {
    const s = document.createElement('span');
    s.className = 'inv-empty';
    s.textContent = 'empty — for now';
    wrap.appendChild(s);
  }
  for (const id of state.inventory) {
    const d = document.createElement('div');
    d.className = 'inv-item' + (state.selectedItem === id ? ' selected' : '');
    d.innerHTML = itemIcon(id) + '<span>' + itemName(id) + '</span>';
    d.title = itemLook(id);
    d.addEventListener('click', () => {
      sfx('click');
      state.selectedItem = state.selectedItem === id ? null : id;
      refreshInventory(onPick);
      if (onPick) onPick(id);
    });
    wrap.appendChild(d);
  }
  refreshGoal();
}

export function refreshGoal() {
  $('goal').textContent = goalText();
}

let toastTimer = null;
export function toast(text) {
  const el = $('toast');
  el.textContent = text;
  el.style.display = 'block';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.style.display = 'none'; }, 2600);
  announce(text);
}

export function announce(text) {
  $('status').textContent = text;
}

export function showEnd(text) {
  $('end-text').textContent = text;
  $('endscreen').style.display = 'flex';
}

export function hideEnd() {
  $('endscreen').style.display = 'none';
}

export function setVerb(v) {
  state.verb = v;
  for (const name of ['look', 'talk', 'use']) {
    $('verb-' + name).classList.toggle('active', name === v);
  }
}

export function showHotLabel(html, x, y) {
  const el = $('hotlabel');
  el.innerHTML = html;
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  el.style.display = 'block';
}

export function hideHotLabel() {
  $('hotlabel').style.display = 'none';
}
