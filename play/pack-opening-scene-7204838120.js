
(() => { const css = document.createElement("style"); css.textContent = "#first-scene{position:fixed;inset:0;z-index:80;overflow:hidden;background:#04060c;color:var(--cream);touch-action:none;user-select:none;-webkit-user-select:none;--w:min(100cqw,219cqh)}\n#first-scene.out{opacity:0;pointer-events:none;transition:opacity .35s .2s}\n@container game (min-aspect-ratio:19/10) and (max-aspect-ratio:5/2){#first-scene{--w:max(100cqw,219cqh)}}\n.fs-view,.fs-cut{position:absolute;inset:0;overflow:hidden}.fs-view,.fs-say{pointer-events:none}\n.fs-cut{display:grid;place-items:center}\n.fs-pic{position:relative;flex:none;width:var(--w);aspect-ratio:219/100;will-change:transform}\n.fs-pic>img{display:block;width:100%;height:100%}\n.fs-pic>i{position:absolute;pointer-events:none}\n.fs-glow{aspect-ratio:1;translate:-50% -50%;opacity:0}\n.fs-spark{width:3px;height:3px;border-radius:50%;background:currentColor;box-shadow:0 0 6px 1px currentColor;opacity:0}\n.fs-flake{width:3px;height:3px;border-radius:50%;background:currentColor}\n.fs-night,.fs-alone{inset:0;opacity:0}\n.fs-night{background:linear-gradient(#020308 40%,#02030899)}\n.fs-alone{background:radial-gradient(ellipse 27% 85% at 43% 62%,#050a1600 38%,#050a1699 62%,#050a16f5 100%)}\n.fs-sky{left:43.6%;top:5%;width:46.5%;height:13.5%;transform-origin:100% 50%;background:#081018;mask:linear-gradient(#0000,#000 28%,#000 76%,#0000),linear-gradient(90deg,#0000,#000 9%);mask-composite:intersect}\n.fs-say{position:absolute;left:0;right:0;bottom:max(24px,calc(var(--ib) + 14px));margin:0 24px;text-align:center;font:900 max(22px,3.4cqh)/1.3 var(--body);text-shadow:0 0 3px #000,0 0 3px #000,0 2px 10px #000}\n.fs-say.near{right:auto;left:max(20px,calc(50% - var(--w)*.47),calc(var(--il) + 8px));margin:0}\n.fs-skip{position:absolute;right:max(10px,var(--ir));bottom:max(8px,var(--ib));min-height:44px;padding:6px 12px;border:0;background:none;box-shadow:none;color:#dfe5f2;font:500 14px var(--body);text-decoration:underline;text-underline-offset:4px;text-shadow:0 0 3px #000,0 1px 6px #000}\n.fs-card{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0b0f1c;animation:fade .35s both}\n.fs-logo{height:max(min(84px,24cqh),15cqh);max-width:80cqw}\n.fs-card small{margin-top:8px;font:700 max(16px,2.4cqh)/1.3 var(--body);color:var(--gold)}\n.fs-card p{display:flex;align-items:center;gap:12px;margin:min(34px,8cqh) 0 0;animation:fade .45s .35s both}\n.fs-card p img{width:52px;height:52px;object-fit:contain}\n.fs-card b{font:900 max(20px,3cqh)/1.3 var(--body)}\n.fs-gate b{margin-top:min(40px,10cqh);animation:fs-wait 1.8s ease-in-out infinite}@keyframes fs-wait{50%{opacity:.45}}@media(prefers-reduced-motion:reduce){.fs-gate b{animation:none}}\n"; document.head.append(css); })();
(function (root) {
  "use strict";
  const T = root.I18n.t,
    First = root.SoeFirst,
    DEAF = 0.4, // 장면이 뜨기 전에 누르던 손은 받지 않는다(초)
    CARD = 2.2, // 끝 카드(초)
    LEAVE = 0.3, // 끝 카드의 글이 사라지는 시간(초)
    RISE = 0.3, // 어둠에서 밝아지는 시간(초)
    AHEAD = 0.25, // 소리를 미리 거는 시간(초)
    FIVE = ["forge-good-1", "forge-good-2", "forge-good-3", "forge-good-4", "forge-perfect-1"],
    five = (at, step, gain) => FIVE.map((id, i) => [at + i * step, id, gain * [1, 0.8, 0.7, 0.8, 0.75][i]]);
  const CUTS = [
    {
      secs: 4,
      say: ["first.again", "near"],
      pan: [[1.03, 0, 0], [1.1, 0, -2]],
      hear: [...five(0.15, 0.34, 1), ...five(2.1, 0.34, 1)],
      paint(c) {
        const hot = c.glow(48, 86, 44, "255,150,50");
        for (const at of [0.15, 0.49, 0.83, 1.17, 1.51, 2.1, 2.44, 2.78, 3.12, 3.46]) {
          c.move(hot, [{ opacity: 0.75 }, { opacity: 0 }], 0.3, at);
          c.sparks(48, 85, 3, at, "#ffd27a");
        }
      },
    },
    {
      secs: 4,
      say: ["first.stolen"],
      pan: [[1.12, 0, 3], [1.04, 0, 0]],
      hard: true,
      hear: [[3.2, "boom-1", 1.5]],
      paint(c) {
        c.move(c.glow(35, 47, 40, "255,190,90"), [{ opacity: 0.25 }, { opacity: 0.8, offset: 0.35 }, { opacity: 0.5, offset: 0.6 }, { opacity: 0 }], 3.2);
        c.move(c.layer("night"), [{ opacity: 0 }, { opacity: 0.86 }], 1.2, 2.1);
        c.shake(3.2);
      },
    },
    {
      secs: 6,
      say: ["first.guard"],
      pan: [[1.02, 1, 0], [1.1, -3, -2]],
      hear: [[0, "amb-wind-1", 1.3], [0.8, "thud-1", 1.8, 0.8], [1.75, "thud-2", 1.7, 0.72], [2.9, "thud-1", 1.8, 0.66], [4.2, "thud-2", 1.7, 0.76]],
      paint(c) {
        const fire = c.glow(86.5, 70, 34, "255,140,40");
        c.move(fire, [0.35, 0.6, 0.42, 0.7, 0.38, 0.62, 0.35].map((opacity) => ({ opacity })), 2.1, 0, { iterations: 3 });
        for (let at = 0; at < 5.4; at += 0.45) c.ember(86 + Math.random() * 3, 66, at, "#ffb45a");
      },
    },
    {
      secs: 4,
      pan: [[1.1, -2, 0], [1.03, 0, 0]],
      hear: [[1.2, "boom-1", 0.5, 0.8], [1.8, "boom-1", 0.5, 0.8], [3, "boom-1", 0.62, 0.72]],
      paint(c) {
        for (let i = 0; i < 16; i++) c.snow(4);
        const vein = c.glow(80, 42, 30, "120,190,255");
        c.move(vein, [{ opacity: 0.05 }, { opacity: 0.05 }], 1.2);
        for (const at of [1.2, 1.8, 3]) c.move(vein, [{ opacity: 0.55 }, { opacity: 0.08 }], at === 3 ? 1 : 0.55, at);
      },
    },
    {
      secs: 7,
      pan: [[1.12, 2, -4], [1.03, 0, 0]],
      hear: [[0.6, "forge-perfect-1", 0.95, 0.9], [1.7, "forge-perfect-2", 1, 0.9], [2.8, "forge-perfect-3", 1.15, 0.9], [2.8, "boom-1", 0.7], ...five(3.5, 0.34, 0.6), ...five(5.25, 0.36, 0.28)],
      paint(c) {
        const dark = c.layer("alone"),
          hit = c.glow(47.5, 83, 46, "110,200,255");
        c.move(dark, [{ opacity: 1 }, { opacity: 1 }], 2.8);
        c.move(dark, [{ opacity: 1 }, { opacity: 0 }], 0.7, 2.8);
        c.move(dark, [{ opacity: 0 }, { opacity: 0.9 }], 1.5, 5.4);
        for (const [i, at] of [0.6, 1.7, 2.8].entries()) {
          c.move(hit, [{ opacity: 0.7 + i * 0.15 }, { opacity: 0.12 }], i === 2 ? 1.6 : 0.7, at);
          c.sparks(47.5, 80, 5 + i * 3, at, "#a8e4ff");
        }
      },
    },
    {
      secs: 5,
      say: ["first.vow"],
      pan: [[1.09, 3, 3], [1.02, 0, 0]],
      hear: [],
      music: true,
      paint(c) {
        c.move(c.layer("sky"), [{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], 1.5, 0.5, { easing: "cubic-bezier(.5,0,.6,1)" });
        c.move(c.glow(43, 14.5, 16, "130,215,255"), [{ opacity: 0 }, { opacity: 0.9, offset: 0.2 }, { opacity: 0.35 }], 1.6);
        c.move(c.glow(88.5, 10.5, 15, "130,215,255"), [{ opacity: 0 }, { opacity: 0.95, offset: 0.25 }, { opacity: 0.4, offset: 0.6 }, { opacity: 0.6 }], 3, 1.95);
      },
    },
  ];
  const ONCE = { fill: "forwards", easing: "ease-out" };
  function brush(pic, still) {
    const add = (cls, css) => {
        const el = document.createElement("i");
        el.className = "fs-" + cls;
        el.style.cssText = css || "";
        pic.append(el);
        return el;
      },
      move = (el, frames, secs, at = 0, more) => el.animate(frames, { duration: secs * 1000, delay: at * 1000, ...ONCE, ...more }),
      fly = (cls, x, y, color, frames, secs, at, more) => still || (move(add(cls, `left:${x}%;top:${y}%;color:${color}`), frames, secs, at, more));
    return {
      move,
      layer: (name) => add(name),
      glow: (x, y, w, rgb) => add("glow", `left:${x}%;top:${y}%;width:${w}%;background:radial-gradient(closest-side,rgba(${rgb},.9),rgba(${rgb},.32) 45%,rgba(${rgb},0))`),
      sparks(x, y, n, at, color) {
        for (let i = 0; i < n; i++) {
          const dx = (Math.random() * 2 - 1) * 150,
            up = 50 + Math.random() * 110;
          fly("spark", x + (Math.random() * 4 - 2), y, color, [{ opacity: 1, transform: "translate(0,0)" }, { opacity: 1, transform: `translate(${dx * 0.7}px,${-up}px)`, offset: 0.55 }, { opacity: 0, transform: `translate(${dx}px,${-up * 0.7}px)` }], 0.5 + Math.random() * 0.45, at);
        }
      },
      ember: (x, y, at, color) => fly("spark", x, y, color, [{ opacity: 0, transform: "translate(0,0)" }, { opacity: 0.9, offset: 0.2 }, { opacity: 0, transform: `translate(${Math.random() * 40 - 26}px,${-60 - Math.random() * 50}px)` }], 1.6, at),
      snow(secs) {
        const x = Math.random() * 100,
          slow = 5 + Math.random() * 3;
        fly("flake", x, -3, "#cfd8ea", [{ opacity: 0.7, transform: "translate(0,0)" }, { opacity: 0.7, transform: "translate(-7cqw,108cqh)" }], slow, -Math.random() * slow, { easing: "linear", iterations: Math.ceil(secs / slow) + 1 });
      },
      shake: (at) => still || pic.parentNode.animate([0, -5, 4, -3, 2, 0].map((y) => ({ transform: `translateY(${y}px)` })), { duration: 420, delay: at * 1000 }),
    };
  }
  function create(ctx, cut1) {
    const { audio } = ctx,
      pics = [cut1];
    let box = null,
      now = -1, // 지금 컷
      t = 0, // 그 컷의 시계(초)
      alive = 0, // 장면이 뜬 뒤의 시계(초)
      card = null,
      gate = null, // 눌러 시작하는 화면
      last = 0,
      done = null,
      sound = null;
    const here = (n) => !pics[n] || pics[n].complete,
      good = (n) => pics[n]?.complete && pics[n].naturalWidth > 0,
      feed = () => {
        const n = pics.length;
        if (n < CUTS.length && (gate || n <= Math.max(now, 0) + 2) && here(n - 1)) (pics[n] = First.image(n)).decode().catch(() => {});
      };
    const open = () => audio.context?.state === "running" && !ctx.muted();
    function hear() {
      if (sound || (gate ? !audio.context || ctx.muted() : !open())) return;
      const g = audio.context.createGain();
      g.gain.value = 2.4;
      g.connect(audio.sfx);
      const mine = (sound = { g, buffers: null, srcs: new Set(), tag: document.createElement("script") });
      root.SoeFirstSound = async (files) => {
        delete root.SoeFirstSound;
        const got = {};
        await Promise.all(Object.entries(files).map(async ([id, uri]) => (got[id] = await root.SoeMix.decode(audio.context, uri).catch(() => null))));
        if (sound === mine) mine.buffers = got;
      };
      mine.tag.src = First.files.sound;
      mine.tag.onerror = () => (mine.buffers = {});
      document.head.append(mine.tag);
    }
    function ring(cut) {
      if (!sound?.buffers || !open()) return;
      for (const note of cut.hear) {
        const [at, id, gain, rate = 1] = note,
          wait = at - t;
        if (cut.rung.has(note) || wait > AHEAD) continue;
        cut.rung.add(note);
        const buffer = sound.buffers[id];
        if (!buffer || wait < -0.15) continue;
        const c = audio.context,
          src = c.createBufferSource(),
          g = c.createGain(),
          from = c.currentTime + Math.max(0, wait);
        src.buffer = buffer;
        src.playbackRate.value = rate;
        g.gain.value = gain;
        if (id.startsWith("amb-")) {
          g.gain.setValueAtTime(0, from);
          g.gain.linearRampToValueAtTime(gain, from + 0.8);
          g.gain.setValueAtTime(gain, from + cut.secs - 1.2);
          g.gain.linearRampToValueAtTime(0, from + cut.secs);
        }
        src.connect(g).connect(sound.g);
        src.onended = () => (g.disconnect(), sound?.srcs.delete(src));
        sound.srcs.add(src);
        src.start(from);
      }
    }
    const hush = () => {
      if (!sound) return;
      const { g, srcs, tag } = sound,
        at = audio.context.currentTime;
      sound = null;
      tag.remove();
      g.gain.setValueAtTime(g.gain.value, at);
      g.gain.linearRampToValueAtTime(0, at + 0.06);
      for (const src of srcs) src.stop(at + 0.08);
      setTimeout(() => g.disconnect(), 200);
    };
    function mount() {
      box = document.createElement("div");
      box.id = "first-scene";
      box.innerHTML = `<div class="fs-view"></div><p class="fs-say" role="status"></p><button class="fs-skip">${T("open.skip")}</button>`;
      box.addEventListener("pointerdown", (e) => (e.preventDefault(), skip()));
      box.addEventListener("pointerup", () => gate && begin());
      box.addEventListener("click", (e) => (e.stopPropagation(), e.detail || (gate ? begin() : skip())));
      document.body.append(box);
      last = performance.now();
      requestAnimationFrame(tick);
    }
    function wait() {
      gate = document.createElement("div");
      gate.className = "fs-card fs-gate";
      gate.innerHTML = `<img class="fs-logo" alt="${T("app.title")}" src="${root.I18n.logo("big")}"><small>${T("app.tagline")}</small><b role="status">${T("first.tap")}</b>`;
      box.querySelector(".fs-view").replaceChildren(gate);
      box.querySelector(".fs-skip").hidden = true;
    }
    function begin() {
      gate = null;
      alive = 0;
      box.querySelector(".fs-skip").hidden = false;
      show(0);
    }
    function show(n) {
      const cut = CUTS[n],
        view = document.createElement("div"),
        pic = document.createElement("div"),
        still = ctx.reduced(),
        at = ([k, x, y]) => ({ transform: `translate(${x}%,${y}%) scale(${k})` });
      now = n;
      t = 0;
      cut.rung = new Set();
      view.className = "fs-cut";
      view.dataset.cut = n + 1;
      pic.className = "fs-pic";
      pic.append(pics[n]);
      view.append(pic);
      box.querySelector(".fs-view").replaceChildren(view);
      if (!still) pic.animate(cut.pan.map(at), { duration: cut.secs * 1000 + 400, fill: "both", easing: "cubic-bezier(.3,.1,.5,1)" });
      cut.paint(brush(pic, still));
      if (!cut.hard) view.animate([{ opacity: 0 }, { opacity: 1 }], { duration: RISE * 1000 });
      const say = box.querySelector(".fs-say");
      say.className = "fs-say" + (cut.say?.[1] ? " " + cut.say[1] : "");
      say.textContent = cut.say ? T(cut.say[0]) : "";
      if (cut.say) say.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, delay: 350, fill: "both" });
      if (n) drop(n - 1);
      feed();
    }
    const drop = (n) => {
      for (let i = 0; i <= n; i++) pics[i]?.removeAttribute("src"), i < pics.length && (pics[i] = null);
    };
    function next() {
      for (let n = now + 1; n < CUTS.length; n++) {
        if (good(n)) return show(n);
        feed();
      }
      finish();
    }
    function finish() {
      if (card) return;
      First.mark();
      drop(CUTS.length - 1);
      pics.length = 0;
      hush();
      t = 0;
      card = document.createElement("div");
      card.className = "fs-card";
      card.innerHTML = `<img class="fs-logo" alt="${T("app.title")}" src="${root.I18n.logo("big")}"><small>${T("app.tagline")}</small><p><img alt="" src="${ctx.sword}"><b>${T("first.iron")}</b></p>`;
      box.querySelector(".fs-view").replaceChildren(card);
      box.querySelector(".fs-say").textContent = "";
      box.querySelector(".fs-skip").hidden = true;
    }
    function close() {
      const old = box,
        fn = done;
      box = null;
      document.removeEventListener("visibilitychange", rest);
      const gone = [...card.children].map((el) => el.animate([{ opacity: getComputedStyle(el).opacity }, { opacity: 0 }], { duration: LEAVE * 1000, fill: "forwards" }).finished);
      card = null;
      Promise.all(gone).catch(() => {}).then(() => leave(old, fn));
    }
    function leave(old, fn) {
      old.classList.add("out");
      setTimeout(() => old.remove(), 600);
      removeEventListener("keydown", press, true);
      fn();
    }
    function skip() {
      if (!box || gate || alive < DEAF) return;
      if (!card) finish();
      else if (t > 0.25) close();
    }
    function tick(at) {
      if (!box) return;
      requestAnimationFrame(tick);
      const dt = Math.min(1, Math.max(0, (at - last) / 1000));
      last = at;
      t += dt;
      alive += dt;
      if (gate) return hear(), feed();
      if (card) return void (t >= CARD && close());
      const cut = CUTS[now];
      hear();
      ring(cut);
      feed();
      if (cut.music) audio.scene("forge");
      else if (now > 1) audio.warm("forge");
      if (t >= cut.secs) next();
    }
    function rest() {
      for (const a of box.getAnimations({ subtree: true })) document.hidden ? a.pause() : a.playState === "paused" && a.play();
      last = performance.now();
    }
    function press(e) {
      e.stopImmediatePropagation();
      if (!["Space", "Enter", "Escape"].includes(e.code)) return;
      e.preventDefault();
      if (!e.repeat) gate ? begin() : skip();
    }
    return {
      heard() {
        hear();
        return !sound || !!sound.buffers;
      },
      get at() {
        return { gate: !!gate, cut: card ? 0 : now + 1, t, card: !!card, held: pics.filter(Boolean).length, sound: !!sound };
      },
      get hungry() {
        return !card && (pics.length < CUTS.length || !here(CUTS.length - 1));
      },
      play(fn) {
        done = fn;
        if (audio.context) audio.endSong(0.4);
        addEventListener("keydown", press, true);
        document.addEventListener("visibilitychange", rest);
        mount();
        ctx.gate ? wait() : show(0);
      },
    };
  }
  root.SoeScene = { create };
})(window);
