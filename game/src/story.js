// Story for Keeper's Lantern: every conversation and every puzzle step.
// Marta remembers what Wren has done — her lines change with the flags.

import { state, hasItem, giveItem, takeItem, swapItem } from './state.js';
import { say, toast, refreshInventory, showEnd } from './ui.js';
import { sfx } from './audio.js';

const WREN = 'Wren';
const MARTA = 'Marta';
const NARR = '';

function lines(who, text, choices) {
  return { who, text, choices };
}

// ---- Marta ---------------------------------------------------------------

export function talkToMarta() {
  const f = state.flags;
  if (!f.metMarta) {
    f.metMarta = true;
    say([
      lines(MARTA, 'Wren. You picked a fine night to start, apprentice. The lamp’s gone out, the wind’s rising, and there’s a ship feeling for the rocks out there.'),
      lines(WREN, 'What does the lamp need, Marta?'),
      lines(MARTA, 'Three things, always three. Oil in the reservoir. A fresh wick — the old one’s charred to a nub. And a flame to marry them.'),
      lines(MARTA, 'The oil can’s in the storeroom. Wicks sleep in my drawer. And mind — my hands shake too much for matches now. That part’s yours.'),
    ], [
      { text: 'Where are the wicks again?', next: () => say([lines(MARTA, 'In my dresser drawer, wrapped in oilcloth. It sticks something awful. Bring me a mug of tea first and I’ll fetch the key — a keeper works better warm.')]) },
      { text: 'I’ll see to it.', next: () => say([lines(MARTA, 'Good lad. Mind the stairs — they’re slick as eels tonight.')]) },
    ]);
    return;
  }
  if (f.lampLit) {
    say([lines(MARTA, 'Look at her burn. Forty years I’ve kept that light, and tonight you kept it. The ship’ll find the channel now. Sit down, Wren — you’ve earned the chair by the stove.')]);
    return;
  }
  if (f.teaGiven && !f.drawerOpen && !hasItem('wick')) {
    say([lines(MARTA, 'The tea did its work — here’s the drawer key, ribbon and all. Wicks are inside, wrapped in oilcloth. Mind you take the long one; the short ones are for the cottage lamp.')], null, () => {
      if (!hasItem('key')) { giveItem('key'); refreshInventory(); toast('Got the drawer key'); sfx('pickup'); }
    });
    return;
  }
  const progress = [];
  if (f.lampFilled) progress.push('oil’s in');
  if (f.lampWicked) progress.push('wick’s seated');
  const carrying = state.inventory.length ? ` You’re carrying ${state.inventory.length === 1 ? 'one thing' : state.inventory.length + ' things'} — good, a keeper travels prepared.` : '';
  say([
    lines(MARTA, progress.length
      ? `Progress, I see: ${progress.join(', ')}. ${f.lampWicked ? 'Now she only wants a flame.' : 'Keep at it.'}${carrying}`
      : `Still dark up there, Wren.${carrying} Oil from the storeroom, a wick from my drawer, then a match. In that order, mind — a lit wick with no oil is just a sad smell.`),
  ], [
    { text: 'Tell me about the ship.', next: () => say([lines(MARTA, 'The Marigold, out of Port Sable with a hold full of salt and timber. Her captain trusts our light the way you trust the floor. If she misses the channel she’ll be kindling by morning.')]) },
    { text: 'Back to work.', next: () => say([lines(MARTA, 'That’s the spirit. The storm won’t wait, and neither will she.')]) },
  ]);
}

export function giveTeaToMarta() {
  const f = state.flags;
  takeItem('tea');
  f.teaGiven = true;
  refreshInventory();
  sfx('success');
  say([
    lines(WREN, 'Peppermint, the way you like it. Mind the mug — it’s hot.'),
    lines(MARTA, 'Oh… you remembered the honey. Wren, you sweet boy. Forty years of storms and nobody brought me tea before a lighting. Here — the drawer key. The wicks are yours.'),
  ], null, () => {
    if (!hasItem('key')) { giveItem('key'); refreshInventory(); toast('Got the drawer key'); }
  });
}

// ---- Cottage -------------------------------------------------------------

export function useStove() {
  if (hasItem('kettlefull')) {
    swapItem('kettlefull', 'tea');
    refreshInventory();
    sfx('success');
    say([lines(NARR, 'You set the kettle on the iron stove. In a minute it sings, and the cottage smells of peppermint and honey. You pour a mug for Marta.')]);
    toast('Brewed a mug of tea');
    return;
  }
  if (!state.flags.tookKettle) {
    state.flags.tookKettle = true;
    giveItem('kettle');
    refreshInventory();
    sfx('pickup');
    say([lines(NARR, 'You take Marta’s kettle from the stove. Empty. The pump in the yard will fill it.')]);
    toast('Took the kettle');
    return;
  }
  say([lines(NARR, 'The stove ticks and glows. It would boil a kettle nicely, if the kettle had water in it.')]);
}

export function useMantel() {
  if (!state.flags.tookMatches) {
    state.flags.tookMatches = true;
    giveItem('matches');
    refreshInventory();
    sfx('pickup');
    say([lines(NARR, 'On the mantel: a tin of storm matches, waxed against the damp. Three left. You pocket the tin.')]);
    toast('Took the matches');
    return;
  }
  say([lines(NARR, 'Dust, a chipped cup, and forty years of tide tables. Nothing else up here.')]);
}

export function useDrawer() {
  const f = state.flags;
  if (f.drawerOpen) {
    if (!hasItem('wick') && !f.lampWicked) {
      giveItem('wick');
      refreshInventory();
      sfx('pickup');
      say([lines(NARR, 'Inside, wrapped in oilcloth: a row of woven wicks. You take the long one, as Marta said.')]);
      toast('Took a lamp wick');
    } else {
      say([lines(NARR, 'The drawer holds oilcloth, spare glass, and a button that has waited twenty years for its coat.')]);
    }
    return;
  }
  if (hasItem('key')) {
    f.drawerOpen = true;
    sfx('unlock');
    say([lines(NARR, 'The little iron key turns with a clunk. The drawer sighs open on its runners.')]);
    return;
  }
  sfx('locked');
  say([lines(NARR, 'Locked, and stuck besides. Marta keeps the key — and Marta, at this hour, runs on tea.')]);
}

export function lookWindowCottage() {
  state.flags.sawShip = true;
  say([lines(NARR, 'Rain needling the glass. Far out, a single ship’s light rises and falls with the swell — closer than it should be, and hunting for a light that isn’t there.')]);
}

// ---- Yard ----------------------------------------------------------------

export function useOilCan() {
  if (!state.flags.tookOil) {
    state.flags.tookOil = true;
    giveItem('oilcan');
    refreshInventory();
    sfx('pickup');
    say([lines(NARR, 'The brass oil can, full and heavy. Good oil, the pale kind that burns clean.')]);
    toast('Took the oil can');
    return;
  }
  say([lines(NARR, 'The shelf holds rope, a spare chimney glass, and a tin of polish. The oil can is already in your satchel.')]);
}

export function useBarrels() {
  say([lines(NARR, 'Two barrels of lamp oil, sealed and stencilled GULLROCK. The can in the storeroom is already filled from them — Marta is thorough that way.')]);
}

export function usePump() {
  if (hasItem('kettle')) {
    swapItem('kettle', 'kettlefull');
    refreshInventory();
    sfx('water');
    say([lines(NARR, 'The pump handle squeals, then water rushes cold and clear. You fill the kettle to the brim.')]);
    toast('Filled the kettle');
    return;
  }
  if (hasItem('kettlefull')) {
    say([lines(NARR, 'The kettle is already full. Any more water and you’d be wearing it.')]);
    return;
  }
  say([lines(NARR, 'The yard pump. It draws sweet water from the rock cistern — if you had something to carry it in.')]);
}

export function lookShip() {
  state.flags.sawShip = true;
  say([lines(NARR, 'The Marigold, riding the swell with her lamp lit, feeling for the channel between the Gullrock teeth. Every minute the tower stays dark, she drifts closer to the rocks.')]);
}

// ---- Lamp room -----------------------------------------------------------

export function useLamp() {
  const f = state.flags;
  if (f.lampLit) {
    say([lines(NARR, 'The great lamp burns steady and bright, throwing its beam across the water in a slow, patient sweep.')]);
    return;
  }
  if (state.selectedItem === 'oilcan' || (!f.lampFilled && hasItem('oilcan') && !state.selectedItem)) {
    f.lampFilled = true;
    takeItem('oilcan');
    refreshInventory();
    sfx('pour');
    say([lines(NARR, 'You pour the oil in a slow spiral. The gauge needle climbs to FULL and settles, satisfied.')]);
    toast('Lamp filled with oil');
    return;
  }
  if (state.selectedItem === 'wick' || (f.lampFilled && !f.lampWicked && hasItem('wick') && !state.selectedItem)) {
    f.lampWicked = true;
    takeItem('wick');
    refreshInventory();
    sfx('click');
    say([lines(NARR, 'You seat the fresh wick and trim it level, the way the logbook insists. It stands white and ready.')]);
    toast('Wick seated');
    return;
  }
  if (state.selectedItem === 'matches' || (f.lampFilled && f.lampWicked && hasItem('matches') && !state.selectedItem)) {
    if (!f.lampFilled) { say([lines(NARR, 'A match to an empty lamp would only light your eyebrows. Oil first.')]); return; }
    if (!f.lampWicked) { say([lines(NARR, 'There is nothing for a flame to hold on to — the old wick is charred to a nub. It needs a fresh one.')]); return; }
    f.lampLit = true;
    sfx('ignite');
    say([
      lines(NARR, 'The match flares. You touch it to the wick — and the great lamp blooms into light, filling the glass room with gold.'),
      lines(NARR, 'Out on the water, the Marigold’s lamp answers with two short flashes: seen, understood, turning for the channel.'),
    ], null, () => {
      const mins = Math.max(1, Math.round((Date.now() - state.startedAt) / 60000));
      showEnd(`Gullrock burns again. The Marigold finds the channel and rides out the storm in safe water, and Marta — tea in hand — watches your light sweep the sea the way hers did for forty years. You lit the lamp in about ${mins} minute${mins === 1 ? '' : 's'}.`);
    });
    return;
  }
  const needs = [];
  if (!f.lampFilled) needs.push('oil');
  if (!f.lampWicked) needs.push('a fresh wick');
  if (f.lampFilled && f.lampWicked) needs.push('a flame');
  say([lines(NARR, `The great lamp, cold and dark. Its reservoir gauge reads ${f.lampFilled ? 'FULL' : 'EMPTY'}, and the wick is ${f.lampWicked ? 'fresh and trimmed' : 'a charred nub'}. It still needs ${needs.join(' and ')}.`)]);
}

export function useLogbook() {
  say([
    lines(NARR, 'The keeper’s logbook, open at tonight’s page. Marta’s hand, shaky but firm:'),
    lines(NARR, '“Lamp out at dusk. Wind NE, rising. Marigold expected. Wren to light — his hands are steadier than mine now. Oil, wick, flame. In that order.”'),
  ]);
}

export function useBench() {
  say([lines(NARR, 'A workbench: trimming scissors, a spare chimney glass, and a row of polished reflectors. Everything a keeper needs except the one thing the lamp is missing.')]);
}

export function lookWindowLamp() {
  state.flags.sawShip = true;
  say([lines(NARR, state.flags.lampLit
    ? 'Below, the Marigold rides the channel with your light on her sails. The storm can do its worst now.'
    : 'The storm is on the glass like a fist. The Marigold’s light pitches out there, waiting for yours.')]);
}

// ---- Look text ------------------------------------------------------------

export const LOOK_TEXT = {
  marta: 'Marta Ellery, keeper of Gullrock for forty years. Her hands shake, but her memory for tides — and for people — does not.',
  stove: 'An iron stove, ticking with heat. Marta keeps it lit through every storm, “for morale,” she says.',
  mantel: 'The mantel shelf: tide tables, a chipped cup, and a tin of storm matches.',
  drawer: 'Marta’s dresser drawer. Locked. The tag on its key, wherever it is, probably says WICKS.',
  window: 'A storm window, rattling in its frame.',
  'door-yard': 'The cottage door. The yard — and the tower — are through it.',
  oilcan: 'A brass oil can on the storeroom shelf, filled and ready.',
  barrels: 'Sealed barrels of lamp oil, stencilled GULLROCK.',
  pump: 'A hand pump over the rock cistern. The handle squeals like a gull.',
  'tower-door': 'The iron door at the tower’s foot. The stairs inside climb to the lamp room.',
  ship: 'A ship’s light on the horizon, rising and falling with the swell.',
  'door-cottage': 'The cottage door, lamplight in its little window.',
  lamp: 'The great lamp of Gullrock: brass, glass, and a Fresnel lens older than the cottage.',
  logbook: 'The keeper’s logbook on its lectern, open at tonight’s page.',
  bench: 'A workbench with trimming scissors and spare glass.',
  stairs: 'Iron stairs spiralling down to the yard.',
};

export function lookAt(id) {
  const text = LOOK_TEXT[id];
  if (text) say([lines(NARR, text)]);
}
