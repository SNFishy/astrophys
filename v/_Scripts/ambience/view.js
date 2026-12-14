// Study ambience screen.  await dv.view("_Scripts/ambience")
// A calm full-screen study mode: a slowly turning planet, a focus timer, a soft background sound (made in the
// browser, no files) and a new planet fact every few minutes.
if (typeof dv !== "undefined") {
  const rj = async (p, d) => { try { return JSON.parse(await dv.io.load(p)); } catch (e) { return d; } };
  const PL = await rj("_Data/planets.json", []);
  const facts = PL.map(p => ({ t: p.name, d: p.blurb + " " + (p.facts || []).slice(1, 4).map(f => f[0] + " " + f[1]).join(" · ") + ".", p }));
  const root = dv.container.createDiv({ cls: "ex am" });
  let fi = Math.floor(Math.random() * facts.length), mode = 25, left = 25 * 60, run = false, tick = null, onBreak = false, rounds = 0;
  root.innerHTML = `<div class="am-scr"><div class="am-bg"></div><div class="am-3d"></div>
    <div class="am-top"><button class="am-b am-fs" title="Full screen">⛶ Full screen</button><button class="am-b am-snd">🔈 Sound off</button><input type="range" class="am-vol" min="0" max="100" value="35" title="Volume"><select class="am-kind"><option value="brown">Soft rain</option><option value="pink">Waves</option><option value="hum">Low hum</option></select></div>
    <div class="am-mid"><div class="am-lab">Focus</div><div class="am-time">25:00</div>
      <div class="am-ctl"><button class="am-b am-go">▶ Start</button><button class="am-b am-rs">↺</button><button class="am-b am-m" data-m="25">25 / 5</button><button class="am-b am-m" data-m="50">50 / 10</button></div>
      <div class="am-rounds"></div></div>
    <div class="am-fact"><div class="am-fk">Planet</div><div class="am-ft"></div><div class="am-fd"></div></div></div>
    <div class="ex-note">Tip: press Full screen, then Esc to leave. The timer also counts your rounds today on this screen. Sounds are generated live (filtered noise), not recordings.</div>`;
  const scr = root.querySelector(".am-scr");
  const box = root.querySelector(".am-3d"); box.style.height = "520px";
  const cv = document.createElement("canvas"); cv.style.cssText = "width:100%;height:100%;display:block"; box.appendChild(cv);
  const ctx = cv.getContext("2d"); let cur = null, rot = 0, raf = 0;
  const still = () => document.body.classList.contains("oc-lk-still");
  const draw = () => {
    if (!root.isConnected) { cancelAnimationFrame(raf); return; }
    const dpr = window.devicePixelRatio || 1, W = box.clientWidth, H = box.clientHeight;
    if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    if (cur) {
      const p = cur, cx = W / 2, cy = H / 2, R0 = Math.min(W, H) * (p.ring ? 0.2 : 0.28), tilt = (p.tilt || 0) * Math.PI / 180;
      const ring = (front) => { if (!p.ring) return; ctx.save(); ctx.beginPath(); front ? ctx.rect(0, cy, W, H) : ctx.rect(0, 0, W, cy); ctx.clip();
        ctx.translate(cx, cy); ctx.rotate(tilt);
        for (const [k, a] of [[2.2, .35], [1.9, .6], [1.6, .45]]) { ctx.beginPath(); ctx.ellipse(0, 0, R0 * k, R0 * k * 0.28, 0, 0, 7); ctx.strokeStyle = `rgba(${p.ring},${a})`; ctx.lineWidth = R0 * 0.18; ctx.stroke(); }
        ctx.restore(); };
      ring(false);
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R0, 0, 7); ctx.clip();
      ctx.translate(cx, cy); ctx.rotate(tilt);
      const bands = p.bands || [p.color || "#999"], bh = 2 * R0 / bands.length;
      bands.forEach((c, k) => { ctx.fillStyle = c; ctx.fillRect(-R0 * 1.5, -R0 + k * bh - 1, R0 * 3, bh + 2); });
      if (p.spots) for (let k = 0; k < 6; k++) { const ph = rot + k * 1.05; if (Math.cos(ph) < 0) continue; ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.beginPath(); ctx.arc(Math.sin(ph) * R0 * 0.8, (k - 2.5) * R0 * 0.22, R0 * 0.08, 0, 7); ctx.fill(); }
      ctx.rotate(-tilt);
      const g = ctx.createRadialGradient(-R0 * .35, -R0 * .35, R0 * .1, 0, 0, R0 * 1.05);
      g.addColorStop(0, "rgba(255,255,255,.18)"); g.addColorStop(.6, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.65)");
      ctx.fillStyle = g; ctx.fillRect(-R0, -R0, 2 * R0, 2 * R0); ctx.restore();
      ring(true);
    }
    if (!still()) rot += 0.004;
    raf = requestAnimationFrame(draw);
  };
  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const show = async () => {
    const f = facts[fi % facts.length];
    root.querySelector(".am-ft").textContent = f.t; root.querySelector(".am-fd").textContent = f.d;
    cur = f.p; if (!raf) draw();
  };
  const paint = () => {
    root.querySelector(".am-time").textContent = fmt(left);
    root.querySelector(".am-lab").textContent = onBreak ? "Break" : "Focus";
    root.querySelector(".am-go").textContent = run ? "❚❚ Pause" : "▶ Start";
    root.querySelectorAll(".am-m").forEach(b => b.classList.toggle("is-on", Number(b.dataset.m) === mode));
    root.querySelector(".am-rounds").innerHTML = rounds ? "●".repeat(rounds) + ` <span>${rounds} round${rounds > 1 ? "s" : ""} done</span>` : "";
    scr.classList.toggle("is-break", onBreak);
  };
  const chime = () => { try { const c = new (window.AudioContext || window.webkitAudioContext)(); [660, 880].forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; o.type = "sine"; g.gain.setValueAtTime(0.0001, c.currentTime + i * .25); g.gain.exponentialRampToValueAtTime(0.25, c.currentTime + i * .25 + .02); g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + i * .25 + 1.2); o.connect(g).connect(c.destination); o.start(c.currentTime + i * .25); o.stop(c.currentTime + i * .25 + 1.3); }); setTimeout(() => c.close(), 2500); } catch (e) {} };
  const step = () => {
    if (!root.isConnected) { clearInterval(tick); stopSound(); return; }
    left--; if (left % 240 === 0) { fi++; show(); }
    if (left <= 0) { chime(); if (!onBreak) rounds++; onBreak = !onBreak; left = (onBreak ? (mode === 25 ? 5 : 10) : mode) * 60; fi++; show(); }
    paint();
  };
  root.querySelector(".am-go").onclick = () => { run = !run; clearInterval(tick); if (run) tick = setInterval(step, 1000); paint(); };
  root.querySelector(".am-rs").onclick = () => { run = false; clearInterval(tick); onBreak = false; left = mode * 60; paint(); };
  root.querySelectorAll(".am-m").forEach(b => b.onclick = () => { mode = Number(b.dataset.m); run = false; clearInterval(tick); onBreak = false; left = mode * 60; paint(); });
  root.querySelector(".am-fs").onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else scr.requestFullscreen && scr.requestFullscreen().catch(() => {}); };
  // sound: filtered noise generated with Web Audio
  let ac = null, gain = null, src = null;
  const stopSound = () => { try { src && src.stop(); ac && ac.close(); } catch (e) {} ac = src = gain = null; };
  const startSound = () => {
    stopSound(); ac = new (window.AudioContext || window.webkitAudioContext)();
    const kind = root.querySelector(".am-kind").value, n = ac.sampleRate * 4, buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
    let last = 0, b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1;
      if (kind === "brown") { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
      else if (kind === "pink") { b0 = 0.997 * b0 + w * 0.029591; b1 = 0.985 * b1 + w * 0.032534; b2 = 0.95 * b2 + w * 0.048056; d[i] = (b0 + b1 + b2 + w * 0.05) * 0.9 * (0.55 + 0.45 * Math.sin(i / ac.sampleRate * Math.PI * 2 / 4)); }
      else d[i] = 0.35 * Math.sin(i / ac.sampleRate * 2 * Math.PI * 55) + 0.05 * w; }
    src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
    const f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = kind === "hum" ? 300 : 900;
    gain = ac.createGain(); gain.gain.value = Number(root.querySelector(".am-vol").value) / 100 * 0.5;
    src.connect(f).connect(gain).connect(ac.destination); src.start();
  };
  const snd = root.querySelector(".am-snd");
  snd.onclick = () => { if (ac) { stopSound(); snd.textContent = "🔈 Sound off"; } else { startSound(); snd.textContent = "🔊 Sound on"; } };
  root.querySelector(".am-vol").oninput = e => { if (gain) gain.gain.value = Number(e.target.value) / 100 * 0.5; };
  root.querySelector(".am-kind").onchange = () => { if (ac) startSound(); };
  if (!facts.length) return; paint(); await show();
}
