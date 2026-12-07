// Game state for Keeper's Lantern: one plain object the whole game reads.
// Flags remember everything Wren has done, so Marta can react to it later.

export function freshState() {
  return {
    scene: 'cottage',
    verb: 'use',
    selectedItem: null,
    inventory: [],
    flags: {
      metMarta: false,
      askedLamp: false,
      askedTea: false,
      teaGiven: false,
      drawerOpen: false,
      lampFilled: false,
      lampWicked: false,
      lampLit: false,
      tookOil: false,
      tookKettle: false,
      tookMatches: false,
      sawShip: false,
      ended: false,
    },
    player: { x: 420, y: 560, tx: 420, ty: 560, facing: 1, walking: false, pending: null },
    dialog: null,
    startedAt: Date.now(),
  };
}

export const state = freshState();

export function resetState() {
  const s = freshState();
  for (const k of Object.keys(state)) delete state[k];
  Object.assign(state, s);
}

export function hasItem(id) {
  return state.inventory.includes(id);
}

export function giveItem(id) {
  if (!hasItem(id)) state.inventory.push(id);
}

export function takeItem(id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}

export function swapItem(from, to) {
  const i = state.inventory.indexOf(from);
  if (i >= 0) state.inventory[i] = to;
  else giveItem(to);
  if (state.selectedItem === from) state.selectedItem = to;
}

export function goalText() {
  const f = state.flags;
  if (f.lampLit) return 'The lamp burns. Gullrock is safe tonight.';
  if (!f.metMarta) return 'The lamp is out and a storm is coming. Ask Marta what the lamp needs.';
  if (!f.lampFilled && !f.tookOil) return 'The lamp needs oil, a fresh wick, and a light. Start with the oil can in the storeroom.';
  if (!f.lampFilled) return 'Carry the oil up to the lamp room and fill the lamp.';
  if (!f.lampWicked) return 'The lamp is full but wickless. Wicks sleep in Marta’s drawer.';
  return 'Oil and wick are ready. All the lamp needs now is a flame.';
}
