const Snd = /* @__PURE__ */ (() => {
  let a, out, mus, nb, on = true, mOn = true, next = 0, st = 0, heat = 0, tm;
  const last = {};
  function init() {
    if (a) {
      if (a.state === "suspended") a.resume();
      return;
    }
    try {
      a = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      return;
    }
    const cp = a.createDynamicsCompressor();
    cp.connect(a.destination);
    out = a.createGain();
    out.gain.value = on ? 0.5 : 0;
    out.connect(cp);
    mus = a.createGain();
    mus.gain.value = mOn ? 0.34 : 0;
    mus.connect(out);
    nb = a.createBuffer(1, a.sampleRate * 0.5, a.sampleRate);
    const d = nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    next = a.currentTime + 0.1;
    tm = setInterval(tick, 60);
  }
  const osc = (f, t, d, v, ty = "square", to, dst = out) => {
    const o = a.createOscillator(), g = a.createGain();
    o.type = ty;
    o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(8e-4, t + d);
    o.connect(g).connect(dst);
    o.start(t);
    o.stop(t + d + 0.02);
  };
  const noi = (t, d, v, f, q = 1, dst = out, ty = "bandpass") => {
    const s = a.createBufferSource(), b = a.createBiquadFilter(), g = a.createGain();
    s.buffer = nb;
    b.type = ty;
    b.frequency.value = f;
    b.Q.value = q;
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(8e-4, t + d);
    s.connect(b).connect(g).connect(dst);
    s.start(t, Math.random() * 0.2, d + 0.02);
  };
  const N = (n) => 440 * Math.pow(2, n / 12), CH = [[-12, 0, 3, 7], [-12, 0, 3, 7], [-5, 2, 7, 11], [-5, 2, 7, 11], [-7, 0, 5, 8], [-12, 0, 3, 7], [-5, 2, 7, 11], [-12, 0, 3, 7]], ME = [12, 0, 10, 12, 15, 0, 12, 10, 11, 0, 7, 11, 14, 0, 11, 7, 8, 0, 12, 8, 7, 0, 3, 7, 11, 0, 8, 7, 12, 0, 0, 0];
  function tick() {
    if (!a || a.state !== "running" || !mOn || document.hidden) {
      if (a) next = a.currentTime + 0.05;
      return;
    }
    while (next < a.currentTime + 0.16) {
      const s = st % 8, bar = (st >> 3) % 8, c = CH[bar], t = next;
      if (s % 4 === 0) osc(N(c[0] - 12), t, 0.26, 0.55, "triangle", 0, mus);
      if (s % 4 === 3) osc(N(c[0] - 5), t, 0.16, 0.4, "triangle", 0, mus);
      if (s % 2 === 0) noi(t, 0.11, 0.3, 6500, 1.5, mus);
      else noi(t, 0.045, 0.2, 8200, 2, mus);
      if (s % 4 === 2) {
        [1, 2, 3].forEach((i) => osc(N(c[i]), t, 0.1, 0.1, "sawtooth", 0, mus));
        noi(t, 0.07, 0.25, 1900, 3, mus);
      }
      if (heat > 0.15) {
        const n = ME[(st >> 0) % 32];
        if (n) osc(N(n), t, 0.15, 0.1, "square", 0, mus);
      }
      if (heat > 0.55 && s % 2 === 1) osc(900, t, 0.05, 0.1, "square", 700, mus);
      if (s === 0 || s === 4) osc(120, t, 0.12, 0.5, "sine", 45, mus);
      next += 0.5 * 60 / (92 + heat * 26);
      st++;
    }
  }
  const ok = (k, gap) => {
    if (!a || !on || a.state !== "running") return false;
    const n = a.currentTime;
    if (n - (last[k] || 0) < gap) return false;
    last[k] = n;
    return true;
  };
  const PEN = [0, 3, 5, 7, 10], P = {
    hit: () => noi(a.currentTime, 0.035, 0.12, 2600, 1),
    crit: () => {
      osc(1300, a.currentTime, 0.07, 0.12, "square", 2200);
    },
    kill: (n) => {
      const i = Math.min(n, 24), k = PEN[i % 5] + 12 * (i / 5 | 0);
      osc(N(k - 12), a.currentTime, 0.12, 0.15, "triangle");
      osc(N(k), a.currentTime + 0.03, 0.1, 0.09, "square");
    },
    place: () => {
      osc(160, a.currentTime, 0.13, 0.4, "sine", 70);
      noi(a.currentTime, 0.06, 0.25, 900);
    },
    card: () => osc(520, a.currentTime, 0.05, 0.1, "triangle", 700),
    no: () => osc(170, a.currentTime, 0.15, 0.14, "sawtooth", 110),
    merge: (n) => [0, 4, 7, 12].slice(0, Math.min(4, n)).forEach((x, i) => osc(N(x + n), a.currentTime + i * 0.06, 0.18, 0.17, "square")),
    recipe: () => [0, 3, 7, 12, 15, 19, 24].forEach((x, i) => osc(N(x), a.currentTime + i * 0.07, 0.3, 0.16, "triangle")),
    boom: () => {
      noi(a.currentTime, 0.45, 0.9, 260, 0.6, out, "lowpass");
      osc(110, a.currentTime, 0.4, 0.6, "sine", 32);
    },
    chan: () => {
      noi(a.currentTime, 0.09, 1, 1700, 0.7);
      osc(210, a.currentTime, 0.2, 0.6, "sine", 48);
    },
    leak: () => osc(330, a.currentTime, 0.4, 0.25, "sawtooth", 80),
    bark: () => {
      osc(420, a.currentTime, 0.09, 0.2, "sawtooth", 240);
      osc(460, a.currentTime + 0.12, 0.08, 0.18, "sawtooth", 250);
    },
    boss: () => [0, -1, -2, -5].forEach((x, i) => osc(N(x - 12), a.currentTime + i * 0.16, 0.3, 0.28, "sawtooth")),
    xp: (n) => osc(N(12 + PEN[n % 5] + 12 * (n / 5 | 0)), a.currentTime, 0.07, 0.07, "triangle"),
    hurt: () => {
      osc(240, a.currentTime, 0.16, 0.3, "sawtooth", 90);
      noi(a.currentTime, 0.1, 0.4, 500, 1);
    },
    level: () => [0, 5, 9, 12, 17].forEach((x, i) => osc(N(x), a.currentTime + i * 0.05, 0.2, 0.15, "square")),
    evolve: () => {
      [0, 4, 7, 11, 12, 16, 19, 24].forEach((x, i) => osc(N(x), a.currentTime + i * 0.08, 0.45, 0.17, "square"));
      noi(a.currentTime + 0.6, 0.5, 0.5, 3e3, 0.5);
    },
    drum: () => noi(a.currentTime, 0.05, 0.3, 1400, 1),
    swish: () => noi(a.currentTime, 0.09, 0.12, 1500, 0.8),
    win: () => [0, 4, 7, 12, 7, 12, 16, 19].forEach((x, i) => osc(N(x), a.currentTime + i * 0.11, 0.3, 0.18, "square")),
    over: () => [0, -2, -4, -5, -12].forEach((x, i) => osc(N(x), a.currentTime + i * 0.2, 0.4, 0.2, "triangle")),
    seal: () => {
      osc(700, a.currentTime, 0.1, 0.2, "square", 200);
    },
    coin: () => {
      osc(N(14), a.currentTime, 0.06, 0.12, "square");
      osc(N(19), a.currentTime + 0.06, 0.14, 0.12, "square");
    },
    splash: () => noi(a.currentTime, 0.12, 0.2, 700, 1),
    sizzle: () => noi(a.currentTime, 0.09, 0.035, 5200, 1)
  }, GAP = { hit: 0.05, crit: 0.06, kill: 0.035, sizzle: 0.15, splash: 0.07, bark: 0.25, xp: 0.03, swish: 0.1, boom: 0.09, place: 0.06, coin: 0.05 };
  return { init, play: (k, n) => {
    if (ok(k, GAP[k] || 0.03)) P[k](n);
  }, heat: (h) => heat += (h - heat) * 0.03, set(s, m) {
    on = s;
    mOn = m;
    if (a) {
      out.gain.value = on ? 0.5 : 0;
      mus.gain.value = mOn ? 0.34 : 0;
    }
  }, pause: (p) => {
    if (a) p ? a.suspend() : a.resume();
  } };
})();
