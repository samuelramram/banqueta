var _a, _b, _c, _d;
{
  let size2 = function() {
    d = Math.min(2, devicePixelRatio || 1);
    const W2 = cv.clientWidth, H = cv.clientHeight;
    if (!W2) return;
    const nu = Math.round(Math.min(86, Math.max(34, Math.sqrt(W2 * H) / 12.6)) * d);
    w = cv.width = W2 * d;
    h = cv.height = H * d;
    const mp = G ? G.map : 0;
    if (nu !== u || !blk.length || blk.m !== mp) {
      u = nu;
      blk.m = mp;
      const bu = Math.min(u, 96);
      blk[0] = Art.block(bu, 0, mp);
      blk[1] = Art.block(bu, 1, mp);
    }
    if (G) G.R = hyp(w, h) / u / 2 + 0.8;
  }, drain2 = function() {
    var _a2, _b2;
    let hits = 0;
    for (const e of G.ev) switch (e.k) {
      case "hit":
        hits++;
        if (e.cr) {
          if (M.num && Math.random() < (hits > 6 ? 0.15 : 0.6)) txt(e.x, e.y, Math.round(e.d) + "!", "#ffc928", 0.33, 0.5);
          Snd.play("crit");
          if (hits < 9) spark(e.x, e.y, 3, "#ffc928");
        } else {
          if (M.num && Math.random() < (hits > 6 ? 0.05 : 0.25)) txt(e.x, e.y, Math.round(e.d), "#fff", 0.26, 0.45);
          Snd.play("hit");
        }
        break;
      case "kill": {
        spark(e.x, e.y, Math.min(3 + e.combo / 25, 9) + (e.boss ? 50 : e.el ? 20 : 0), ["#d42a1c", "#ff6a4a", "#8bc53f"], 2.4 + Math.min(e.combo, 200) * 0.01, 0.07);
        if (dead.length < 60) dead.push({ x: e.x, y: e.y, id: e.id, t: 0.22 });
        Snd.play("kill", Math.min(24, e.combo / 6 | 0));
        if (YELL[e.combo] && !e.boss) shout(YELL[e.combo], [100, 250, 500, 1e3].includes(e.combo) ? "Fiebre: atacas al doble por 6 segundos" : "Combo de " + e.combo);
        if (e.id === "dorado") {
          shout("\xA1CAY\xD3 LA QUINCENA!", "Recoge la feria antes de que se arrepienta");
          Snd.play("win");
        }
        if (e.el) {
          sh(0.15);
          Snd.play("boom");
        }
        if (e.boss) {
          slow = RM ? 0 : 1;
          stop = 0.14;
          sh(0.5);
          flash = 0.6;
          fc = "255,250,230";
          Snd.play("boom");
          ring(e.x, e.y, 7, "#fff", 0.8);
          shout("\xA1A CHINGAR A SU MADRE!", E[e.id].n + " fuera de aqu\xED", 2.4);
        }
        break;
      }
      case "xp":
        if (performance.now() - xpt > 500) xpn = 0;
        xpt = performance.now();
        xpn++;
        Snd.play("xp", Math.min(24, xpn >> 1));
        break;
      case "coin":
        Snd.play("coin");
        break;
      case "heal":
        Snd.play("merge", 3);
        txt(G.x, G.y, "+" + (e.c || 25), "#8bdf4a", 0.5, 1);
        ring(G.x, G.y, 1.2, "#8bdf4a");
        break;
      case "mag":
        Snd.play("recipe");
        ring(G.x, G.y, 9, "#ff6fb0", 0.7, 0);
        shout("\xA1IM\xC1N!", "Todo pa' ac\xE1", 1);
        break;
      case "crate":
        Snd.play("place");
        spark(e.x, e.y, 14, ["#c98a45", "#7a4a1e", "#e8b06a"], 4, 0.09);
        break;
      case "hurt":
        sh(0.22);
        flash = 0.35;
        fc = "229,25,80";
        Snd.play("hurt");
        try {
          (_a2 = navigator.vibrate) == null ? void 0 : _a2.call(navigator, 30);
        } catch {
        }
        break;
      case "slash":
        rg.push({ x: G.x, y: G.y, r: e.r, c: "#fff", t: 0.17, T: 0.17, arc: e.n > 8 ? 9 : e.a, fo: 1 });
        if (e.n === 2) rg.push({ x: G.x, y: G.y, r: e.r, c: "#fff", t: 0.17, T: 0.17, arc: e.a + Math.PI, fo: 1 });
        Snd.play("swish");
        break;
      case "nova":
        ring(G.x, G.y, e.r, "#fff6df", 0.4, 0, 1);
        ring(G.x, G.y, e.r * 0.97, "#cfeef0", 0.3, 1, 1);
        if (!e.ev) Snd.play("splash");
        break;
      case "splash":
        ring(e.x, e.y, e.r, "#ff4a2a", 0.3, 1);
        Snd.play("splash");
        break;
      case "bite":
        spark(e.x, e.y, 2, "#fff", 2);
        Snd.play("bark");
        break;
      case "boom":
        ring(e.x, e.y, e.r, "#ff9a14", 0.4, 1);
        ring(e.x, e.y, e.r * 0.7, "#fff3b8", 0.26, 1);
        spark(e.x, e.y, 16, ["#ff7a1a", "#ffe04a", "#d42a1c"], 6, 0.11);
        sh(e.r > 4 ? 0.4 : 0.12);
        Snd.play("boom");
        break;
      case "crash":
        ring(e.x, e.y, e.r, "#ffa640", 0.4, 1);
        spark(e.x, e.y, 16, ["#c0642b", "#9c4a22", "#ffd27a"], 5, 0.1);
        sh(0.14);
        Snd.play("boom");
        break;
      case "chan":
        rg.push({ x: e.x, y: e.y, r: 1, c: "#19cdbb", t: 0.22, T: 0.22 });
        Snd.play("hit");
        break;
      case "ult": {
        const h2 = e.h;
        stop = 0.08;
        sh(0.42);
        flash = 0.35;
        fc = h2 === "guera" ? "255,140,40" : "255,250,230";
        Snd.play(h2 === "guera" || h2 === "catrin" ? "boom" : "chan");
        const c = { guera: "#ff7a1a", catrin: "#e5197d" }[h2] || "#19cdbb";
        ring(G.x, G.y, e.r, c, 0.5, 1);
        ring(G.x, G.y, e.r, "#fff", 0.6);
        if (h2 === "chuy") sp.push({ x: G.x, y: G.y, t: 0.55 });
        spark(G.x, G.y, 40, h2 === "guera" ? ["#ff7a1a", "#ffe04a", "#d42a1c"] : [c, "#fff", "#e5197d"], 9, 0.1);
        txt(G.x, G.y - 0.6, pick(h2 === "guera" ? ["\xA1ARDAN, CABRONES!", "\xA1A LA LUMBRE!"] : h2 === "catrin" ? ["\xA1A BAILAR, CABRONES!", "\xA1YA LES TOCABA!"] : h2 === "concha" ? ["\xA1LES VA A LLOVER!", "\xA1YA ME HARTARON!"] : ["\xA1TOMEN, CABRONES!", "\xA1PLAAAF!", "\xA1A DORMIR!"]), "#fff", 0.6, 1.1);
        break;
      }
      case "dash":
        sh(0.25);
        Snd.play("chan");
        txt(G.x, G.y - 0.6, pick(["\xA1\xC1BRANSE A LA VERGA!", "\xA1AH\xCD VOY!"]), "#fff", 0.6, 1);
        break;
      case "cae":
        rg.push({ x: e.x, y: e.y, r: 1.5, c: "#19cdbb", t: 0.3, T: 0.3, f: 1 });
        if (sp.length < 14) sp.push({ x: e.x, y: e.y, t: 0.5, z: 0.35 });
        sh(0.1);
        Snd.play("chan");
        break;
      case "ultres":
        txt(G.x, G.y - 1.3, (e.n ? e.n + (e.n > 1 ? " tumbados" : " tumbado") : e.g + " golpeados") + (e.b >= 0 ? " \xB7 jefe \u2212" + Math.round(e.b * 100) + "%" : ""), "#7ff0e4", 0.5, 1.7);
        break;
      case "block":
        spark(e.x, e.y, 7, ["#ff6fb0", "#fff"], 4);
        txt(e.x, e.y, "\xA1Tapado!", "#ff8fc4", 0.32, 0.6);
        Snd.play("hit");
        break;
      case "sweep":
        Snd.play("swish");
        break;
      case "auxilio":
        shout("\xA1Un chal\xE1n en apuros!", "Llega con " + e.n + " y qu\xE9date a su lado", 2.8, "#b9e670");
        Snd.play("seal");
        break;
      case "chalan":
        shout("\xA1" + e.n + " se une!", "Si aguanta sin caer, sube de rango", 2.6, "#b9e670");
        Snd.play("recipe");
        ring(G.al.x, G.al.y, 3, "#b9e670", 0.6, 1);
        break;
      case "alfue":
        shout("Se lo llevaron", "Luego aparece otro", 1.4);
        break;
      case "rango":
        shout("\xA1" + e.n + " ya es " + RK[e.rk][0] + "!", RK[e.rk][1], 2.4, "#b9e670");
        Snd.play("evolve");
        ring(e.x, e.y, 3, "#ffc928", 0.6, 1);
        spark(e.x, e.y, 30, Art.PC, 6, 0.09);
        break;
      case "alcae":
        shout("\xA1Cay\xF3 " + e.n + "!", e.b ? "Pierde un rango y vuelve en 9 segundos" : "Vuelve en 9 segundos", 1.8, "#ff6fb0");
        Snd.play("hurt");
        break;
      case "grito":
        ring(e.x, e.y, 3.2, "#b9e670", 0.4);
        txt(e.x, e.y - 0.4, "\xA1\xD3RALE!", "#b9e670", 0.5, 0.9);
        Snd.play("bark");
        break;
      case "ofr":
        shout("Apareci\xF3 una ofrenda", "Aguanta adentro 3 segundos: cura y carga la chancla", 2.4, "#ffb93a");
        Snd.play("recipe");
        break;
      case "ofrok":
        Snd.play("evolve");
        ring(e.x, e.y, 5, "#ffb93a", 0.7, 1);
        spark(e.x, e.y, 40, ["#ff9a14", "#ffb93a", "#fff"], 7, 0.1);
        txt(G.x, G.y, "+30", "#8bdf4a", 0.5, 1);
        break;
      case "fever":
        Snd.play("level");
        break;
      case "saint":
        shout("\xA1MILAGRO!", "El santo te levant\xF3. Uno por noche, g\xFCey", 2.2);
        flash = 0.8;
        fc = "255,250,230";
        Snd.play("evolve");
        ring(G.x, G.y, 5, "#ffe58a", 0.8, 1);
        break;
      case "firew":
        ring(e.x, e.y, e.r, pick(["#ff6fb0", "#ffc928", "#19cdbb"]), 0.35, 1);
        spark(e.x, e.y, 9, ["#ff6fb0", "#ffc928", "#19cdbb", "#fff"], 5, 0.07);
        Snd.play("boom");
        break;
      case "torito":
        shout("\xA1TORITO!", "Qu\xEDtate de la franja", 1.3, "#ffc928");
        Snd.play("seal");
        break;
      case "modok": {
        M.est++;
        M.mi++;
        M.rn = false;
        const l = Object.keys(LOOK).find((k) => !LOOK[k][2] && LOOK[k][1] === M.est);
        saveM();
        shout("\xA1RETO CUMPLIDO!", "Ganaste una estampa." + (l ? " Nuevo look: " + LOOK[l][0] : " Ya llevas " + M.est), 3);
        Snd.play("evolve");
        ring(G.x, G.y, 6, "#ffc928", 0.8, 1);
        spark(G.x, G.y, 50, Art.PC, 8, 0.1);
        break;
      }
      case "evolve":
        break;
      case "boss":
        Snd.play("boss");
        shout(E[e.id].n, E[e.id].tip, 3.4, "#ff6fb0");
        sh(0.2);
        break;
      case "elite":
        shout("Viene un pesado", "Trae hielera: t\xFAmbalo y \xE1brela", 1.8, "#7ff0e4");
        Snd.play("seal");
        break;
      case "gold":
        shout("\xA1Le cay\xF3 la quincena!", "Alc\xE1nzalo antes de que se pele", 1.7);
        Snd.play("coin");
        break;
      case "gone":
        shout("Se pel\xF3 el de la quincena", "Ni pedo", 1.2);
        break;
      case "event":
        shout(e.t, "", 1.1, "#fff6df");
        Snd.play("drum");
        break;
      case "seal":
        shout("\xA1CLAUSURADO!", (W[e.w].ev && ((_b2 = G.w.find((w2) => w2.k === e.w)) == null ? void 0 : _b2.ev) ? W[e.w].ev.n : W[e.w].n) + " fuera. Tumba gente para arrancar el sello", 1.6, "#ff6fb0");
        Snd.play("seal");
        break;
      case "say":
        txt(e.x, e.y - 0.9, e.t, "#ffe58a", 0.4, 1.8);
        break;
      case "revive":
        stop = 0.12;
        sh(0.3);
        Snd.play("boss");
        shout('"\xA1La \xFAltima y nos vamos!"', "Se volvi\xF3 a parar el hijo de la chingada", 2.4, "#ff6fb0");
        break;
      case "bottle":
        ring(e.x, e.y, e.r, "#8a4a12", 0.35, 1);
        spark(e.x, e.y, 10, ["#8a4a12", "#fff3cf", "#ffc928"], 4);
        Snd.play("splash");
        break;
      case "poof":
        spark(e.x, e.y, 6, Art.PC, 4);
        Snd.play("kill", 12);
        break;
      case "over":
        sh(0.5);
        Snd.play("over");
        break;
    }
    G.ev.length = 0;
  }, draw2 = function(dt, now) {
    var _a2;
    const k = now / 1e3;
    cx += (G.x + G.mx * 0.5 - cx) * Math.min(1, dt * 7);
    cy += (G.y + G.my * 0.5 - cy) * Math.min(1, dt * 7);
    let ox = w / 2 - cx * u, oy = h * 0.52 - cy * u;
    if (shake > 0) {
      ox += (Math.random() - 0.5) * shake * u;
      oy += (Math.random() - 0.5) * shake * u;
      shake = Math.max(0, shake - dt * 1.2);
    }
    ox = Math.round(ox);
    oy = Math.round(oy);
    const px = (v) => v * u + ox, py = (v) => v * u + oy, L = Art.CH * u, vis = (X, Y, m = 1.2) => X > -m * u && Y > -m * u && X < w + m * u && Y < h + m * u;
    x.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = Math.floor(-ox / L); i * L + ox < w; i++) for (let j = Math.floor(-oy / L); j * L + oy < h; j++) x.drawImage(blk[(i * 7 + j * 3 & 1023) % 3 === 0 ? 0 : 1], i * L + ox, j * L + oy, L + 1, L + 1);
    const n = Math.min(1, G.t / S.END);
    x.fillStyle = n < 0.75 ? `rgba(30,8,70,${0.22 * (1 - n / 0.75)})` : `rgba(255,150,60,${(n - 0.75) * 0.7})`;
    x.fillRect(0, 0, w, h);
    for (const z of G.zn) {
      x.globalAlpha = Math.min(1, z.t * 2) * (G.zn.length > 12 ? 0.26 : 0.5);
      x.fillStyle = "#c4261a";
      x.beginPath();
      x.ellipse(px(z.x), py(z.y), z.r * u, z.r * u * 0.8, 0, 0, TAU);
      x.fill();
      x.fillStyle = "#ff6a2a";
      x.beginPath();
      x.ellipse(px(z.x), py(z.y), z.r * u * (0.6 + 0.06 * Math.sin(k * 9 + z.x)), z.r * u * 0.48, 0, 0, TAU);
      x.fill();
    }
    x.globalAlpha = 1;
    for (const z of G.tg) {
      const q = 1 - z.t / z.T, X = px(z.x), Y = py(z.y);
      x.fillStyle = "rgba(229,25,60,.28)";
      x.strokeStyle = "#ff2a55";
      x.lineWidth = u * 0.06;
      x.beginPath();
      x.arc(X, Y, z.r * u, 0, TAU);
      x.fill();
      x.stroke();
      x.beginPath();
      x.arc(X, Y, z.r * u * q, 0, TAU);
      x.fill();
      const bx = px(z.fx + (z.x - z.fx) * q), by = py(z.fy + (z.y - z.fy) * q) - Math.sin(q * Math.PI) * u * 2;
      x.save();
      x.translate(bx, by);
      x.rotate(k * 14);
      x.fillStyle = "#8a4a12";
      x.fillRect(-u * 0.1, -u * 0.2, u * 0.2, u * 0.42);
      x.fillRect(-u * 0.045, -u * 0.4, u * 0.09, u * 0.24);
      x.fillStyle = "#fff3cf";
      x.fillRect(-u * 0.1, -u * 0.06, u * 0.2, u * 0.16);
      x.restore();
    }
    const hor = G.w.find((q) => q.k === "horchata" && q.ev);
    if (hor) {
      x.fillStyle = "rgba(207,238,240,.2)";
      x.strokeStyle = "rgba(255,246,223,.6)";
      x.lineWidth = u * 0.05;
      x.beginPath();
      x.arc(px(G.x), py(G.y), 2.7 * S.wa(G, hor) * u, 0, TAU);
      x.fill();
      x.stroke();
    }
    for (const g of G.gm) {
      const X = px(g.x), Y = py(g.y) + Math.sin(k * 4 + g.x * 3) * u * 0.04;
      if (!vis(X, Y, 0.3)) continue;
      const r = u * (g.v > 9 ? 0.2 : g.v > 2 ? 0.16 : 0.115);
      x.fillStyle = "#2b0d22";
      x.beginPath();
      x.arc(X, Y, r + u * 0.035, 0, TAU);
      x.fill();
      x.fillStyle = g.v > 9 ? "#ffc928" : g.v > 2 ? "#ff6fb0" : "#9fdc3a";
      x.beginPath();
      x.arc(X, Y, r, 0, TAU);
      x.fill();
      x.fillStyle = "rgba(255,255,255,.75)";
      x.beginPath();
      x.arc(X - r * 0.3, Y - r * 0.35, r * 0.3, 0, TAU);
      x.fill();
    }
    for (const q of G.tor) if (q.w > 0) {
      x.save();
      x.translate(px(q.x), py(q.y));
      x.rotate(Math.atan2(q.dy, q.dx));
      x.fillStyle = "rgba(255,150,20," + (0.22 + 0.16 * Math.sin(k * 18)) + ")";
      x.fillRect(0, -u, q.l * u, u * 2);
      x.fillStyle = "rgba(255,240,180,.5)";
      for (let i = k * 3 % 1 * 2; i < q.l; i += 2) {
        x.beginPath();
        x.moveTo(i * u, -u * 0.4);
        x.lineTo((i + 0.6) * u, 0);
        x.lineTo(i * u, u * 0.4);
        x.fill();
      }
      x.restore();
    }
    const tort = (s, X, Y) => {
      const r = s.r * u;
      x.save();
      x.translate(X, Y);
      if (s.ev) x.globalAlpha = 0.42;
      if (s.ev) {
        x.fillStyle = "rgba(255,110,20,.6)";
        x.beginPath();
        x.arc(0, 0, r * 1.25, 0, TAU);
        x.fill();
      }
      x.fillStyle = "#c9975a";
      x.beginPath();
      x.arc(0, u * 0.05, r, 0, TAU);
      x.fill();
      x.fillStyle = "#f8dfae";
      x.beginPath();
      x.arc(0, 0, r, 0, TAU);
      x.fill();
      x.fillStyle = "#cf9a52";
      for (let i = 0; i < 3; i++) {
        x.beginPath();
        x.arc(Math.cos(k * 22 + i * 2.1) * r * 0.55, Math.sin(k * 22 + i * 2.1) * r * 0.55, r * 0.16, 0, TAU);
        x.fill();
      }
      x.restore();
    };
    for (const s of G.sh) if (s.k === "disc" && s.ev && s.u >= 0) {
      const X = px(s.x), Y = py(s.y);
      if (vis(X, Y, 1.5)) tort(s, X, Y);
    }
    if (G.of) {
      const o = G.of, X = px(o.x), Y = py(o.y);
      x.fillStyle = "rgba(255,154,20,.22)";
      x.beginPath();
      x.arc(X, Y, 1.7 * u, 0, TAU);
      x.fill();
      x.strokeStyle = "#ffb93a";
      x.lineWidth = u * 0.1;
      x.beginPath();
      x.arc(X, Y, 1.7 * u, 0, TAU);
      x.globalAlpha = 0.5;
      x.stroke();
      x.globalAlpha = 1;
      x.strokeStyle = "#fff";
      x.beginPath();
      x.arc(X, Y, 1.7 * u, -1.57, -1.57 + TAU * Math.min(1, o.p / 3.5));
      x.stroke();
      Art.icon(x, "vela", X, Y - u * 0.2, u * 1.1, k * 6 | 0);
      Art.icon(x, "taco", X - u * 0.7, Y + u * 0.3, u * 0.5);
      Art.icon(x, "cafe", X + u * 0.7, Y + u * 0.3, u * 0.5);
    }
    if (G.dash) for (let i = 1; i < 6; i++) {
      x.globalAlpha = 0.16;
      Art.enemy(x, G.hero, px(G.x - G.dash.vx * i * 0.025), py(G.y - G.dash.vy * i * 0.025) - u * 0.12, u * 1.02, k * 11, 0, G.fx < 0 ? -1 : 1);
      x.globalAlpha = 1;
    }
    const O = [];
    for (const i of G.it) O.push([i.y, i, 0]);
    for (const e of G.es) O.push([e.y + (E[e.k].fly ? 2 : 0), e, 1]);
    for (const o of G.dogs) O.push([o.y, o, 2]);
    O.push([G.y + 1e5, G, 3]);
    if (G.al && !(G.al.dn > 0)) O.push([G.al.y + 9e4, G.al, 6]);
    for (const s of G.sh) if (s.k === "mine") O.push([s.y, s, 4]);
    for (const q of dead) O.push([q.y, q, 5]);
    O.sort((a, b2) => a[0] - b2[0]);
    for (const [, o, t] of O) {
      const X = px(o.x), Y = py(o.y);
      if (!vis(X, Y, 1.8)) continue;
      if (t === 0) {
        const z = o.k === "crate" ? 0.85 : o.k === "chest" ? 1.05 : o.k === "coin" ? 0.42 : 0.75;
        if (o.k === "chest" || o.k === "taco" || o.k === "mag" || o.k === "bomb") {
          x.fillStyle = "rgba(255,230,120," + (0.25 + 0.12 * Math.sin(k * 5)) + ")";
          x.beginPath();
          x.arc(X, Y, u * 0.75, 0, TAU);
          x.fill();
        }
        Art.icon(x, o.k === "coin" ? "feria" : o.k === "bomb" ? "gas" : o.k, X, Y - (o.k === "crate" ? 0 : Math.abs(Math.sin(k * 3 + o.x)) * u * 0.1), u * z);
      } else if (t === 1) {
        const b2 = E[o.k], z = b2.boss ? 1.12 : o.el ? 1.75 : 0.95;
        if (o.wn > 0) {
          x.save();
          x.translate(X, Y);
          x.rotate(Math.atan2(o.cy, o.cx));
          const l = (b2.boss ? 6 : 4.2) * u;
          x.fillStyle = "rgba(255,42,85," + (0.3 + 0.25 * Math.sin(k * 25)) + ")";
          x.beginPath();
          x.moveTo(0, -u * 0.4);
          x.lineTo(l * 0.82, -u * 0.4);
          x.lineTo(l, 0);
          x.lineTo(l * 0.82, u * 0.4);
          x.lineTo(0, u * 0.4);
          x.fill();
          x.restore();
        }
        if (o.slow > 0) {
          x.fillStyle = "rgba(200,240,255,.45)";
          x.beginPath();
          x.ellipse(X, Y + u * 0.33 * z, u * 0.32 * z, u * 0.12 * z, 0, 0, TAU);
          x.fill();
        }
        if (o.el || o.k === "dorado") {
          x.fillStyle = o.el ? "rgba(25,205,187,.4)" : "rgba(255,201,40,.5)";
          x.beginPath();
          x.ellipse(X, Y + u * 0.35 * z, u * 0.5 * z, u * 0.2 * z, 0, 0, TAU);
          x.fill();
        }
        Art.enemy(x, o.k, X, Y - u * (b2.boss ? 0.4 : o.el ? 0.25 : 0.08) - (b2.fly ? u * 0.3 : 0), u * 0.95, o.stun > 0 ? o.ph : k * 8 * Math.min(2, 0.6 + o.s * 0.4) + o.ph, o.hit > 0, o.k === "paloma" ? -o.fc : o.fc, z);
        if (o.bt > 0 && !RM) {
          x.fillStyle = Math.random() < 0.5 ? "#ff7a1a" : "#ffe04a";
          x.beginPath();
          x.arc(X + (Math.random() - 0.5) * u * 0.4, Y - Math.random() * u * 0.5, u * 0.07, 0, TAU);
          x.fill();
        }
        if (o.el && o.hp < o.mx) {
          x.fillStyle = "#2b0d22";
          x.fillRect(X - u * 0.5, Y - u * 1.4, u, u * 0.13);
          x.fillStyle = "#19cdbb";
          x.fillRect(X - u * 0.47, Y - u * 1.37, u * 0.94 * Math.max(0, o.hp / o.mx), u * 0.07);
        }
      } else if (t === 2) {
        x.save();
        x.translate(X, Y);
        x.scale(-o.f, 1);
        Art.icon(x, "perro", 0, -Math.abs(Math.sin(k * 14)) * (o.run ? u * 0.1 : 0), u * 0.8, k * 6 | 0);
        x.restore();
      } else if (t === 3) {
        x.fillStyle = "rgba(255,240,190,.28)";
        x.beginPath();
        x.ellipse(X, Y + u * 0.33, u * 0.5, u * 0.22, 0, 0, TAU);
        x.fill();
        const mv2 = hyp(G.mx, G.my) > 0.08;
        if (G.fever > 0) {
          x.strokeStyle = pick(Art.PC);
          x.lineWidth = u * 0.08;
          x.beginPath();
          x.arc(X, Y, u * 0.7, 0, TAU);
          x.stroke();
        }
        if (!(G.inv > 0 && G.phase === "play" && Math.sin(k * 40) > 0.3)) Art.enemy(x, G.hero, X, Y - u * 0.12, u * 1.02, mv2 ? k * 11 : Math.PI * 2 + Math.sin(k * 3) * 0.1, 0, G.fx < -0.05 ? -1 : 1);
        if (M.look && !(G.inv > 0 && G.phase === "play" && Math.sin(k * 40) > 0.3)) Art.look(x, M.look, X, Y - u * 0.12, u * 1.02, mv2 ? k * 11 : 0, G.fx < -0.05 ? -1 : 1, G.hero === "beto" ? 1.16 : 1.1);
        const hw = u * 0.84;
        x.fillStyle = "#2b0d22";
        x.fillRect(X - hw / 2, Y + u * 0.5, hw, u * 0.13);
        x.fillStyle = G.hp / G.st.hp < 0.3 ? "#ff2a55" : "#8bdf4a";
        x.fillRect(X - hw / 2 + u * 0.03, Y + u * 0.53, (hw - u * 0.06) * Math.max(0, G.hp / G.st.hp), u * 0.07);
      } else if (t === 6) {
        x.fillStyle = "rgba(185,230,112,.4)";
        x.beginPath();
        x.ellipse(X, Y + u * 0.3, u * 0.42, u * 0.17, 0, 0, TAU);
        x.fill();
        if (!(o.inv > 0 && Math.sin(k * 40) > 0.3)) Art.enemy(x, "chalan", X, Y - u * 0.08, u * 1.02, o.w ? k * 14 : o.mv ? k * 11 : 0, 0, o.f);
        if (o.w) {
          x.strokeStyle = "#b9e670";
          x.lineWidth = u * 0.08;
          x.setLineDash([u * 0.2, u * 0.15]);
          x.beginPath();
          x.arc(X, Y, u * 1.5, 0, TAU);
          x.stroke();
          x.setLineDash([]);
          x.strokeStyle = "#fff";
          x.lineWidth = u * 0.14;
          x.beginPath();
          x.arc(X, Y, u * 1.5, -1.57, -1.57 + TAU * Math.min(1, o.p / 1.2));
          x.stroke();
        } else {
          x.fillStyle = "#2b0d22";
          x.fillRect(X - u * 0.3, Y + u * 0.42, u * 0.6, u * 0.1);
          x.fillStyle = "#b9e670";
          x.fillRect(X - u * 0.28, Y + u * 0.44, u * 0.56 * Math.max(0, o.hp / o.mx), u * 0.06);
          for (let i = 0; i < o.rk; i++) {
            x.fillStyle = "#ffc928";
            x.beginPath();
            for (let j = 0; j < 10; j++) {
              const q = -1.57 + j * TAU / 10, R = u * (j % 2 ? 0.05 : 0.11);
              x.lineTo(X + (i - (o.rk - 1) / 2) * u * 0.24 + Math.cos(q) * R, Y - u * 0.78 + Math.sin(q) * R);
            }
            x.fill();
          }
        }
      } else if (t === 4) {
        if (o.u > 6) {
          x.fillStyle = "rgba(255,60,30," + (0.3 + 0.3 * Math.sin(k * 30)) + ")";
          x.beginPath();
          x.arc(X, Y, u * 0.5, 0, TAU);
          x.fill();
        }
        if (o.u >= 0) Art.icon(x, "gas", X, Y, u * 0.8);
      } else {
        const q = o.t / 0.22;
        x.globalAlpha = q;
        x.save();
        x.translate(X, Y);
        x.rotate((1 - q) * 1.4);
        Art.enemy(x, o.id, 0, -u * 0.1, u * 0.95, 0, 1, 1, 0.95 * (0.5 + q * 0.5));
        x.restore();
        x.globalAlpha = 1;
      }
    }
    dead = dead.filter((q) => (q.t -= dt) > 0);
    const tr = G.w.find((q) => q.k === "trompo");
    if (tr && !(tr.seal > 0)) {
      const c = S.orbN(tr);
      for (let i = 0; i < c; i++) {
        const q = G.orb + i * TAU / c, R = S.orbR(G, tr, i) * u;
        if (S.off(G, tr, i)) continue;
        const X = px(G.x) + Math.cos(q) * R, Y = py(G.y) + Math.sin(q) * R, z = S.wa(G, tr) * u * 0.36;
        x.save();
        x.translate(X, Y);
        x.rotate(q + 1.57);
        x.fillStyle = "rgba(255,122,40,.3)";
        x.beginPath();
        x.ellipse(-z * 0.9, 0, z * 1.1, z * 0.5, 0, 0, TAU);
        x.fill();
        x.fillStyle = "#2b0d22";
        x.beginPath();
        x.ellipse(0, 0, z * 1.08, z * 0.72, 0, 0, TAU);
        x.fill();
        x.fillStyle = "#c23a17";
        x.beginPath();
        x.ellipse(0, 0, z * 0.95, z * 0.6, 0, 0, TAU);
        x.fill();
        x.fillStyle = "#ff8a45";
        x.beginPath();
        x.ellipse(-z * 0.1, -z * 0.12, z * 0.65, z * 0.3, 0, 0, TAU);
        x.fill();
        if (tr.ev) {
          x.fillStyle = "#ffc928";
          x.beginPath();
          x.arc(z * 0.5, 0, z * 0.28, 0, TAU);
          x.fill();
        }
        x.restore();
      }
    }
    const hu = G.w.find((q) => q.k === "tortilla" && q.pl === "huarache");
    if (hu && !(hu.seal > 0)) for (let i = 0; i < 8; i++) {
      if (S.off(G, hu, i)) continue;
      const [a, b2] = S.gira(G, i), X = px(a), Y = py(b2), z = S.wa(G, hu) * u * 0.4;
      x.fillStyle = "rgba(255,110,20,.45)";
      x.beginPath();
      x.arc(X, Y, z * 1.25, 0, TAU);
      x.fill();
      x.fillStyle = "#c9975a";
      x.beginPath();
      x.ellipse(X, Y + z * 0.12, z, z * 0.8, 0, 0, TAU);
      x.fill();
      x.fillStyle = "#f8dfae";
      x.beginPath();
      x.ellipse(X, Y, z, z * 0.8, 0, 0, TAU);
      x.fill();
      x.fillStyle = "#d42a1c";
      x.beginPath();
      x.ellipse(X, Y, z * 0.6, z * 0.42, 0, 0, TAU);
      x.fill();
      x.fillStyle = "#8bc53f";
      x.beginPath();
      x.arc(X + z * 0.2, Y - z * 0.1, z * 0.15, 0, TAU);
      x.fill();
    }
    for (const s of G.sh) {
      if (s.u < 0) continue;
      const X = px(s.x), Y = py(s.y) - (s.z || 0) * u;
      if (!vis(X, Y, 2)) continue;
      if (s.k === "disc") {
        if (!s.ev) tort(s, X, Y);
      } else if (s.k === "broom") {
        const an = Math.atan2(s.vy, s.vx), q = s.u / s.T;
        x.save();
        x.translate(X, Y);
        x.rotate(an);
        x.globalAlpha = 1 - q * 0.6;
        x.strokeStyle = s.ev ? "#ff8a2a" : "#ffe9b8";
        x.lineWidth = u * 0.28;
        x.lineCap = "round";
        x.beginPath();
        x.arc(-s.r * u, 0, s.r * u * 1.35, -0.85, 0.85);
        x.stroke();
        x.strokeStyle = "#c98a45";
        x.lineWidth = u * 0.08;
        x.beginPath();
        x.arc(-s.r * u * 1.2, 0, s.r * u * 1.35, -0.8, 0.8);
        x.stroke();
        x.restore();
        x.globalAlpha = 1;
      } else if (s.k === "corn") {
        x.fillStyle = "#2b0d22";
        x.beginPath();
        x.arc(X, Y, u * 0.13, 0, TAU);
        x.fill();
        x.fillStyle = s.c || "#ffd83a";
        x.beginPath();
        x.arc(X, Y, u * 0.095, 0, TAU);
        x.fill();
      } else if (s.k === "rock") {
        x.save();
        x.translate(X, Y);
        x.rotate(Math.atan2(s.ty - s.y0, s.tx - s.x0) + 1.07);
        Art.icon(x, "cohete", 0, 0, u * 0.8, k * 12 | 0);
        x.restore();
        if (!RM && pa.length < 250) pa.push({ x: s.x, y: s.y, dx: 0, dy: 0, t: 0.25, r: 0.06, c: pick(["#ffc928", "#ff7a1a", "#fff"]) });
      } else if (s.k === "bomb") {
        x.fillStyle = "rgba(20,4,16,.35)";
        x.beginPath();
        x.ellipse(px(s.x), py(s.y), u * 0.2, u * 0.1, 0, 0, TAU);
        x.fill();
        Art.icon(x, "molca", X, Y, u * 0.6);
      } else if (s.k === "chan") Art.chanS(x, X, Y, u * 0.75, k * 16);
      else if (s.k === "meteor") {
        const q = s.u / s.T;
        x.fillStyle = "rgba(20,4,16," + 0.45 * q + ")";
        x.beginPath();
        x.ellipse(px(s.x), py(s.y), s.r * u * q, s.r * u * 0.7 * q, 0, 0, TAU);
        x.fill();
        Art.icon(x, "cazo", px(s.x), py(s.y) - (1 - q * q) * u * 9, u * 1.5);
      }
    }
    for (const p of G.eb) {
      const X = px(p.x), Y = py(p.y);
      x.save();
      x.translate(X, Y);
      if (p.k === "influ") {
        x.fillStyle = "#e5197d";
        x.beginPath();
        x.arc(0, 0, u * 0.19, 0, TAU);
        x.fill();
        x.fillStyle = "#fff";
        x.beginPath();
        x.arc(0, 0, u * 0.11, 0, TAU);
        x.fill();
      } else {
        x.rotate(k * 5 + p.x);
        x.fillStyle = "#e5197d";
        x.fillRect(-u * 0.2, -u * 0.24, u * 0.4, u * 0.48);
        x.fillStyle = "#fff";
        x.fillRect(-u * 0.15, -u * 0.19, u * 0.3, u * 0.38);
        x.fillStyle = "#d42a1c";
        x.fillRect(-u * 0.1, -u * 0.11, u * 0.2, u * 0.05);
        x.fillRect(-u * 0.1, 0, u * 0.2, u * 0.05);
      }
      x.restore();
    }
    rg = rg.filter((r) => (r.t -= dt) > 0);
    for (const r of rg) {
      const q = 1 - r.t / r.T, X = px(r.fo ? G.x : r.x), Y = py(r.fo ? G.y : r.y);
      x.globalAlpha = 1 - q;
      x.strokeStyle = x.fillStyle = r.c;
      if (r.arc != null) {
        const f = r.arc === 9;
        x.lineWidth = u * 0.34 * (1 - q);
        x.beginPath();
        x.arc(X, Y, r.r * u * 0.82, f ? q * 6 : r.arc - 1.25, f ? q * 6 + TAU * 0.8 : r.arc - 1.25 + 2.5 * Math.min(1, q * 2.2));
        x.stroke();
        x.lineWidth = u * 0.1;
        x.beginPath();
        x.arc(X, Y, r.r * u * 0.6, f ? 0 : r.arc - 0.9, f ? TAU : r.arc + 0.9);
        x.stroke();
      } else {
        x.beginPath();
        x.arc(X, Y, Math.max(1, r.r * u * (0.35 + 0.65 * Math.sqrt(q))), 0, TAU);
        if (r.f) {
          x.globalAlpha *= 0.5;
          x.fill();
        } else {
          x.lineWidth = u * 0.12 * (1 - q) + 1;
          x.stroke();
        }
      }
    }
    x.globalAlpha = 1;
    sp = sp.filter((s) => (s.t -= dt) > 0);
    for (const s of sp) {
      x.globalAlpha = Math.min(1, s.t * 4);
      Art.chanS(x, px(s.x), py(s.y) - Math.max(0, s.t - 0.4) * u * 30, u * 6.5 * (s.z || 1), 0.4);
    }
    x.globalAlpha = 1;
    pa = pa.filter((p) => (p.t -= dt) > 0);
    for (const p of pa) {
      p.x += p.dx * dt;
      p.y += p.dy * dt;
      p.dy += 9 * dt;
      const X = px(p.x), Y = py(p.y);
      x.fillStyle = p.c;
      const r = p.r * u * Math.min(1, p.t * 5);
      x.fillRect(X - r, Y - r, r * 2, r * 2);
    }
    for (const q of G.tor) if (q.w <= 0) {
      const X = px(q.x), Y = py(q.y);
      if (!vis(X, Y, 2)) continue;
      if (!RM) spark(q.x, q.y - 0.5, 2, ["#ffc928", "#ff6fb0", "#19cdbb", "#fff"], 5, 0.07);
      x.fillStyle = "rgba(255,190,60,.35)";
      x.beginPath();
      x.arc(X, Y, u * 1.25, 0, TAU);
      x.fill();
      x.save();
      x.translate(X, Y);
      if (q.dx > 0) x.scale(-1, 1);
      Art.icon(x, "torito", 0, 0, u * 1.9, k * 12 | 0);
      x.restore();
    }
    if (G.mod === "luz") {
      const X = px(G.x), Y = py(G.y), gr = x.createRadialGradient(X, Y, u * 2.1, X, Y, u * 4.4);
      gr.addColorStop(0, "rgba(10,4,22,0)");
      gr.addColorStop(1, "rgba(10,4,22,.95)");
      x.fillStyle = gr;
      x.fillRect(0, 0, w, h);
    }
    for (const o of [...G.it.filter((i) => i.k === "chest").map((i) => [i, "#19cdbb"]), ...((_a2 = G.al) == null ? void 0 : _a2.w) ? [[G.al, "#b9e670"]] : [], ...G.of ? [[G.of, "#ffb93a"]] : [], ...G.es.filter((e) => e.k === "dorado" || E[e.k].boss).map((e) => [e, e.k === "dorado" ? "#ffc928" : "#ff2a55"])]) {
      const X = px(o[0].x), Y = py(o[0].y);
      if (vis(X, Y, -0.2)) continue;
      const a = Math.atan2(Y - h / 2, X - w / 2), R = Math.min(w, h) * 0.42;
      x.save();
      x.translate(w / 2 + Math.cos(a) * R, h / 2 + Math.sin(a) * R);
      x.rotate(a);
      x.fillStyle = "#2b0d22";
      x.beginPath();
      x.moveTo(u * 0.5, 0);
      x.lineTo(-u * 0.3, -u * 0.4);
      x.lineTo(-u * 0.3, u * 0.4);
      x.fill();
      x.fillStyle = o[1];
      x.beginPath();
      x.moveTo(u * 0.38, 0);
      x.lineTo(-u * 0.2, -u * 0.28);
      x.lineTo(-u * 0.2, u * 0.28);
      x.fill();
      x.restore();
    }
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.lineJoin = "round";
    const wr = (t, X, Y, s, c, f, mw) => {
      const F = () => x.font = f + " " + s + "px " + (f === "400" ? "Chango,Impact" : "Rubik") + ",sans-serif";
      F();
      const q = x.measureText(t).width;
      if (mw && q > mw) {
        s *= mw / q;
        F();
      }
      x.lineWidth = s * 0.26;
      x.strokeStyle = "#2b0d22";
      x.strokeText(t, X, Y);
      x.fillStyle = c;
      x.fillText(t, X, Y);
    };
    tx = tx.filter((t) => (t.d -= dt) > 0);
    for (const t of tx) {
      t.y -= dt * 1.1;
      x.globalAlpha = Math.min(1, t.d * 4);
      wr(t.t, px(t.x), py(t.y), t.s * u, t.c, "800");
    }
    x.globalAlpha = 1;
    if (flash > 0) {
      x.fillStyle = `rgba(${fc},${flash * 0.75})`;
      x.fillRect(0, 0, w, h);
      flash = Math.max(0, flash - dt * 1.8);
    }
    if (G.hp / G.st.hp < 0.3 && G.phase === "play") {
      const g = x.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.62);
      g.addColorStop(0, "rgba(229,25,80,0)");
      g.addColorStop(1, "rgba(229,25,80," + (0.35 + 0.15 * Math.sin(k * 6)) + ")");
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
    }
    const b = G.es.find((e) => E[e.k].boss);
    if (b) {
      const B = Math.min(w * 0.84, 620 * d), Y = h - 14 * d - (w < 700 * d ? 118 * d : 26 * d);
      x.fillStyle = "#2b0d22";
      x.beginPath();
      x.roundRect(w / 2 - B / 2, Y, B, 18 * d, 9 * d);
      x.fill();
      x.fillStyle = "#e5197d";
      x.beginPath();
      x.roundRect(w / 2 - B / 2 + 3 * d, Y + 3 * d, (B - 6 * d) * Math.max(0.02, b.hp / b.mx), 12 * d, 6 * d);
      x.fill();
      wr(E[b.k].n, w / 2, Y - 11 * d, 15 * d, "#fff", "800");
    }
    if (big) {
      big.d -= dt;
      if (big.d <= 0) big = null;
      else {
        const q = big.D - big.d, z = RM ? 1 : q < 0.1 ? 0.5 + q * 6.5 : 1 + Math.max(0, 0.15 - (q - 0.1)), Y = Math.max(h * 0.27, w < 700 * d ? 292 * d : 0), B = Math.min(w * 0.92, 760 * d), s = Math.min(34 * d, w * 0.085);
        x.globalAlpha = Math.min(1, big.d * 3);
        wr(big.t, w / 2, Y, s * z, big.c, "400", B);
        if (big.s) {
          x.font = "800 " + s * 0.5 + "px Rubik,sans-serif";
          const l = [""];
          for (const q2 of big.s.split(" ")) {
            const j = l.length - 1;
            if (x.measureText(l[j] + " " + q2).width > B * 0.9) l.push(q2);
            else l[j] += (l[j] ? " " : "") + q2;
          }
          l.forEach((t, i) => wr(t, w / 2, Y + s * (0.95 + i * 0.6), s * 0.5, "#fff", "800"));
        }
        x.globalAlpha = 1;
      }
    }
    if (G.combo >= 10 || G.fever > 0) {
      const nar = w < 700 * d, X = w - 12 * d, Y = (nar ? 210 : 118) * d, s = (20 + Math.min(G.combo, 300) * 0.03) * d;
      x.textAlign = "right";
      if (G.combo >= 10) wr("x" + G.combo, X, Y, s, G.fever > 0 ? "#ff6fb0" : "#ffc928", "400");
      x.fillStyle = "#2b0d22";
      x.fillRect(X - 86 * d, Y + 16 * d, 86 * d, 7 * d);
      if (G.fever > 0) {
        x.fillStyle = "#ff6fb0";
        x.fillRect(X - 84 * d, Y + 18 * d, 82 * d * Math.min(1, G.fever / 6), 3 * d);
        wr("\xA1FIEBRE! ataque x2", X, Y + 34 * d, 13 * d, "#ff8fc4", "800");
      } else {
        const nx = [100, 250, 500, 1e3].find((q) => q > G.combo);
        x.fillStyle = "#ffc928";
        x.fillRect(X - 84 * d, Y + 18 * d, 82 * d * Math.max(0, G.ct / (G.cw || 2.4)), 3 * d);
        if (nx && G.combo >= nx * 0.4) wr("Fiebre a los " + nx, X, Y + 34 * d, 13 * d, "#fff", "800");
      }
    }
    if (joy) {
      const r = 52 * d;
      x.globalAlpha = 0.4;
      x.fillStyle = "#2b0d22";
      x.beginPath();
      x.arc(joy.x * d, joy.y * d, r, 0, TAU);
      x.fill();
      x.globalAlpha = 0.75;
      x.fillStyle = "#fff6df";
      x.beginPath();
      x.arc(joy.x * d + G.mx * r * 0.7, joy.y * d + G.my * r * 0.7, r * 0.45, 0, TAU);
      x.fill();
      x.globalAlpha = 1;
    }
    if (M.runs <= 1 && G.t < 6 && moved < 0.6) {
      wr(matchMedia("(pointer:coarse)").matches ? "Arrastra el dedo para moverte" : "Mu\xE9vete con WASD, flechas o arrastrando", w / 2, h * 0.7, Math.min(20 * d, w * 0.048), "#fff", "800");
      wr("Las armas atacan solas", w / 2, h * 0.7 + 28 * d, Math.min(17 * d, w * 0.042), "#ffc928", "800");
    }
  }, tag2 = function(o) {
    if (o.t === "f") return "\xA1PLATILLO LEGENDARIO! Libera un espacio de arma y suma uno de ingrediente";
    if (o.t === "t") {
      const n = G.tr[o.k] || 0;
      return "Trato de madrugada" + (n ? ". Llevas " + n : "");
    }
    if (o.t === "e") return M.known[o.k] ? "\xA1Receta lista!" : "\xA1RECETA SECRETA!";
    if (o.t === "x") return "";
    const mx = o.t === "w" ? S.LW : S.LP, a = o.lv === 1 ? "Nuevo" + (o.t === "w" ? " \xB7 arma" : " \xB7 ingrediente") : "Nivel " + o.lv + (o.lv === mx ? " \xB7 m\xE1ximo" : "");
    let r = "";
    if (o.t === "p") {
      const q = G.w.find((w2) => !w2.ev && W[w2.k].ev.p === o.k);
      if (q && o.lv === 1) r = M.known[q.k] ? "Para " + W[q.k].ev.n : "Huele a receta con tu " + W[q.k].n.split(" ")[0];
    } else if (o.lv === 1) {
      if (G.p.some((p) => p.k === W[o.k].ev.p)) r = M.known[o.k] ? "Para " + W[o.k].ev.n : "Huele a receta con lo que traes";
    } else if (o.lv === mx && !G.p.some((p) => p.k === W[o.k].ev.p)) r = "Le falta un ingrediente\u2026";
    return a + (r ? ". " + r : "");
  }, level2 = function() {
    Snd.play("level");
    open(`<h2>Nivel ${G.lv - G.lvq + 1}</h2><div class="pick">${G.off.map((o, i) => `<button class="pk ${o.t === "f" ? "e" : o.t}" data-o="${i}">${o.t === "f" ? `<span class="du"><canvas data-i="${o.k}"></canvas><canvas data-i="${o.k2}"></canvas></span>` : `<canvas data-i="${o.t === "t" ? TR[o.k].i : o.k}"></canvas>`}<b>${nm(o)}</b><span>${o.t === "t" ? `<strong style="color:#1d6b2a">${TR[o.k].g}</strong><br>Pero ${TR[o.k].p}` : S.desc(o)}</span><em>${tag2(o)}</em></button>`).join("")}</div><div class="row"><button id="b1" ${G.rr ? "" : "disabled"}>\xC9chame otras (${G.rr})</button>${G.off.every((o) => o.t === "t") ? '<button id="b2">Sin trato, as\xED estoy bien</button>' : ""}</div>`, "lv");
    const t0 = performance.now();
    $("bx").querySelectorAll("[data-o]").forEach((b) => b.onclick = () => {
      if (performance.now() - t0 < 320) return;
      const o = G.off[b.dataset.o];
      S.choose(G, +b.dataset.o);
      if (o.t === "e") return evolved2(o.k, next);
      if (o.t === "f") return served2(o, next);
      Snd.play("card");
      next();
    });
    on("b2", () => {
      if (performance.now() - t0 < 320) return;
      S.choose(G, -1);
      Snd.play("card");
      next();
    });
    on("b1", () => {
      if (S.reroll(G)) level2();
    });
  }, chup2 = function() {
    Snd.play("evolve");
    open(`<h2>Mejora tu ${CH[G.hero][0].toLowerCase()}</h2><p>Premio por tumbar al jefe.</p><div class="pick">${G.cof.map((k) => `<button class="pk p" data-c="${k}"><canvas data-i="${CI[k]}"></canvas><b>${CM[k][0]}</b><span>${CM[k][1]}</span><em>${G.cm[k] ? "Llevas " + G.cm[k] : "Dura toda la noche"}</em></button>`).join("")}</div>`, "lv");
    const t0 = performance.now();
    $("bx").querySelectorAll("[data-c]").forEach((b) => b.onclick = () => {
      if (performance.now() - t0 < 400) return;
      S.mejora(G, b.dataset.c);
      Snd.play("merge", 3);
      G.phase === "chup" ? (G.cof = Object.keys(CM).filter((k) => (G.cm[k] || 0) < CM[k][2]).slice(0, 2), chup2()) : next();
    });
  }, evolved2 = function(k, f) {
    const first = G.newEvo.includes(k) && !M.known[k];
    M.known[k] = 1;
    saveM();
    Snd.play("evolve");
    const e = W[k].ev;
    open(`<h2 style="color:var(--ma)">${first ? "\xA1Receta descubierta!" : "\xA1Receta lista!"}</h2><div style="display:flex;justify-content:center;align-items:center;gap:8px;font:400 34px Chango"><canvas data-i="${k}" style="width:110px;height:110px"></canvas>+<canvas data-i="${e.p}" style="width:110px;height:110px"></canvas></div><h2>${e.n}</h2><p>${e.t}</p><button id="b0" class="go">A darle en la madre</button>`);
    const t0 = performance.now();
    on("b0", () => {
      if (performance.now() - t0 < 400) return;
      shout(e.n, "", 1.4);
      ring(G.x, G.y, 5, "#ffc928", 0.7, 1);
      spark(G.x, G.y, 50, Art.PC, 8, 0.1);
      f();
    });
  }, served2 = function(o, f) {
    const first = o.id !== "combinado" && !M.plat[o.id];
    if (o.id !== "combinado") M.plat[o.id] = 1;
    saveM();
    Snd.play("evolve");
    const e = PL[o.id];
    open(`<h2 style="color:var(--ma)">${first ? "\xA1Platillo descubierto!" : "\xA1Platillo servido!"}</h2><div style="display:flex;justify-content:center;align-items:center;gap:8px;font:400 34px Chango"><canvas data-i="${o.k}" style="width:110px;height:110px"></canvas>+<canvas data-i="${o.k2}" style="width:110px;height:110px"></canvas></div><h2>${e.n}</h2><p>${e.t}</p><p><b>Las dos armas pegan 45% m\xE1s. Te queda un espacio libre de arma y otro de ingrediente.</b></p><button id="b0" class="go">Buen provecho, cabrones</button>`);
    const t0 = performance.now();
    on("b0", () => {
      if (performance.now() - t0 < 400) return;
      shout(e.n, "", 1.6);
      flash = 0.5;
      fc = "255,250,230";
      ring(G.x, G.y, 7, "#ffc928", 0.8, 1);
      ring(G.x, G.y, 4.5, "#ff6fb0", 0.6, 1);
      spark(G.x, G.y, 70, Art.PC, 10, 0.12);
      sh(0.3);
      f();
    });
  }, chest2 = function() {
    const { got, c } = S.chest(G), all = [...Object.keys(W), ...Object.keys(P)];
    open(`<h2>Hielera de tesoros</h2><div id="rl" style="display:flex;justify-content:center;flex-wrap:wrap;gap:8px">${(got.length ? got : [0]).map(() => '<canvas width="160" height="160" style="width:92px;height:92px;background:var(--pl2);border-radius:16px"></canvas>').join("")}</div><div class="list" id="rs"></div><button id="b0" class="go" hidden>\xD3rale</button>`);
    const cs = [...$("rl").children];
    let n = 0;
    const T = RM ? 1 : 13, t = setInterval(() => {
      if (!$("rl")) {
        clearInterval(t);
        return;
      }
      n++;
      const fin = n >= T;
      cs.forEach((q, i) => {
        var _a2, _b2;
        const X = q.getContext("2d");
        X.clearRect(0, 0, 160, 160);
        Art.tower(X, fin ? ((_a2 = got[i]) == null ? void 0 : _a2.k) || "feria" : pick(all), 80, 84, 130, 1);
        if (fin) q.style.background = "ef".includes(((_b2 = got[i]) == null ? void 0 : _b2.t) || "-") ? "var(--ma)" : "var(--ro)";
      });
      Snd.play(fin ? "win" : "drum");
      if (fin) {
        clearInterval(t);
        $("rs").innerHTML = got.map((o) => `<div class="rc"><canvas data-i="${o.k}"></canvas><span><b>${nm(o)}${o.lv ? ", nivel " + o.lv : ""}</b>${S.desc(o)}</span></div>`).join("") + `<div class="rc"><canvas data-i="feria"></canvas><span><b>+$${c} de feria</b></span></div>`;
        icons($("rs"));
        $("b0").hidden = false;
      }
    }, 75);
    on("b0", () => {
      const e = got.find((o) => o.t === "e");
      const p = got.find((o) => o.t === "f");
      e ? evolved2(e.k, next) : p ? served2(p, next) : next();
    });
  }, menu2 = function() {
    if (!G || G.phase !== "play") return;
    saveR();
    open(`<h2>Pausa</h2><button id="b0" data-esc="1" class="go">Seguir</button><div class="row"><button id="b1">Sonido: ${M.snd ? "s\xED" : "no"}</button><button id="b2">Cumbia: ${M.mus ? "s\xED" : "no"}</button><button id="b5">N\xFAmeros: ${M.num ? "s\xED" : "no"}</button></div><div class="row"><button id="b3">Recetario</button><button id="b4">Guardar y salir</button></div>${G.mod ? `<p><b>${MOD[G.mod].n}.</b> ${MOD[G.mod].t} ${G.modok ? "\xA1Ya lo cumpliste!" : "Llega a las " + clk(MOD[G.mod].g) + " am."}</p>` : ""}${G.mod === "chancla" ? "" : `<div class="rc"><canvas data-i="abuela"></canvas><span><b>${CH[G.hero][0]}</b>${CH[G.hero][1]} ${G.hero === "concha" ? "Cada chancla le" : "Le"} quita ${chM()}% a un mamado${G.cs.n ? ". Llevas " + G.cs.n + ", con " + G.cs.k + " tumbados" : ""}.${Object.keys(G.cm).length ? "<br>Mejoras: " + Object.keys(G.cm).map((k) => CM[k][0] + (G.cm[k] > 1 ? " \xD7" + G.cm[k] : "")).join(", ") : ""}</span></div>`}${G.al && !G.al.w ? `<div class="rc"><canvas data-i="chalan" data-e="1"></canvas><span><b>${G.al.n}, ${RK[G.al.rk][0]}</b>${RK.slice(0, G.al.rk + 1).map((q) => q[1]).join(". ")}.${G.al.rk < 3 ? `<br>Le faltan ${Math.ceil(RKT[G.al.rk] - G.al.xp)} s sin caer para ${RK[G.al.rk + 1][0]}<div class="pg"><div style="width:${G.al.xp / RKT[G.al.rk] * 100}%"></div></div>` : ""}</span></div>` : ""}<div class="list">${rows()}</div><p>Mover: arrastra, WASD o flechas. Chancla: su bot\xF3n o la barra espaciadora.</p>`);
    on("b0", close);
    const tg = (id, k) => on(id, () => {
      M[k] = !M[k];
      Snd.set(M.snd, M.mus);
      saveM();
      menu2();
    });
    tg("b1", "snd");
    tg("b2", "mus");
    tg("b5", "num");
    on("b3", () => book2(menu2));
    on("b4", () => {
      G = null;
      $("ov").hidden = true;
      title2();
    });
  }, book2 = function(bk) {
    const ks = Object.keys(W), n = ks.filter((k) => M.known[k]).length;
    open(`<h2>Recetario</h2><p>${n} de ${ks.length}. Lleva un arma al nivel ${S.LW}, consigue su ingrediente y en tu siguiente nivel sale la receta.</p><div class="list">${ks.map((k) => M.known[k] ? `<div class="rc"><canvas data-i="${k}"></canvas><canvas data-i="${W[k].ev.p}"></canvas><span><b>${W[k].ev.n}</b>${W[k].ev.t}</span></div>` : `<div class="rc u"><span><b>\xBF?</b>${W[k].ev.h}</span></div>`).join("")}</div><h2 style="font-size:26px;margin-top:10px">Platillos legendarios</h2><p>${Object.keys(M.plat).length} de ${Object.keys(PL).length - 1}. Cuando ya evolucionaste dos recetas que se llevan, se sirven en un solo plato.</p><div class="list">${Object.keys(PL).filter((k) => PL[k].a).map((k) => M.plat[k] ? `<div class="rc"><canvas data-i="${PL[k].a}"></canvas><canvas data-i="${PL[k].b}"></canvas><span><b>${PL[k].n}</b>${PL[k].t}</span></div>` : `<div class="rc u"><span><b>\xBF?</b>${PL[k].h}</span></div>`).join("")}</div><button id="b0" data-esc="1" class="go">Volver</button>`);
    on("b0", bk || (() => $("ov").hidden = true));
  }, lib2 = function() {
    open(`<h2>La Libreta</h2><p>Traes <b>$${Math.floor(M.coin)}</b>.</p><h2 style="font-size:22px">Antojos de la noche</h2><p>Hasta 2. Duran solo tu siguiente noche. Toca otra vez para que te regresen la feria.</p><div class="list">${Object.keys(ANT).map((k) => {
      const on2 = M.ant.includes(k);
      return `<button class="rc" data-a="${k}" ${!on2 && (M.ant.length > 1 || M.coin < ANT[k].c) ? "disabled" : ""} style="${on2 ? "background:var(--ro)" : ""}"><canvas data-i="${ANT[k].i}"></canvas><span><b>${ANT[k].n}</b>${ANT[k].t}</span><strong>${on2 ? "Pedido" : "$" + ANT[k].c}</strong></button>`;
    }).join("")}</div><h2 style="font-size:22px">Mejoras para siempre</h2><div class="list">${Object.keys(LIB).map((k) => {
      const v = M.lib[k] || 0, f = v >= LIB[k].m;
      return `<button class="rc" data-l="${k}" ${f || M.coin < pr(k) ? "disabled" : ""}><span><b>${LIB[k].n} ${v}/${LIB[k].m}</b>${LIB[k].t}</span><strong>${f ? "Listo" : "$" + pr(k)}</strong></button>`;
    }).join("")}</div><button id="b0" data-esc="1" class="go">Volver</button>`);
    on("b0", () => {
      $("ov").hidden = true;
      title2();
    });
    $("bx").querySelectorAll("[data-a]").forEach((b) => b.onclick = () => {
      const k = b.dataset.a, y = $("ov").scrollTop, i = M.ant.indexOf(k);
      if (i >= 0) {
        M.ant.splice(i, 1);
        M.coin += ANT[k].c;
      } else {
        if (M.ant.length > 1 || M.coin < ANT[k].c) return;
        M.ant.push(k);
        M.coin -= ANT[k].c;
      }
      saveM();
      Snd.init();
      Snd.play("coin");
      lib2();
      $("ov").scrollTop = y;
    });
    $("bx").querySelectorAll("[data-l]").forEach((b) => b.onclick = () => {
      const k = b.dataset.l, c = pr(k), y = $("ov").scrollTop;
      if (M.coin < c) return;
      M.coin -= c;
      M.lib[k] = (M.lib[k] || 0) + 1;
      LG.gas += c;
      LG.buy.push(k + M.lib[k] + "@" + M.runs);
      if (LG.buy.length > 60) LG.buy.shift();
      saveL();
      saveM();
      Snd.init();
      Snd.play("coin");
      lib2();
      $("ov").scrollTop = y;
    });
  }, estre2 = function() {
    open(`<h2>Estrellas</h2><p><b>${nst()} de 30.</b> Una por ganar cada nivel de Picor con cada taquero. Ganar uno alto te da tambi\xE9n los de abajo. Con 6, 15 y 30 hay look nuevo.</p><div class="list">${Object.keys(HERO).map((h2) => `<div class="rc"><canvas data-i="${h2}" data-e="1" ${okH(h2) ? "" : 'style="filter:brightness(0);opacity:.6"'}></canvas><span><b>${okH(h2) ? HERO[h2].n : "\xBF?"}</b><span class="es">${[0, 1, 2, 3, 4, 5].map((i) => `<i class="${M.st[h2 + i] ? "on" : ""}">${i}</i>`).join("")}</span></span></div>`).join("")}</div><h2 style="font-size:22px">Premios de Picor</h2><div class="list">${PREM.map((p, i) => {
      const on2 = i < 5 ? M.pic > i : M.due;
      return `<div class="rc ${on2 ? "" : "u"}"><span><b>Picor ${i}: ${S.PIC[i]}</b>${p}</span><strong>${on2 ? "\xA1Ya!" : ""}</strong></div>`;
    }).join("")}</div><button id="b0" data-esc="1" class="go">Volver</button>`);
    on("b0", retos2);
  }, retos2 = function() {
    const k = Object.keys(RETO);
    open(`<h2>Retos</h2><button id="b1" class="ro">Estrellas y premios: ${nst()} de 30</button><p>${k.filter((r) => M.reto[r]).length} de ${k.length} cumplidos.</p><div class="list">${k.map((r) => `<div class="rc ${M.reto[r] ? "" : "u"}"><span><b>${RETO[r].t}</b>${RT(r)}</span><strong>${M.reto[r] ? "\xA1Ya!" : ""}</strong></div>`).join("")}</div><button id="b0" data-esc="1" class="go">Volver</button>`);
    on("b0", () => $("ov").hidden = true);
    on("b1", estre2);
  }, end2 = function(win) {
    var _a2;
    const c = Math.floor(G.coin + (G.won ? 150 + G.pic * 60 : 0)) - (G.paid || 0);
    M.coin += c;
    G.paid = (G.paid || 0) + c;
    anota2(win, c);
    const nb = G.t > M.bt && M.runs > 1;
    M.bt = Math.max(M.bt, G.t);
    M.bk = Math.max(M.bk, G.kills);
    const p0 = M.pic, s0 = nst(), d0 = M.due;
    if (win) {
      M.pic = Math.max(M.pic, Math.min(5, G.pic + 1));
      if (G.pic >= 5) M.due = 1;
      for (let i = 0; i <= G.pic; i++) M.st[G.hero + i] = 1;
    }
    const prz = win && (G.pic >= 5 ? !d0 : M.pic > p0) ? PREM[G.pic] : "", ns = nst() - s0;
    sess++;
    G.newEvo.forEach((k) => {
      M.known[k] = 1;
      G.known[k] = 1;
    });
    G.newPl.forEach((k) => M.plat[k] = 1);
    const nu = Object.keys(RETO).filter((r) => !M.reto[r] && RETO[r].f(G) >= 1);
    nu.forEach((r) => {
      M.reto[r] = 1;
      if (RETO[r].r[0] === "$") M.coin += +RETO[r].r.slice(1);
      if (RETO[r].r[0] === "e") M.est += +RETO[r].r.slice(2);
    });
    saveM();
    killR();
    const cl = Object.keys(RETO).filter((r) => !M.reto[r]).map((r) => [r, RETO[r].f(G)]).sort((a, b) => b[1] - a[1]).slice(0, 2), top = Object.entries(G.by).sort((a, b) => b[1] - a[1]).slice(0, 5), mx = ((_a2 = top[0]) == null ? void 0 : _a2[1]) || 1, K = G.killer, buy = Object.keys(LIB).filter((k) => (M.lib[k] || 0) < LIB[k].m).sort((a, b) => pr(a) - pr(b))[0];
    open(`<h2>${win ? "\xA1Amaneci\xF3 y sigues en pie, cabr\xF3n!" : pick(["Ya vali\xF3 verga", "Se te apag\xF3 el comal", "Te barrieron la banqueta"])}</h2><p>${win ? G.pic >= 5 ? "Le ganaste al Due\xF1o del Local. Se acab\xF3 la renta: el puesto ya es tuyo." : "Las 6 de la ma\xF1ana. Ya huele a tamal y la calle es tuya." : `Aguantaste hasta las ${clk(G.t)}${nb ? ", <b>tu mejor noche</b>" : ""}. Te tumb\xF3 <b>${E[K].n.replace(/^(El|La|Los) /, (q) => q.toLowerCase())}</b>. ${E[K].tip || ""}`}</p><div class="st"><div><span>Tiempo</span><span>${dur(G.t)}</span></div><div><span>Tumbados</span><span>${G.kills}</span></div><div><span>Mejor combo</span><span>${G.best}</span></div>${G.mod ? `<div><span>Reto: ${MOD[G.mod].n}</span><span>${G.modok ? "\xA1Cumplido!" : "Falt\xF3 llegar a las " + clk(MOD[G.mod].g)}</span></div>` : ""}${G.cs.n ? `<div><span>${CH[G.hero][0]} \xD7${G.cs.n}</span><span>${G.cs.k} tumbados</span></div>` : ""}${G.al && !G.al.w ? `<div><span>${G.al.n}</span><span>${RK[G.al.rk][0]}</span></div>` : ""}${G.pls ? `<div><span>Platillos servidos</span><span>${G.pls}</span></div>` : ""}<div><span>Feria ganada</span><span>+$${c}</span></div></div>${win ? '<button id="b2" class="ro">Seguir al After</button>' : ""}<div class="row"><button id="b1" class="go">Otra y ya</button><button id="b3">Libreta $${Math.floor(M.coin)}${buy && M.coin >= pr(buy) ? ": te alcanza" : ""}</button><button id="b0">Portada</button></div><button id="b8">Copiar reporte</button>
${prz && G.pic ? `<div class="rc" style="background:var(--ma);color:var(--ink)"><span><b>\xA1Premio de Picor ${G.pic}!</b>${prz}</span></div>` : ""}${ns ? `<p><b>+${ns} ${ns > 1 ? "estrellas" : "estrella"}</b> para ${HERO[G.hero].n}. Llevas ${nst()} de 30.</p>` : ""}${nu.length ? '<div class="list">' + nu.map((r) => `<div class="rc" style="background:var(--ro)"><span><b>\xA1Reto! ${RETO[r].t}</b>${RT(r)}</span></div>`).join("") + "</div>" : ""}<div class="list">${top.map(([k, v]) => {
      var _a3;
      return `<div class="rc"><canvas data-i="${W[k] ? k : k === "chancla" ? "abuela" : k === "ardor" ? "habanera" : k === "torito" ? "torito" : k === "plato" ? "cohete" : k === "chalan" ? "limon" : "vela"}"></canvas><span><b>${W[k] ? ((_a3 = G.w.find((w2) => w2.k === k)) == null ? void 0 : _a3.ev) ? W[k].ev.n : W[k].n : NM[k] || k}</b><div class="pg"><div style="width:${v / mx * 100}%"></div></div></span></div>`;
    }).join("")}</div>${cl.length ? '<div class="list">' + cl.map(([r, v]) => `<div class="rc u"><span><b>${RETO[r].t}</b>${RT(r)}<div class="pg"><div style="width:${Math.min(1, v) * 100}%"></div></div></span></div>`).join("") + "</div>" : ""}${sess >= 4 ? "<p>Llevas " + sess + " noches al hilo. Est\xEDrate y toma agua, carnal; la banqueta aqu\xED te espera.</p>" : ""}`);
    Snd.play(win ? "win" : "card");
    const t0 = performance.now(), g = (f) => () => {
      if (performance.now() - t0 > 500) f();
    };
    on("b1", g(run2));
    on("b0", g(() => {
      G = null;
      $("ov").hidden = true;
      title2();
    }));
    on("b3", g(() => {
      G = null;
      title2();
      lib2();
    }));
    on("b2", g(() => {
      S.after(G);
      close();
    }));
    on("b8", g(() => copiaR($("b8"))));
  }, anota2 = function(win, c) {
    const q = /* @__PURE__ */ new Date(), z = (n) => String(n).padStart(2, "0"), e = { v: window.__VER || 0, d: `${z(q.getMonth() + 1)}-${z(q.getDate())} ${z(q.getHours())}:${z(q.getMinutes())}`, win: win ? 1 : 0, af: G.t > S.END + 1 ? 1 : 0, h: G.hero, pic: G.pic, map: MAPS[G.map].n, mod: G.mod || "", t: Math.round(G.t), lv: G.lv, k: G.kills, b: G.best, c: (G.lgc || 0) + c, kr: win ? "" : G.killer, hc: G.hc || 0, hb: { ...G.hurtBy }, by: { ...G.by }, w: G.w.filter((w2) => !w2.sec).map((w2) => w2.k + (w2.pl ? "+" + w2.pl : w2.ev ? " evo" : w2.lv)), p: G.p.map((p) => p.k + p.lv), tr: { ...G.tr }, cm: { ...G.cm }, ch: [G.cs.n, G.cs.k], al: G.al && !G.al.w ? RK[G.al.rk][0] : "", fps: Math.round(fN / (fS || 1)), lag: fL };
    if (G.lgd) LG.log.pop();
    G.lgd = 1;
    G.lgc = e.c;
    LG.gan += c;
    if (!win) {
      LG.die[e.kr] = (LG.die[e.kr] || 0) + 1;
    }
    LG.log.push(e);
    if (LG.log.length > 15) LG.log.shift();
    saveL();
  }, reporte2 = function() {
    const L = LG.log.slice().reverse(), ua = navigator.userAgent, md = (k) => {
      const a = LG.log.map((x2) => x2[k]).sort((a2, b) => a2 - b);
      return a.length ? a[a.length >> 1] : 0;
    };
    return [
      "REPORTE BANQUETA",
      `versi\xF3n ${window.__VER || "artefacto"} | ${innerWidth}x${innerHeight} a ${devicePixelRatio}x | ${(ua.match(/Android [^;)]*|iPhone OS \S+|Windows NT \S+|Mac OS X \S+/) || ["?"])[0]} | Chrome ${(ua.match(/Chrome\/(\d+)/) || [0, "?"])[1]}`,
      `noches ${M.runs}, mejor ${dur(M.bt)}, m\xE1s tumbados ${M.bk}, Picor abierto ${M.pic}, estrellas ${nst()}/30, estampas ${M.est}, Due\xF1o ${M.due ? "vencido" : "pendiente"}`,
      `feria: traigo $${Math.floor(M.coin)}, ganada $${LG.gan}, gastada $${LG.gas} (desde que existe este reporte)`,
      `Libreta: ${li(M.lib)}`,
      `compras (mejora@noche): ${LG.buy.join(" ") || "nada"}`,
      `recetas ${Object.keys(M.known).length}/${Object.keys(W).length}, platillos ${Object.keys(M.plat).length}, retos ${Object.keys(M.reto).length}/${Object.keys(RETO).length}`,
      `me mata: ${li(LG.die)}`,
      `\xFAltimas ${L.length}: mediana ${dur(md("t"))}, nivel ${md("lv")}, ${md("k")} tumbados, $${md("c")}`,
      "",
      ...L.map((x2) => `${x2.d} v${x2.v} ${x2.win ? "GAN\xD3" : "muri\xF3 por " + x2.kr}${x2.af ? " en After" : ""} | ${x2.h} Picor ${x2.pic}, ${x2.map}${x2.mod ? ", reto " + x2.mod : ""} | ${dur(x2.t)}, nivel ${x2.lv}, ${x2.k} tumbados, combo ${x2.b}, $${x2.c} | armas: ${x2.w.join(", ")} | ingredientes: ${x2.p.join(", ") || "nada"} | da\xF1o hecho: ${li(x2.by)} | da\xF1o recibido (${x2.hc} golpes): ${li(x2.hb)} | chanclazo ${x2.ch[0]}, tumb\xF3 ${x2.ch[1]}${Object.keys(x2.cm).length ? " (" + li(x2.cm) + ")" : ""}${Object.keys(x2.tr).length ? " | tratos: " + li(x2.tr) : ""}${x2.al ? " | chal\xE1n " + x2.al : ""} | ${x2.fps} fps, ${x2.lag} trabones`),
      "",
      "errores: " + (LG.err.join(" // ") || "ninguno")
    ].join("\n");
  }, code2 = function() {
    const s = btoa(unescape(encodeURIComponent(JSON.stringify(M))));
    return "BANQUETA1." + s;
  }, uncode2 = function(t) {
    var _a2, _b2, _c2, _d2, _e;
    t = t.replace(/\s/g, "");
    if (!t.startsWith("BANQUETA1.")) return null;
    try {
      const o = JSON.parse(decodeURIComponent(escape(atob(t.slice(10))))), n = (v, a, b) => Math.min(b, Math.max(a, Math.floor(+v || 0))), q = { ...M0, lib: {}, known: {}, reto: {} };
      for (const k of ["coin", "runs", "bt", "bk", "est", "mi"]) q[k] = n(o[k], 0, 1e7);
      q.pic = n(o.pic, 0, 5);
      q.map = 0;
      for (const k in LIB) if ((_a2 = o.lib) == null ? void 0 : _a2[k]) q.lib[k] = n(o.lib[k], 0, LIB[k].m);
      for (const k in W) if ((_b2 = o.known) == null ? void 0 : _b2[k]) q.known[k] = 1;
      for (const k in RETO) if ((_c2 = o.reto) == null ? void 0 : _c2[k]) q.reto[k] = 1;
      q.plat = {};
      q.ant = [];
      for (const k in PL) if (PL[k].a && ((_d2 = o.plat) == null ? void 0 : _d2[k])) q.plat[k] = 1;
      if (Array.isArray(o.ant)) q.ant = Object.keys(ANT).filter((k) => o.ant.includes(k)).slice(0, 2);
      q.st = {};
      q.due = o.due ? 1 : 0;
      for (const h2 in HERO) for (let i = 0; i < 6; i++) if ((_e = o.st) == null ? void 0 : _e[h2 + i]) q.st[h2 + i] = 1;
      if (HERO[o.hero]) q.hero = o.hero;
      if (LOOK[o.look]) q.look = o.look;
      return q;
    } catch {
      return null;
    }
  }, mas2 = function() {
    open(`<h2>M\xE1s</h2><div class="row"><button id="b1">Sonido: ${M.snd ? "s\xED" : "no"}</button><button id="b2">Cumbia: ${M.mus ? "s\xED" : "no"}</button><button id="b5">N\xFAmeros: ${M.num ? "s\xED" : "no"}</button></div><h2 style="font-size:22px">Pasar tu avance</h2><p>Copia tu c\xF3digo aqu\xED y p\xE9galo en el otro cel o en la app.</p><button id="b6" class="ro">Copiar mi c\xF3digo</button><textarea id="cd" rows="3" placeholder="Pega aqu\xED un c\xF3digo" style="width:100%;font-size:16px;border-radius:12px;padding:10px;background:#1b0716;color:#fff6df;border:2px solid #5c2350;user-select:text;-webkit-user-select:text"></textarea><button id="b7">Cargar c\xF3digo</button><p id="ms" role="status"></p><h2 style="font-size:22px">Reporte t\xE9cnico</h2><p>Tus \xFAltimas 15 noches: armas, da\xF1o, qu\xE9 te mata, feria y datos del cel. C\xF3pialo y p\xE9gaselo a Claudio.</p><button id="b8" class="ro">Copiar reporte</button>${window.__VER ? "<p>Versi\xF3n " + window.__VER + "</p>" : ""}<button id="b0" data-esc="1" class="go">Volver</button>`);
    const tg = (id, k) => on(id, () => {
      M[k] = !M[k];
      Snd.set(M.snd, M.mus);
      saveM();
      mas2();
    });
    tg("b1", "snd");
    tg("b2", "mus");
    tg("b5", "num");
    on("b0", back);
    on("b8", () => copiaR($("b8")));
    const ms = (t) => $("ms").textContent = t;
    on("b6", async () => {
      const c = code2();
      try {
        await navigator.clipboard.writeText(c);
        ms("Copiado. P\xE9galo del otro lado.");
      } catch {
        $("cd").value = c;
        $("cd").select();
        ms("Selecciona y copia el texto de arriba.");
      }
    });
    let sure = "";
    on("b7", () => {
      const t = $("cd").value, q = uncode2(t);
      if (!q) return ms("Ese c\xF3digo no jala. Revisa que est\xE9 completo.");
      if (sure !== t) {
        sure = t;
        $("b7").textContent = "S\xED, reemplazar mi avance";
        return ms(`Trae $${q.coin}, ${Object.keys(q.known).length} recetas y ${Object.keys(q.reto).length} retos. Va a reemplazar lo que tienes aqu\xED.`);
      }
      M = q;
      saveM();
      killR();
      back();
    });
  }, noche2 = function() {
    const k = hoy(), D = MOD[k];
    open(`<h2>Reto de la noche</h2><div class="rc" style="background:var(--ro)"><span><b>${D.n}</b>${D.t}<br>Llega a las ${clk(D.g)} am y ganas una estampa.</span></div><button id="b1" class="go">${M.rn ? "Quitarlo" : "Va, me lo aviento"}</button><p>Cambia cada d\xEDa, y tambi\xE9n en cuanto lo cumples. Llevas <b>${M.est}</b> ${M.est === 1 ? "estampa" : "estampas"}.</p><div class="list">${Object.keys(LOOK).map((l) => {
      const ok = okL(l);
      return `<button class="rc ${ok ? "" : "u"}" data-k="${l}" ${ok ? "" : "disabled"} style="${M.look === l ? "background:var(--ro)" : ""}"><canvas data-k="${l}" width="160" height="160"></canvas><span><b>${LOOK[l][0]}</b>${ok ? M.look === l ? "Puesto. Toca para quitarlo" : "Toca para pon\xE9rtelo" : reqL(l)}</span></button>`;
    }).join("")}</div><button id="b0" data-esc="1">Volver</button>`);
    $("bx").querySelectorAll("canvas[data-k]").forEach((c) => {
      const q = c.getContext("2d");
      Art.enemy(q, okH(M.hero) ? M.hero : "chuy", 80, 104, 150, 0, 0);
      Art.look(q, c.dataset.k, 80, 104, 150, 0, 1);
    });
    on("b0", back);
    on("b1", () => {
      M.rn = !M.rn;
      saveM();
      back();
    });
    $("bx").querySelectorAll("button[data-k]").forEach((b) => b.onclick = () => {
      const l = b.dataset.k, y = $("ov").scrollTop;
      M.look = M.look === l ? "" : l;
      saveM();
      noche2();
      $("ov").scrollTop = y;
    });
  }, title2 = function() {
    $("title").hidden = false;
    $("hud").hidden = $("ch").hidden = true;
    saved = ls.get("ub-run") || saved;
    $("hs").innerHTML = Object.keys(HERO).map((k) => `<button data-h="${k}" class="${M.hero === k ? "on" : ""} ${okH(k) ? "" : "lk"}"><canvas data-i="${k}" data-e="1"></canvas>${okH(k) ? HERO[k].n : "\xBF?"}</button>`).join("");
    icons($("hs"));
    const ok = okH(M.hero);
    $("hd").textContent = ok ? HERO[M.hero].t + " " + CH[M.hero][0] + "." : (/^p\d$/.test(HERO[M.hero].lock) ? "Gana en Picor " + HERO[M.hero].lock[1] : RETO[HERO[M.hero].lock].t) + " para desbloquear.";
    {
      const y = M.selPic < 5 ? M.pic > M.selPic : M.due;
      $("pt").innerHTML = "Picor " + M.selPic + ": " + S.PIC[M.selPic] + "<small>" + (y ? M.st[M.hero + M.selPic] ? "Ya tienes esta estrella" : "Te falta la estrella de " + (ok ? HERO[M.hero].n : "\xBF?") : "Premio: " + PREM[M.selPic]) + "</small>";
    }
    $("pm").disabled = !M.selPic;
    $("pp").disabled = M.selPic >= M.pic;
    $("pl").disabled = !ok;
    $("ml").textContent = "Libreta $" + Math.floor(M.coin);
    if (!okM(M.map)) M.map = 0;
    $("mp").innerHTML = "<small>Calle</small>" + MAPS[M.map].n;
    $("mp").disabled = !okM(1);
    $("mn2").innerHTML = "<small>Reto de la noche</small>" + MOD[hoy()].n;
    $("mn2").className = M.rn ? "on" : "";
    $("cn").hidden = !saved;
    if (saved) $("cn").textContent = "Seguir tu noche (" + clk(saved.t) + " am)";
    $("pl").innerHTML = (saved ? "Empezar otra" : "Salir a la calle") + (M.ant.length ? `<small>Con ${M.ant.map((k) => ANT[k].n.toLowerCase()).join(" y ")}</small>` : "");
    $("hs").querySelectorAll("button").forEach((b) => b.onclick = () => {
      M.hero = b.dataset.h;
      title2();
    });
  }, begin2 = function() {
    fN = fS = fL = 0;
    pa = [];
    tx = [];
    rg = [];
    sp = [];
    dead = [];
    big = null;
    flash = shake = stop = slow = 0;
    cx = G.x;
    cy = G.y;
    moved = 0;
    kS = "";
    $("title").hidden = true;
    $("hud").hidden = false;
    $("ch").hidden = G.mod === "chancla";
    Snd.init();
    Snd.set(M.snd, M.mus);
    size2();
    close();
  }, run2 = function() {
    M.runs++;
    if (!okH(M.hero)) M.hero = "chuy";
    killR();
    G = S.newRun({ ...opt(), ant: M.ant });
    M.ant = [];
    saveM();
    begin2();
    saveR();
    if (G.mod) shout(MOD[G.mod].n, MOD[G.mod].t + " Llega a las " + clk(MOD[G.mod].g) + " am.", 3);
    else if (M.runs > 1) shout("3:00 am", HERO[G.hero].n + " sale a " + MAPS[G.map].n, 1.6);
  }, hud2 = function() {
    $("xp").firstElementChild.style.transform = "scaleX(" + Math.min(1, G.xp / S.need(G.lv)) + ")";
    $("hp").firstElementChild.style.transform = "scaleX(" + Math.max(0, G.hp / G.st.hp) + ")";
    const s = (i, t) => {
      if (i.textContent !== t) i.textContent = t;
    };
    s($("hp").querySelector("b"), Math.ceil(G.hp) + "/" + Math.round(G.st.hp));
    s($("kl"), "" + G.kills);
    s($("co"), "" + Math.floor(G.coin));
    const c = G.after ? "After " + dur(G.t - S.END) : clk(G.t) + " am";
    if ($("ck").dataset.c !== c + G.lv) {
      $("ck").dataset.c = c + G.lv;
      $("ck").innerHTML = c + "<small>Nivel " + G.lv + "</small>";
    }
    $("ch").firstElementChild.style.transform = "scaleY(" + G.chan + ")";
    $("ch").classList.toggle("on", G.chan >= 1);
    const q = JSON.stringify([G.al && [G.al.w, G.al.rk, G.al.dn > 0, G.al.rk < 3 ? G.al.xp / RKT[G.al.rk] * 12 | 0 : 0], G.w.map((w2) => [w2.k, w2.lv, w2.ev, w2.pl, w2.seal > 0]), G.p]);
    if (q !== kS) {
      kS = q;
      $("sl").innerHTML = "<div>" + G.w.filter((w2) => !w2.sec).map((w2) => `<i class="${w2.lv >= S.LW ? "mx" : ""} ${w2.pl ? "pl" : w2.ev ? "ev" : ""} ${w2.seal > 0 ? "se" : ""}"><canvas data-i="${w2.k}"></canvas>${w2.pl ? `<canvas class="s2" data-i="${mate(w2).k}"></canvas>` : ""}<b>${w2.ev ? "" : w2.lv}</b></i>`).join("") + "</div><div>" + G.p.map((p) => `<i class="${p.lv >= S.LP ? "mx" : ""}"><canvas data-i="${p.k}"></canvas><b>${p.lv}</b></i>`).join("") + "</div>" + (G.al && !G.al.w ? `<span class="al ${G.al.dn > 0 ? "se" : ""}"><canvas data-i="chalan" data-e="1"></canvas>${RK[G.al.rk][0]}${G.al.rk < 3 ? `<u><s style="width:${G.al.xp / RKT[G.al.rk] * 100}%"></s></u>` : ""}</span>` : "");
      icons($("sl"));
    }
  }, loop2 = function(now) {
    requestAnimationFrame(loop2);
    const rw2 = (now - lt) / 1e3 || 0, dt = Math.min(0.05, rw2);
    lt = now;
    if (G && !paused && rw2 < 1) {
      fN++;
      fS += rw2;
      if (rw2 > 0.045) fL++;
    }
    if (!$("title").hidden) {
      if (now - pT > (RM ? 1e9 : 50) || !pT) {
        pT = now;
        const c = $("po"), D = Math.min(2, devicePixelRatio || 1), wide = c.clientWidth >= 860 && c.clientWidth >= c.clientHeight, Wd = c.clientWidth * D | 0, H = c.clientHeight * D | 0, h2 = Math.max(1, wide ? H : ($("tw").clientHeight - $("mn").offsetHeight + 24) * D | 0);
        if (c.width !== Wd || c.height !== H) {
          c.width = Wd;
          c.height = H;
        }
        const q = c.getContext("2d");
        q.fillStyle = "#3d1034";
        q.fillRect(0, 0, Wd, H);
        Art.poster(q, Wd, h2, RM ? 1 : now / 1e3, wide ? Wd * 0.71 : Wd / 2);
        Art.banner(q, 0, -6, Wd, -6, Math.min(Wd, h2) * 0.05, Math.round(Wd / (54 * D)), 46 * D);
      }
      return;
    }
    if (!G || !w) return;
    if (!paused) {
      if (stop > 0) stop -= dt;
      else {
        let k = 1;
        if (slow > 0) {
          slow -= dt;
          k = 0.3;
        }
        acc += dt * k;
        while (acc >= 1 / 60) {
          acc -= 1 / 60;
          S.step(G, 1 / 60);
          if (G.phase !== "play") {
            acc = 0;
            break;
          }
        }
      }
      moved += hyp(G.mx, G.my) * dt;
      Snd.heat(Math.min(1, 0.15 + G.combo / 90 + (G.fever > 0 ? 1 : 0)));
      if ((svT += dt) > 5) {
        svT = 0;
        saveR();
      }
    }
    if (G.ev.length) drain2();
    draw2(paused ? 0 : dt, now);
    hud2();
    if (!paused && G.phase !== "play") {
      if (G.phase === "level") level2();
      else if (G.phase === "chup") chup2();
      else if (G.phase === "chest") chest2();
      else {
        if (!eT) eT = now;
        if (now - eT > 1100) {
          eT = 0;
          end2(G.phase === "win");
        }
      }
    }
  };
  var size = size2, drain = drain2, draw = draw2, tag = tag2, level = level2, chup = chup2, evolved = evolved2, served = served2, chest = chest2, menu = menu2, book = book2, lib = lib2, estre = estre2, retos = retos2, end = end2, anota = anota2, reporte = reporte2, code = code2, uncode = uncode2, mas = mas2, noche = noche2, title = title2, begin = begin2, run = run2, hud = hud2, loop = loop2;
  const $ = (i) => document.getElementById(i), RM = matchMedia("(prefers-reduced-motion:reduce)").matches, TAU = Math.PI * 2, { W, P, HERO, LIB, RETO, E, MOD, MAPS, PL, TR, ANT, PREM, CH, CM, RK, RKT } = S, pick = (a) => a[Math.random() * a.length | 0], hyp = Math.hypot;
  const ls = { get(k) {
    try {
      return JSON.parse(localStorage.getItem(k));
    } catch {
      return null;
    }
  }, set(k, v) {
    try {
      v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v));
    } catch {
    }
  } };
  const M0 = { coin: 0, lib: {}, known: {}, reto: {}, runs: 0, bt: 0, bk: 0, pic: 0, selPic: 0, hero: "chuy", snd: true, mus: true, num: true, map: 0, est: 0, mi: 0, look: "", rn: false, plat: {}, ant: [], st: {}, due: 0 };
  const LOOK = { lentes: ["Lentes oscuros", 1], navidad: ["Gorro navide\xF1o", 2], mariachi: ["Sombrero de charro", 3], luchador: ["M\xE1scara de luchador", 5], dj: ["Aud\xEDfonos de sonidero", 7], corona: ["Corona de la banqueta", 10], paliacate: ["Paliacate", 6, "s"], gallo: ["Cresta de gallo", 15, "s"], halo: ["Aureola", 30, "s"], bombin: ["Bomb\xEDn del Due\xF1o", 1, "d"] }, nst = () => Object.keys(M.st).length, okL = (l) => LOOK[l][2] === "s" ? nst() >= LOOK[l][1] : LOOK[l][2] ? !!M.due : M.est >= LOOK[l][1], reqL = (l) => LOOK[l][2] === "s" ? "Con " + LOOK[l][1] + " estrellas" : LOOK[l][2] ? "G\xE1nale al Due\xF1o del Local" : "Con " + LOOK[l][1] + (LOOK[l][1] > 1 ? " estampas" : " estampa"), MK = Object.keys(MOD);
  const hoy = () => {
    const q = /* @__PURE__ */ new Date();
    return MK[(Math.floor((q - q.getTimezoneOffset() * 6e4) / 864e5) + M.mi) % MK.length];
  }, okM = (i) => !MAPS[i].lock || lkP(MAPS[i].lock) || !!M.reto[MAPS[i].lock];
  let M = { ...M0, ...ls.get("ub-meta") }, saved = ls.get("ub-run"), G = null, paused = true, joy = null, keys = {}, u = 42, d = 1, w = 0, h = 0, cx = 0, cy = 0, sess = 0, svT = 0, moved = 0;
  const saveM = () => ls.set("ub-meta", M), lkP = (l) => /^p\d$/.test(l || "") && M.pic > +l[1], rw = (id) => Object.keys(RETO).filter((r) => M.reto[r]).some((r) => RETO[r].r.split(",").includes(id));
  const okSet = () => ({ w: Object.keys(W).filter((k) => !W[k].lock || lkP(W[k].lock) || rw("w:" + k)), p: Object.keys(P).filter((k) => !P[k].lock || lkP(P[k].lock) || rw("p:" + k)) }), okH = (k) => !HERO[k].lock || lkP(HERO[k].lock) || rw("h:" + k);
  const cv = $("cv"), x = cv.getContext("2d"), blk = [];
  const NM = { chancla: "La chancla", ardor: "El ardor", santo: "El santo", plato: "La Fiesta patronal", chalan: "Tu chal\xE1n", torito: "El torito" }, WI = { machete: "machete", taco: "taco", feria: "feria" };
  const icons = (r) => r.querySelectorAll("canvas[data-i]").forEach((c) => {
    c.width = c.height = 160;
    const q = c.getContext("2d"), i = c.dataset.i;
    c.dataset.e ? Art.enemy(q, i, 80, 90, 140, 0, 0) : Art.tower(q, i, 80, 84, 138, 1);
  });
  const rob = new ResizeObserver(() => size2());
  rob.observe(cv);
  (_a = document.fonts) == null ? void 0 : _a.load("20px Chango").then(() => {
    u = 0;
    size2();
  });
  let pa = [], tx = [], rg = [], sp = [], shake = 0, stop = 0, slow = 0, flash = 0, fc = "255,250,230", big = null, xpn = 0, xpt = 0, dead = [];
  const spark = (X, Y, n, col, v = 3, r = 0.06) => {
    if (RM) n = Math.min(n, 2);
    for (let i = 0; i < n && pa.length < 320; i++) {
      const a = Math.random() * TAU, s = v * (0.3 + Math.random());
      pa.push({ x: X, y: Y, dx: Math.cos(a) * s, dy: Math.sin(a) * s - 1.2, t: 0.3 + Math.random() * 0.35, r: r * (0.6 + Math.random()), c: Array.isArray(col) ? pick(col) : col });
    }
  };
  const txt = (X, Y, t, c = "#fff", s = 0.34, D = 0.7) => {
    if (tx.length > 22) {
      const i = tx.findIndex((t2) => t2.s < 0.3);
      if (i < 0 && s < 0.3) return;
      tx.splice(Math.max(0, i), 1);
    }
    tx.push({ x: X + (Math.random() - 0.5) * 0.3, y: Y - 0.4, t, c, s, d: D });
  }, ring = (X, Y, r, c, t = 0.35, f, fo) => rg.length < 70 && rg.push({ x: X, y: Y, r, c, t, T: t, f, fo });
  const shout = (t, s, D = 1.5, c = "#ffc928") => big = { t, s, d: D, D, c }, sh = (n) => shake = RM ? 0 : Math.min(0.5, Math.max(shake, n));
  const YELL = { 25: "\xA1\xC1NDALE!", 50: "\xA1A HUEVO!", 100: "\xA1FIEBRE!", 175: "\xA1NO MAMES!", 250: "\xA1QU\xC9 PINCHE MASACRE!", 400: "\xA1A LA VERGA!", 500: "\xA1IMPARABLE, CABR\xD3N!", 1e3: "\xA1PINCHE LEYENDA!" };
  const mv = () => {
    if (!G) return;
    let a = 0, b = 0;
    if (joy) {
      a = (joy.cx - joy.x) / 46;
      b = (joy.cy - joy.y) / 46;
    } else {
      a = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0);
      b = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0);
    }
    const q = hyp(a, b);
    if (q > 1) {
      a /= q;
      b /= q;
    }
    G.mx = q < 0.12 ? 0 : a;
    G.my = q < 0.12 ? 0 : b;
  };
  cv.addEventListener("pointerdown", (e) => {
    if (!G || paused || joy) return;
    Snd.init();
    joy = { id: e.pointerId, x: e.clientX, y: e.clientY, cx: e.clientX, cy: e.clientY };
    try {
      cv.setPointerCapture(e.pointerId);
    } catch {
    }
    mv();
  });
  addEventListener("pointermove", (e) => {
    if ((joy == null ? void 0 : joy.id) !== e.pointerId) return;
    joy.cx = e.clientX;
    joy.cy = e.clientY;
    const a = joy.cx - joy.x, b = joy.cy - joy.y, q = hyp(a, b);
    if (q > 60) {
      joy.x += a / q * (q - 60);
      joy.y += b / q * (q - 60);
    }
    mv();
  });
  const up = (e) => {
    if ((joy == null ? void 0 : joy.id) === e.pointerId) {
      joy = null;
      mv();
    }
  };
  addEventListener("pointerup", up);
  addEventListener("pointercancel", up);
  addEventListener("keydown", (e) => {
    var _a2, _b2;
    const k = e.key.toLowerCase();
    if (!G || !$("title").hidden) return;
    if (!$("ov").hidden) {
      if (/^[1-4]$/.test(k)) (_a2 = $("bx").querySelector(`[data-o="${k - 1}"]`)) == null ? void 0 : _a2.click();
      else if (k === "escape" && ((_b2 = $("b0")) == null ? void 0 : _b2.dataset.esc)) $("b0").click();
      return;
    }
    if (k === " ") {
      e.preventDefault();
      S.chancla(G);
      return;
    }
    if (k === "escape" || k === "p") {
      menu2();
      return;
    }
    if (k.startsWith("arrow")) e.preventDefault();
    keys[k] = 1;
    mv();
  });
  addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = 0;
    mv();
  });
  addEventListener("blur", () => {
    keys = {};
    joy = null;
    mv();
  });
  $("ch").addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!G || paused) return;
    if (!S.chancla(G)) txt(G.x, G.y, "A\xFAn no carga", "#fff", 0.34, 0.8);
  });
  $("pa").onclick = () => menu2();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      saveR();
      if (G && !paused) menu2();
      Snd.pause(true);
    } else Snd.pause(false);
  });
  const saveR = () => {
    if (G && G.phase !== "over" && G.phase !== "win") {
      saved = S.slim(G);
      if (G.phase === "level") saved.lvq = Math.max(1, G.lvq);
      ls.set("ub-run", saved);
    }
  }, killR = () => {
    saved = null;
    ls.set("ub-run", null);
  };
  const open = (html, c = "") => {
    paused = true;
    joy = null;
    keys = {};
    mv();
    $("ov").className = "ov " + c;
    $("bx").innerHTML = html;
    $("ov").hidden = false;
    $("ov").scrollTop = 0;
    icons($("bx"));
  }, close = () => {
    $("ov").hidden = true;
    if (G) paused = false;
  }, on = (id, f) => {
    const b = $(id);
    if (b) b.onclick = f;
  };
  const wnm = (w2) => w2.pl ? w2.pl === "combinado" ? "Plato combinado" : PL[w2.pl].n : w2.ev ? W[w2.k].ev.n : W[w2.k].n;
  const nm = (o) => o.t === "f" ? PL[o.id].n : o.t === "t" ? TR[o.k].n : o.t === "e" ? W[o.k].ev.n : o.t === "w" ? W[o.k].n : o.t === "p" ? P[o.k].n : o.k === "taco" ? "Un taquito" : "Feria";
  const CI = { fuerza: "habanera", alcance: "comal", carga: "bocina", iman: "mag", cura: "caldo", eco: "tortilla" }, chM = () => Math.min(100, Math.round(S.ultD(G) * S.ultF[G.hero] / (S.E.mamado.h * S.hpT(G)) * 100));
  const next = () => {
    if (G.phase === "level") level2();
    else if (G.phase === "chup") chup2();
    else close();
  };
  const mate = (w2) => G.w.find((q) => q.sec === w2.k) || w2, rows = () => G.w.filter((w2) => !w2.sec).map((w2) => `<div class="rc"><canvas data-i="${w2.k}"></canvas>${w2.pl ? `<canvas data-i="${mate(w2).k}"></canvas>` : ""}<span><b>${wnm(w2)}${w2.pl ? "" : ", nivel " + w2.lv + (w2.lv >= S.LW ? " (m\xE1ximo)" : "")}</b>${w2.pl ? PL[w2.pl].t : w2.ev ? W[w2.k].ev.t : W[w2.k].t}</span></div>`).join("") + G.p.map((p) => `<div class="rc"><canvas data-i="${p.k}"></canvas><span><b>${P[p.k].n}, nivel ${p.lv}</b>${P[p.k].t} por nivel</span></div>`).join("") + Object.keys(G.tr).map((k) => `<div class="rc"><canvas data-i="${TR[k].i}"></canvas><span><b>Trato: ${TR[k].n} \xD7${G.tr[k]}</b>${TR[k].g}, pero ${TR[k].p}</span></div>`).join("");
  const pr = (k) => {
    const v = M.lib[k] || 0, c = LIB[k].c * Math.pow(1.7, v);
    return Math.round(c / 5) * 5;
  };
  const RT = (r) => RETO[r].r.split(",").map((q) => q[0] === "l" ? "Look: " + LOOK[q.slice(2)][0] : q[0] === "$" ? q + " de feria" : q[0] === "e" ? q.slice(2) + " estampas" : q[0] === "w" ? "Arma: " + W[q.slice(2)].n : q[0] === "p" ? "Ingrediente: " + P[q.slice(2)].n : "Taquero: " + HERO[q.slice(2)].n).join(" y ");
  const clk = (t) => {
    const m = 180 + Math.min(180, t / S.END * 180);
    return (m / 60 | 0) + ":" + String(m % 60 | 0).padStart(2, "0");
  }, dur = (t) => (t / 60 | 0) + ":" + String(t % 60 | 0).padStart(2, "0");
  const LG = Object.assign({ log: [], err: [], by: {}, die: {}, gan: 0, gas: 0, buy: [] }, ls.get("ub-log")), saveL = () => ls.set("ub-log", LG);
  let fN = 0, fS = 0, fL = 0;
  addEventListener("error", (e) => {
    LG.err.push(`${e.message} @${(e.filename || "").split("/").pop()}:${e.lineno}`.slice(0, 160));
    if (LG.err.length > 6) LG.err.shift();
    saveL();
  });
  const li = (o) => Object.keys(o).filter((k) => Math.round(o[k])).sort((a, b) => o[b] - o[a]).map((k) => `${k} ${Math.round(o[k])}`).join(", ") || "nada";
  const copiaR = (b) => {
    const t = reporte2(), ok = () => b.textContent = "Copiado. P\xE9galo en el chat", no = () => {
      const a = document.createElement("textarea");
      a.value = t;
      a.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      document.body.appendChild(a);
      a.select();
      let y = false;
      try {
        y = document.execCommand("copy");
      } catch {
      }
      if (y) {
        a.remove();
        return ok();
      }
      a.style.cssText = "width:100%;min-height:40vh;font-size:16px;user-select:text;-webkit-user-select:text";
      a.readOnly = true;
      b.after(a);
      a.select();
      b.textContent = "Selecciona y copia el texto de abajo";
    };
    try {
      navigator.clipboard.writeText(t).then(ok, no);
    } catch {
      no();
    }
  };
  const back = () => {
    $("ov").hidden = true;
    title2();
  };
  window.__atras = () => {
    var _a2;
    if (!$("ov").hidden) {
      if ((_a2 = $("b0")) == null ? void 0 : _a2.dataset.esc) $("b0").click();
      return true;
    }
    if ($("title").hidden) {
      menu2();
      return true;
    }
    return false;
  };
  $("pm").onclick = () => {
    M.selPic--;
    title2();
  };
  $("pp").onclick = () => {
    M.selPic++;
    title2();
  };
  $("ml").onclick = lib2;
  $("mr").onclick = () => book2();
  $("mt").onclick = retos2;
  $("mm").onclick = mas2;
  $("mn2").onclick = noche2;
  $("mp").onclick = () => {
    do
      M.map = (M.map + 1) % MAPS.length;
    while (!okM(M.map));
    saveM();
    title2();
    $("hd").textContent = MAPS[M.map].t;
  };
  const opt = () => ({ map: okM(M.map) ? M.map : 0, mod: M.rn ? hoy() : null, hero: M.hero, pic: M.selPic, lib: M.lib, ok: okSet(), known: M.known });
  $("pl").onclick = run2;
  $("cn").onclick = () => {
    G = S.revive(opt(), saved);
    begin2();
  };
  let kS = "", eT = 0;
  {
    const c = $("ch").querySelector("canvas").getContext("2d");
    Art.chan(c, 70, 70, 130, 0.5);
  }
  let lt = 0, acc = 0, pT = 0;
  const boot = (q) => {
    if (q == null ? void 0 : q.meta) M = { ...M0, ...q.meta };
    if (q == null ? void 0 : q.run) saved = q.run;
    size2();
    title2();
    requestAnimationFrame(loop2);
  };
  const hot = (_b = window.claude) == null ? void 0 : _b.hot;
  (_c = hot == null ? void 0 : hot.snapshot) == null ? void 0 : _c.call(hot, () => {
    saveR();
    return { meta: M, run: saved };
  });
  (hot == null ? void 0 : hot.ready) ? hot.ready(boot) : boot((_d = hot == null ? void 0 : hot.data) != null ? _d : {});
  window.__ub = { get G() {
    return G;
  }, S, get paused() {
    return paused;
  } };
}
