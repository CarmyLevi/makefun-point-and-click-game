// Inventory items for Keeper's Lantern: what Wren can carry in the satchel.
// Each item has a small inline SVG icon (drawn, never loaded) and a short
// description the Look verb reads aloud.

export const ITEMS = {
  oilcan: {
    name: 'Oil can',
    look: 'A brass oil can, full of lamp oil. It sloshes when you tilt it.',
    icon: '<svg viewBox="0 0 40 40"><path d="M14 12h12l3 6v16H11V18z" fill="#c9973f" stroke="#5e4416" stroke-width="2"/><path d="M20 12V6M20 6l9-3" stroke="#5e4416" stroke-width="3" fill="none"/><rect x="16" y="22" width="8" height="6" fill="#8a5f1d"/></svg>',
  },
  kettle: {
    name: 'Kettle',
    look: 'Marta’s dented kettle. Empty, and humming faintly when the wind finds the spout.',
    icon: '<svg viewBox="0 0 40 40"><path d="M10 16h20l-2 16H12z" fill="#7d8aa0" stroke="#33404f" stroke-width="2"/><path d="M30 20l7-5-1 8z" fill="#7d8aa0" stroke="#33404f" stroke-width="2"/><path d="M12 16c2-6 14-6 16 0" fill="none" stroke="#33404f" stroke-width="2"/><rect x="17" y="7" width="6" height="4" fill="#33404f"/></svg>',
  },
  kettlefull: {
    name: 'Kettle of water',
    look: 'The kettle, full of cold pump water. Heavy enough to make your arm complain.',
    icon: '<svg viewBox="0 0 40 40"><path d="M10 16h20l-2 16H12z" fill="#7d8aa0" stroke="#33404f" stroke-width="2"/><path d="M30 20l7-5-1 8z" fill="#7d8aa0" stroke="#33404f" stroke-width="2"/><path d="M12 16c2-6 14-6 16 0" fill="none" stroke="#33404f" stroke-width="2"/><path d="M14 26c3-2 9-2 12 0" stroke="#5db7e8" stroke-width="3" fill="none"/></svg>',
  },
  tea: {
    name: 'Mug of tea',
    look: 'A steaming mug of Marta’s peppermint tea. It smells like a garden after rain.',
    icon: '<svg viewBox="0 0 40 40"><path d="M9 14h20v14a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6z" fill="#b8542f" stroke="#5e2a14" stroke-width="2"/><path d="M29 18h4a5 5 0 0 1 0 10h-4" fill="none" stroke="#5e2a14" stroke-width="2"/><path d="M15 10c0-3 3-3 3-6M22 10c0-3 3-3 3-6" stroke="#d9d9d9" stroke-width="2" fill="none"/></svg>',
  },
  wick: {
    name: 'Lamp wick',
    look: 'A fresh woven wick, still smelling of the drawer it slept in.',
    icon: '<svg viewBox="0 0 40 40"><path d="M20 34V16" stroke="#e8dcc0" stroke-width="6"/><path d="M20 16c-5-4-4-10 0-13 4 3 5 9 0 13z" fill="#ffb84d" stroke="#a86a12" stroke-width="1.5"/><path d="M14 34h12" stroke="#5e4416" stroke-width="3"/></svg>',
  },
  matches: {
    name: 'Matches',
    look: 'A tin of storm matches. Three left. The heads are waxed against the damp.',
    icon: '<svg viewBox="0 0 40 40"><rect x="8" y="12" width="24" height="18" rx="2" fill="#8a3b2e" stroke="#4a1f16" stroke-width="2"/><path d="M14 12V6M20 12V5M26 12V6" stroke="#e8dcc0" stroke-width="3"/><circle cx="14" cy="5" r="2.4" fill="#e84d3d"/><circle cx="20" cy="4" r="2.4" fill="#e84d3d"/><circle cx="26" cy="5" r="2.4" fill="#e84d3d"/></svg>',
  },
  key: {
    name: 'Drawer key',
    look: 'A small iron key with a ribbon tied through its bow. Marta’s handwriting on the tag: “WICKS”.',
    icon: '<svg viewBox="0 0 40 40"><circle cx="13" cy="20" r="7" fill="none" stroke="#c9973f" stroke-width="3"/><path d="M19 20h15M29 20v6M34 20v8" stroke="#c9973f" stroke-width="3" fill="none"/><path d="M10 13c-3-4-1-8 3-8" stroke="#b8542f" stroke-width="2" fill="none"/></svg>',
  },
};

export function itemName(id) {
  return ITEMS[id]?.name ?? id;
}

export function itemLook(id) {
  return ITEMS[id]?.look ?? '';
}

export function itemIcon(id) {
  return ITEMS[id]?.icon ?? '';
}
