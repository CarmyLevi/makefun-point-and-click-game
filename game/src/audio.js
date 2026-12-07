// Sound for Keeper's Lantern: all synthesized with WebAudio, nothing loaded.
// A low wash of waves under everything, and small honest clicks for actions.

let ctx = null;
let started = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function startAmbience() {
  const ac = ensure();
  if (!ac || started) return;
  started = true;
  // wave wash: filtered noise, slowly breathing
  const len = ac.sampleRate * 2;
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ac.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const filter = ac.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  const gain = ac.createGain();
  gain.gain.value = 0.05;
  const lfo = ac.createOscillator();
  lfo.frequency.value = 0.09;
  const lfoGain = ac.createGain();
  lfoGain.gain.value = 0.025;
  lfo.connect(lfoGain);
  lfoGain.connect(gain.gain);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(ac.destination);
  src.start();
  lfo.start();
}

function tone(freq, dur, type = 'sine', vol = 0.12, when = 0) {
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + when;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(g);
  g.connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export function sfx(name) {
  switch (name) {
    case 'click': tone(660, 0.07, 'triangle', 0.08); break;
    case 'pickup': tone(523, 0.1, 'triangle', 0.1); tone(784, 0.14, 'triangle', 0.1, 0.07); break;
    case 'success': tone(523, 0.12, 'sine', 0.12); tone(659, 0.12, 'sine', 0.12, 0.1); tone(784, 0.2, 'sine', 0.12, 0.2); break;
    case 'locked': tone(180, 0.12, 'square', 0.06); tone(150, 0.16, 'square', 0.06, 0.1); break;
    case 'unlock': tone(440, 0.08, 'triangle', 0.1); tone(880, 0.16, 'triangle', 0.1, 0.08); break;
    case 'water': tone(300, 0.3, 'sine', 0.08); tone(420, 0.35, 'sine', 0.06, 0.08); break;
    case 'pour': tone(240, 0.4, 'sine', 0.07); tone(320, 0.4, 'sine', 0.05, 0.1); break;
    case 'ignite': tone(196, 0.5, 'sine', 0.14); tone(392, 0.6, 'sine', 0.12, 0.12); tone(587, 0.8, 'sine', 0.1, 0.25); break;
    case 'step': tone(140 + Math.random() * 30, 0.05, 'sine', 0.03); break;
    default: break;
  }
}
