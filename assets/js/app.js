/* =========================================================
   ChemieLab – App-Logik
   Reines Vanilla-JS, alles läuft lokal im Browser.
   ========================================================= */

(function () {
  "use strict";

  const D = window.CHEMIE;
  const FILMS = window.LONG_VIDEOS || [];
  const DEEP = window.DEEP_VIDEOS || [];
  const ALL_FILMS = FILMS.concat(DEEP);
  function filmOf(id) { return ALL_FILMS.find(function (f) { return f.id === id; }); }
  const $ = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pct(c, t) { return t ? Math.round((c / t) * 100) : 0; }
  function clamp(n, a, b) { return Math.min(b, Math.max(a, n)); }
  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function dayOfYear() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now - start) / 86400000);
  }
  function fmtTime(sec) {
    sec = Math.round(sec);
    return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
  }
  function topicOf(id) { return D.topics.find(function (t) { return t.id === id; }); }
  function areaOf(t) { return D.areas[t.area] || { name: "Chemie", color: "#0e9f6e" }; }

  const ALL_LESSONS = [];
  D.topics.forEach(function (t) {
    t.lessons.forEach(function (l) {
      ALL_LESSONS.push({ topic: t, lesson: l, key: t.id + "/" + l.id });
    });
  });

  /* ---------------- Icons ---------------- */

  const ICONS = {
    atom: '<circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9.5" ry="4.2"/><ellipse cx="12" cy="12" rx="9.5" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="4.2" transform="rotate(120 12 12)"/>',
    bond: '<circle cx="6.5" cy="12" r="3"/><circle cx="17.5" cy="12" r="3"/><path d="M9.5 12h5"/>',
    redox: '<path d="M3 12h11"/><path d="M10 8l4 4-4 4"/><path d="M21 6v5h-5"/><path d="M21 6l-3.5 3.5"/>',
    flask: '<path d="M9 3h6v5l4.5 9.5A2 2 0 0 1 17.7 21H6.3a2 2 0 0 1-1.8-3.5L9 8V3z"/><path d="M7.5 14.5h9"/><path d="M10 3h4"/>',
    energy: '<path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2z"/>',
    chain: '<circle cx="7" cy="12" r="3"/><circle cx="17" cy="12" r="3"/><path d="M10 12h4"/><circle cx="12" cy="5.5" r="2"/><path d="M10.6 9.7 11.4 7.4M13.4 9.7 12.6 7.4"/>',
    calc: '<rect x="4" y="2.5" width="16" height="19" rx="2.5"/><path d="M8 7h8M8 12h2M12 12h2M16 12h.01M8 16h2M12 16h2M16 16h.01M8 19h2M12 19h2M16 19h.01"/>',
    battery: '<rect x="2" y="7" width="17" height="10" rx="2.5"/><path d="M22 10v4"/><path d="M6 10v4M10 10v4M14 10v4"/>',
    play: '<path d="M8 5.5v13l11-6.5-11-6.5z" fill="currentColor" stroke="none"/>',
    arrow: '<path d="M4 12h15"/><path d="M14 7l5 5-5 5"/>',
    arrowLeft: '<path d="M20 12H5"/><path d="M10 7l-5 5 5 5"/>',
    check: '<path d="M4 12.5 9 17.5 20 6.5"/>',
    book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22V4.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/>',
    lab: '<path d="M9 3h6v5l4.5 9.5A2 2 0 0 1 17.7 21H6.3a2 2 0 0 1-1.8-3.5L9 8V3z"/><path d="M7.5 15h9"/>',
    video: '<rect x="2.5" y="5" width="13" height="14" rx="2.5"/><path d="m15.5 10 6-3v10l-6-3"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    star: '<path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.3l6.1-.7L12 3z"/>',
    bolt: '<path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    speak: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a8 8 0 0 1 0 11"/>',
    mute: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="m16 9 5 6M21 9l-5 6"/>'
  };

  function icon(name, cls) {
    return '<svg class="ico ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  /* ---------------- Store ---------------- */

  const STORE_KEY = "chemielab.v1";

  const BADGES = [
    { id: "first", mark: "01", name: "Erste Reaktion", desc: "Erste Frage beantwortet", test: function (s) { return s.answered >= 1; } },
    { id: "ten", mark: "10", name: "Laborfuchs", desc: "10 Fragen beantwortet", test: function (s) { return s.answered >= 10; } },
    { id: "fifty", mark: "50", name: "Durchstarter", desc: "50 Fragen beantwortet", test: function (s) { return s.answered >= 50; } },
    { id: "atom", mark: "Z", name: "Atomkern", desc: "5 richtige in Atombau", test: function (s) { return (s.topics.atombau || {}).c >= 5; } },
    { id: "redox", mark: "e⁻", name: "Elektronenjongleur", desc: "5 richtige in Redox", test: function (s) { return (s.topics.redox || {}).c >= 5; } },
    { id: "ph", mark: "pH", name: "pH-Pilot", desc: "5 richtige in Säuren & Basen", test: function (s) { return (s.topics["saeuren-basen"] || {}).c >= 5; } },
    { id: "film", mark: "▶", name: "Filmfan", desc: "3 Lernvideos angesehen", test: function (s) { return Object.keys(s.videos).length >= 3; } },
    { id: "lab", mark: "⚗", name: "Laborleitung", desc: "4 Experimente durchgeführt", test: function (s) { return Object.keys(s.labs).length >= 4; } },
    { id: "serie3", mark: "3T", name: "Dreitagebart", desc: "3 Tage in Folge gelernt", test: function (s) { return s.bestStreak >= 3; } },
    { id: "perfect", mark: "100", name: "Perfekt", desc: "Ein Quiz ohne Fehler", test: function (s) { return s.perfectRuns >= 1; } },
    { id: "level5", mark: "L5", name: "Level 5", desc: "500 XP gesammelt", test: function (s) { return s.xp >= 500; } },
    { id: "exam", mark: "KA", name: "Klassenarbeits-Profi", desc: "25 von 30 Punkten", test: function (s) { return s.examBest >= 25; } }
  ];

  const Store = {
    data: null,

    init: function () {
      const def = {
        xp: 0, answered: 0, correct: 0,
        topics: {}, lessons: {}, videos: {}, labs: {},
        days: [], lastDay: null, streak: 0, bestStreak: 0,
        combo: 0, bestCombo: 0, perfectRuns: 0,
        badges: [], sound: true, lastLesson: null,
        trainingRuns: 0, examBest: 0
      };
      D.topics.forEach(function (t) { def.topics[t.id] = { c: 0, t: 0 }; });

      let saved = null;
      try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { saved = null; }

      if (saved && typeof saved === "object") {
        this.data = Object.assign({}, def, saved);
        this.data.topics = Object.assign({}, def.topics, saved.topics || {});
        Object.keys(def.topics).forEach(function (k) {
          if (!this.data.topics[k]) this.data.topics[k] = { c: 0, t: 0 };
        }, this);
        ["lessons", "videos", "labs"].forEach(function (k) {
          if (!this.data[k] || typeof this.data[k] !== "object") this.data[k] = {};
        }, this);
        if (!Array.isArray(this.data.badges)) this.data.badges = [];
        if (!Array.isArray(this.data.days)) this.data.days = [];
      } else {
        this.data = def;
      }
      this.save();
    },

    save: function () {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(this.data)); } catch (e) {}
    },

    markDay: function () {
      const today = dayKey();
      if (this.data.lastDay === today) return;
      const yesterday = dayKey(new Date(Date.now() - 86400000));
      this.data.streak = this.data.lastDay === yesterday ? (this.data.streak || 0) + 1 : 1;
      this.data.lastDay = today;
      if (this.data.streak > this.data.bestStreak) this.data.bestStreak = this.data.streak;
      if (this.data.days.indexOf(today) === -1) this.data.days.push(today);
      this.data.days = this.data.days.slice(-120);
      this.save();
    },

    effectiveStreak: function () {
      const today = dayKey();
      const yesterday = dayKey(new Date(Date.now() - 86400000));
      if (this.data.lastDay === today || this.data.lastDay === yesterday) return this.data.streak || 0;
      return 0;
    },

    record: function (topicId, correct) {
      const d = this.data;
      d.answered += 1;
      if (correct) { d.correct += 1; d.combo = (d.combo || 0) + 1; d.xp += 10; }
      else { d.combo = 0; d.xp += 2; }
      if (d.combo > d.bestCombo) d.bestCombo = d.combo;
      if (!d.topics[topicId]) d.topics[topicId] = { c: 0, t: 0 };
      d.topics[topicId].t += 1;
      if (correct) d.topics[topicId].c += 1;
      this.markDay();
      this.checkBadges();
      this.save();
      updateHeader();
    },

    lessonProgress: function (topicId, lessonId) {
      return this.data.lessons[topicId + "/" + lessonId] || { t: 0, c: 0, done: false };
    },

    recordLesson: function (topicId, lesson, correct, total) {
      const key = topicId + "/" + lesson.id;
      const p = this.data.lessons[key] || { t: 0, c: 0, done: false };
      p.t = Math.min(total, p.t + 1);
      if (correct) p.c = Math.min(total, p.c + 1);
      this.data.lastLesson = { topic: topicId, lesson: lesson.id };
      const justDone = !p.done && p.t >= total;
      if (justDone) {
        p.done = true;
        this.data.xp += 25;
        if (p.c === total) { this.data.perfectRuns += 1; }
        toast("Lektion abgeschlossen · +25 XP", "good");
        SFX.play("level");
        confetti();
      }
      this.data.lessons[key] = p;
      this.save();
      updateHeader();
      return justDone;
    },

    videoWatched: function (videoId) {
      if (this.data.videos[videoId]) return false;
      this.data.videos[videoId] = true;
      this.data.xp += 25;
      this.markDay();
      this.checkBadges();
      this.save();
      updateHeader();
      return true;
    },

    labDone: function (labId) {
      if (this.data.labs[labId]) return false;
      this.data.labs[labId] = true;
      this.data.xp += 15;
      this.markDay();
      this.checkBadges();
      this.save();
      updateHeader();
      return true;
    },

    checkBadges: function () {
      const d = this.data;
      BADGES.forEach(function (b) {
        if (d.badges.indexOf(b.id) === -1 && b.test(d)) {
          d.badges.push(b.id);
          toast("Abzeichen freigeschaltet: " + b.name, "badge");
          SFX.play("coin");
        }
      });
      this.save();
    },

    level: function () {
      const xp = this.data.xp;
      const levels = [0, 120, 300, 550, 850, 1200, 1600];
      let i = 0;
      while (i + 1 < levels.length && xp >= levels[i + 1]) i++;
      const next = levels[i + 1] || null;
      return { n: i + 1, xp: xp, base: levels[i], next: next, pct: next ? pct(xp - levels[i], next - levels[i]) : 100 };
    }
  };

  const LEVEL_NAMES = ["Neugierig", "Praktikant", "Laborassistent", "Chemie-Profi", "Forscher", "Nobelpreis"];

  function updateHeader() {
    const xpEl = $("#hdrXp"), streakEl = $("#hdrStreak");
    if (xpEl) xpEl.textContent = Store.data.xp;
    if (streakEl) streakEl.textContent = Store.effectiveStreak();
  }

  function overallProgress() {
    const done = ALL_LESSONS.filter(function (x) { return (Store.data.lessons[x.key] || {}).done; }).length;
    return { done: done, total: ALL_LESSONS.length, pct: pct(done, ALL_LESSONS.length) };
  }

  /* ---------------- UI bits ---------------- */

  let toastTimer = null;
  function toast(msg, kind) {
    const box = $("#toasts");
    if (!box) return;
    const el = document.createElement("div");
    el.className = "toast " + (kind || "");
    el.innerHTML = (kind === "badge" ? icon("star") : kind === "good" ? icon("check") : icon("bolt")) + "<span>" + esc(msg) + "</span>";
    box.appendChild(el);
    setTimeout(function () { el.classList.add("out"); }, 2400);
    setTimeout(function () { el.remove(); }, 2900);
  }

  let confettiTimer = null;
  function confetti() {
    const canvas = $("#confetti");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#0e9f6e", "#d8f35b", "#6d4df6", "#ffc94d", "#e0562f", "#2b46f5"];
    const parts = [];
    for (let i = 0; i < 90; i++) {
      parts.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 220,
        y: window.innerHeight * 0.42 + (Math.random() - 0.5) * 120,
        vx: (Math.random() - 0.5) * 9,
        vy: -Math.random() * 9 - 3,
        s: 3 + Math.random() * 6,
        c: colors[Math.floor(Math.random() * colors.length)],
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        life: 1
      });
    }
    let frame = 0;
    cancelAnimationFrame(confettiTimer);
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts.forEach(function (p) {
        p.vy += 0.22; p.vx *= 0.995;
        p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life -= 0.008;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.62);
        ctx.restore();
      });
      frame++;
      if (frame < 150) confettiTimer = requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    draw();
  }

  function progressBar(value, label) {
    return '<div class="bar" aria-hidden="true"><span style="width:' + clamp(value, 0, 100) + '%"></span></div>' +
      (label ? '<span class="bar-label">' + label + "</span>" : "");
  }

  /* ---------------- Generic figures ---------------- */

  function atomSVG(shells, el, small) {
    shells = shells || [2, 8, 1];
    const size = 320, c = 160;
    const radii = [24, 52, 80, 108, 136, 158];
    let out = '<svg class="fig-svg atom-svg' + (small ? " small" : "") + '" viewBox="0 0 ' + size + " " + size + '" role="img" aria-label="Schalenmodell">';
    out += '<defs><radialGradient id="nuc" cx="38%" cy="34%"><stop offset="0" stop-color="#ff8a6b"/><stop offset="1" stop-color="#d9441f"/></radialGradient></defs>';
    out += '<circle cx="' + c + '" cy="' + c + '" r="150" fill="none" stroke="#d9e0d8" stroke-dasharray="3 7"/>';
    shells.forEach(function (n, idx) {
      const r = radii[idx];
      if (!r) return;
      out += '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="none" stroke="#9db0a2" stroke-width="1.5" stroke-dasharray="2 5"/>';
      for (let i = 0; i < n; i++) {
        const ang = (Math.PI * 2 / n) * i - Math.PI / 2 + idx * 0.4;
        const ex = c + Math.cos(ang) * r;
        const ey = c + Math.sin(ang) * r;
        out += '<circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="4.6" fill="#2b46f5" stroke="#fff" stroke-width="1.2"/>';
      }
    });
    out += '<circle cx="' + c + '" cy="' + c + '" r="20" fill="url(#nuc)"/>';
    out += '<text x="' + c + '" y="' + (c + 5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">' + esc(el || "") + "</text>";
    out += "</svg>";
    return out;
  }

  function moleculeSVG(atoms, bonds, cls) {
    const colors = { C: "#2f3a33", H: "#8a948c", O: "#e0562f", N: "#2b46f5", Cl: "#0e9f6e", Na: "#6d4df6" };
    let out = '<svg class="fig-svg mol-svg ' + (cls || "") + '" viewBox="-5 -5 110 110" role="img" aria-label="Molekül">';
    (bonds || []).forEach(function (b) {
      const a = atoms[b[0]], d = atoms[b[1]], order = b[2] || 1;
      for (let k = 0; k < order; k++) {
        const off = order === 1 ? 0 : (k === 0 ? -2.6 : 2.6);
        out += '<line x1="' + a.x + '" y1="' + (a.y + off) + '" x2="' + d.x + '" y2="' + (d.y + off) + '" stroke="#5b665c" stroke-width="3.2" stroke-linecap="round"/>';
      }
    });
    atoms.forEach(function (a) {
      const r = a.r || 13;
      out += '<circle cx="' + a.x + '" cy="' + a.y + '" r="' + r + '" fill="' + (colors[a.el] || "#5b665c") + '" stroke="#fff" stroke-width="2"/>';
      out += '<text x="' + a.x + '" y="' + (a.y + 4.2) + '" text-anchor="middle" font-size="' + (r * 0.9) + '" font-weight="800" fill="#fff">' + esc(a.el) + "</text>";
    });
    out += "</svg>";
    return out;
  }

  function energySVG(mode) {
    const isEndo = mode === "endo";
    const cat = mode === "catalyst";
    return '<svg class="fig-svg energy-svg" viewBox="0 0 340 210" role="img" aria-label="Energieprofil">' +
      '<defs><linearGradient id="eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd84d"/><stop offset="1" stop-color="#ffb347"/></linearGradient></defs>' +
      '<line x1="34" y1="185" x2="330" y2="185" stroke="#cfd8cf" stroke-width="1.5"/>' +
      '<line x1="34" y1="185" x2="34" y2="20" stroke="#cfd8cf" stroke-width="1.5"/>' +
      '<text x="12" y="26" font-size="11" fill="#8a948c" transform="rotate(-90 12 26)">Energie</text>' +
      '<text x="300" y="203" font-size="11" fill="#8a948c">Reaktionsverlauf</text>' +
      (cat
        ? '<path d="M45 150 C 100 150 115 62 165 62 C 215 62 235 150 300 150" fill="none" stroke="#9aa79c" stroke-width="3" stroke-dasharray="6 6"/>' +
          '<path d="M45 150 C 95 150 120 118 168 118 C 218 118 240 150 300 150" fill="none" stroke="#0e9f6e" stroke-width="4"/>' +
          '<text x="150" y="104" font-size="11" font-weight="700" fill="#0e9f6e">mit Katalysator</text>' +
          '<text x="176" y="48" font-size="11" fill="#8a948c">ohne</text>'
        : '<path d="M45 ' + (isEndo ? 150 : 150) + ' C 105 150 118 ' + (isEndo ? 150 : 56) + ' 170 ' + (isEndo ? 56 : 56) + ' C 225 ' + (isEndo ? 56 : 56) + ' 240 ' + (isEndo ? 60 : 150) + ' 300 ' + (isEndo ? 58 : 150) + '" fill="none" stroke="' + (isEndo ? "#6d4df6" : "#e0562f") + '" stroke-width="4"/>' +
          '<text x="52" y="172" font-size="11" fill="#8a948c">Edukte</text>' +
          '<text x="258" y="' + (isEndo ? 46 : 172) + '" font-size="11" fill="#8a948c">Produkte</text>' +
          '<line x1="300" y1="150" x2="300" y2="' + (isEndo ? 58 : 150) + '" stroke="' + (isEndo ? "#6d4df6" : "#e0562f") + '" stroke-width="2" stroke-dasharray="4 4"/>' +
          '<text x="' + (isEndo ? 306 : 306) + '" y="112" font-size="10" fill="' + (isEndo ? "#6d4df6" : "#e0562f") + '">' + (isEndo ? "+" : "−") + ' ΔH</text>' +
          '<text x="126" y="44" font-size="11" fill="#8a948c">Aktivierungsenergie</text>') +
      "</svg>";
  }

  function phSVG(value, label) {
    value = value == null ? 7 : value;
    const x = 20 + (value / 14) * 300;
    return '<svg class="fig-svg ph-svg" viewBox="0 0 340 150" role="img" aria-label="pH-Skala">' +
      '<defs><linearGradient id="phg" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#d9441f"/><stop offset="0.28" stop-color="#f59e0b"/><stop offset="0.5" stop-color="#7bc96f"/><stop offset="0.72" stop-color="#3b82f6"/><stop offset="1" stop-color="#6d4df6"/>' +
      "</linearGradient></defs>" +
      '<rect x="20" y="52" width="300" height="24" rx="12" fill="url(#phg)"/>' +
      '<g font-size="10" fill="#6b7269" text-anchor="middle">' +
      [0, 2, 4, 6, 7, 8, 10, 12, 14].map(function (t) { return '<text x="' + (20 + (t / 14) * 300) + '" y="94">' + t + "</text>"; }).join("") +
      "</g>" +
      '<line x1="' + x + '" y1="40" x2="' + x + '" y2="86" stroke="#11140f" stroke-width="3"/>' +
      '<circle cx="' + x + '" cy="40" r="7" fill="#11140f"/>' +
      '<rect x="' + clamp(x - 58, 8, 224) + '" y="8" width="116" height="24" rx="12" fill="#11140f"/>' +
      '<text x="' + clamp(x, 66, 282) + '" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">' + (label || ("pH " + value)) + "</text>" +
      "</svg>";
  }

  function tableHTML(head, rows) {
    return '<div class="table-wrap"><table class="data-table"><thead><tr>' +
      head.map(function (h) { return "<th>" + h + "</th>"; }).join("") +
      "</tr></thead><tbody>" +
      rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") +
      "</tbody></table></div>";
  }

  function figureHTML(kind, caption) {
    let body = "";
    if (kind === "atom") body = atomSVG([2, 8, 1], "Na");
    else if (kind === "shells") body = atomSVG([2, 8, 1], "Na");
    else if (kind === "ionic") {
      body = '<div class="ionic-fig"><div class="ionic-atom">' + atomSVG([2, 8, 1], "Na", true) + '<b>Na</b><span>gibt 1 e⁻ ab</span></div>' +
        '<div class="ionic-arrow">' + icon("arrow") + '<span>e⁻</span></div>' +
        '<div class="ionic-atom">' + atomSVG([2, 8, 7], "Cl", true) + '<b>Cl</b><span>nimmt 1 e⁻ auf</span></div></div>' +
        '<div class="ionic-result"><span class="ion-chip pos">Na⁺</span><span class="plus">+</span><span class="ion-chip neg">Cl⁻</span><span class="arrow-mini">→</span><span class="ion-chip salt">NaCl</span></div>';
    } else if (kind === "molecule") {
      body = moleculeSVG([
        { el: "O", x: 50, y: 50, r: 15 },
        { el: "H", x: 24, y: 30, r: 10 },
        { el: "H", x: 76, y: 30, r: 10 }
      ], [[0, 1, 1], [0, 2, 1]]) + '<div class="fig-tags"><span>2 bindende Paare</span><span>2 freie Paare am O</span></div>';
    } else if (kind === "metal") {
      body = '<div class="metal-fig">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) {
        return '<span class="metal-ion">+</span><span class="metal-e" style="--i:' + i + '">e⁻</span>';
      }).join("") + "</div>";
    } else if (kind === "redox") {
      body = '<div class="redox-fig"><div class="redox-atom"><b>Mg</b><span>Reduktionsmittel</span></div>' +
        '<div class="redox-flow"><span>−2 e⁻</span>' + icon("arrow") + "</div>" +
        '<div class="redox-atom oxy"><b>O</b><span>Oxidationsmittel</span></div></div>' +
        '<div class="redox-eq">Mg → Mg²⁺ + 2 e⁻ &nbsp;|&nbsp; O + 2 e⁻ → O²⁻</div>';
    } else if (kind === "ph") body = phSVG(7, "neutral");
    else if (kind === "energy") body = energySVG("exo");
    else if (kind === "catalyst") body = energySVG("catalyst");
    else if (kind === "alkane") {
      body = '<div class="alkane-fig">' +
        moleculeSVG([{ el: "C", x: 50, y: 52, r: 15 }, { el: "H", x: 27, y: 30, r: 9 }, { el: "H", x: 73, y: 30, r: 9 }, { el: "H", x: 27, y: 74, r: 9 }, { el: "H", x: 73, y: 74, r: 9 }], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]) +
        moleculeSVG([{ el: "C", x: 36, y: 52, r: 13 }, { el: "C", x: 64, y: 52, r: 13 }, { el: "H", x: 20, y: 32, r: 8 }, { el: "H", x: 20, y: 72, r: 8 }, { el: "H", x: 36, y: 26, r: 8 }, { el: "H", x: 64, y: 78, r: 8 }, { el: "H", x: 80, y: 32, r: 8 }, { el: "H", x: 80, y: 72, r: 8 }], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1], [1, 6, 1], [1, 7, 1]]) +
        moleculeSVG([{ el: "C", x: 26, y: 52, r: 12 }, { el: "C", x: 50, y: 52, r: 12 }, { el: "C", x: 74, y: 52, r: 12 }, { el: "H", x: 26, y: 28, r: 8 }, { el: "H", x: 50, y: 28, r: 8 }, { el: "H", x: 50, y: 76, r: 8 }, { el: "H", x: 74, y: 28, r: 8 }, { el: "H", x: 74, y: 76, r: 8 }], [[0, 1, 1], [1, 2, 2], [0, 3, 1], [1, 4, 1], [1, 5, 1], [2, 6, 1], [2, 7, 1]]) +
        "</div>";
    } else if (kind === "alcohol") {
      body = moleculeSVG([{ el: "C", x: 34, y: 54, r: 13 }, { el: "C", x: 62, y: 54, r: 13 }, { el: "O", x: 84, y: 38, r: 11 }, { el: "H", x: 16, y: 34, r: 8 }, { el: "H", x: 16, y: 74, r: 8 }, { el: "H", x: 34, y: 28, r: 8 }, { el: "H", x: 62, y: 78, r: 8 }, { el: "H", x: 94, y: 22, r: 7 }], [[0, 1, 1], [1, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [1, 6, 1], [2, 7, 1]]) + '<div class="fig-tags"><span>–OH = funktionelle Gruppe</span><span>polar & wasserlöslich</span></div>';
    } else if (kind === "neutral") {
      body = '<div class="neutral-fig"><span class="ion-chip pos">H₃O⁺</span><span class="plus">+</span><span class="ion-chip neg">OH⁻</span><span class="arrow-mini">→</span><span class="ion-chip water">2 H₂O</span></div><p class="fig-caption-inline">Die Ionen der Säure und der Base reagieren zu Wasser. Die übrigen Ionen bilden das Salz.</p>';
    } else if (kind === "cell") {
      body = '<div class="cell-fig"><div class="cell-beaker"><span class="electrode zn">Zn</span><div class="cell-liquid"></div><b>ZnSO₄</b></div><div class="cell-bridge">Salzbrücke</div><div class="cell-beaker"><span class="electrode cu">Cu</span><div class="cell-liquid blue"></div><b>CuSO₄</b></div><div class="cell-wire">e⁻ →</div></div>';
    } else if (kind === "electrolysis") {
      body = '<div class="electro-fig"><div class="electro-bath"><span class="electrode minus">−</span><span class="electrode plus">+</span>' +
        '<div class="electro-bubbles left"><i></i><i></i><i></i></div><div class="electro-bubbles right"><i></i><i></i></div><span class="electro-label left">H₂</span><span class="electro-label right">O₂</span></div></div>';
    }
    return '<figure class="figure">' + body + (caption ? '<figcaption>' + caption + "</figcaption>" : "") + "</figure>";
  }

  /* ---------------- Content blocks ---------------- */

  function blockHTML(b) {
    if (!b) return "";
    switch (b.t) {
      case "p": return '<p class="block-p">' + b.text + "</p>";
      case "def": return '<div class="def-box"><span class="def-label">Definition</span><p><b>' + b.term + "</b> – " + b.text + "</p></div>";
      case "note": return '<aside class="note-box"><span class="note-icon">' + icon("bolt") + "</span><div><b>" + (b.label || "Merke") + "</b><p>" + b.text + "</p></div></aside>";
      case "list": return '<ul class="check-list">' + b.items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>";
      case "table": return tableHTML(b.head, b.rows);
      case "formula": return '<div class="formula-box"><div class="formula-lines">' + b.lines.map(function (l) { return "<code>" + l + "</code>"; }).join("") + "</div>" + (b.caption ? "<small>" + b.caption + "</small>" : "") + "</div>";
      case "example": return '<div class="example-box"><h4>' + icon("target") + "<span>" + b.title + "</span></h4><ol>" + b.steps.map(function (s) { return "<li>" + s + "</li>"; }).join("") + '</ol><div class="example-result"><b>Ergebnis</b><span>' + b.result + "</span></div></div>";
      case "figure": return figureHTML(b.kind, b.caption);
      default: return "";
    }
  }

  /* ---------------- Quiz rendering ---------------- */

  function quizHTML(quiz, prefix) {
    return '<div class="quiz" data-prefix="' + prefix + '">' +
      quiz.map(function (q, qi) {
        return '<div class="quiz-item" data-q="' + qi + '">' +
          '<div class="quiz-head"><span class="quiz-num">' + String(qi + 1).padStart(2, "0") + "</span><h4>" + q.q + "</h4></div>" +
          '<div class="quiz-options">' + q.options.map(function (o, oi) {
            return '<button class="quiz-opt" type="button" data-opt="' + oi + '"><span class="opt-key">' + String.fromCharCode(65 + oi) + "</span><span>" + o + "</span></button>";
          }).join("") + "</div>" +
          '<div class="quiz-feedback" hidden></div>' +
          "</div>";
      }).join("") + "</div>";
  }

  function bindQuiz(root, quiz, onAnswer) {
    $$(".quiz-item", root).forEach(function (item) {
      const qi = Number(item.getAttribute("data-q"));
      const q = quiz[qi];
      let done = false;
      $$(".quiz-opt", item).forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (done) return;
          done = true;
          const oi = Number(btn.getAttribute("data-opt"));
          const ok = oi === q.correct;
          $$(".quiz-opt", item).forEach(function (b) {
            b.disabled = true;
            if (Number(b.getAttribute("data-opt")) === q.correct) b.classList.add("is-correct");
          });
          if (!ok) btn.classList.add("is-wrong");
          const fb = $(".quiz-feedback", item);
          fb.hidden = false;
          fb.className = "quiz-feedback " + (ok ? "ok" : "no");
          fb.innerHTML = '<b>' + (ok ? "Richtig!" : "Nicht ganz.") + "</b><p>" + q.e + "</p>";
          if (ok) SFX.play("correct"); else SFX.play("wrong");
          if (onAnswer) onAnswer(qi, ok);
        });
      });
    });
  }

  /* ---------------- Navigation / Router ---------------- */

  function parseHash() {
    let h = location.hash.replace(/^#/, "");
    if (!h) h = "/";
    const parts = h.split("?");
    return { path: parts[0] || "/", params: new URLSearchParams(parts[1] || "") };
  }

  function setActiveNav(path) {
    let active = path;
    if (path.indexOf("/thema") === 0 || path.indexOf("/lektion") === 0) active = "/themen";
    if (path.indexOf("/video") === 0 || path.indexOf("/film") === 0) active = "/videos";
    if (path === "/pruefung") active = "/training";
    $$("#mainNav a").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === active);
    });
    const nav = $("#mainNav");
    if (nav) nav.classList.remove("open");
    const menu = $("#menuBtn");
    if (menu) menu.setAttribute("aria-expanded", "false");
  }

  let revealObserver = null;
  function initReveal() {
    if (revealObserver) revealObserver.disconnect();
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); revealObserver.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { revealObserver.observe(el); });
    // Fallback: above-the-fold content must never stay invisible.
    setTimeout(function () {
      els.forEach(function (el) {
        if (el.classList.contains("in")) return;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.05 && r.bottom > -40) el.classList.add("in");
      });
    }, 500);
  }

  function animateCounts() {
    $$("[data-count]").forEach(function (el) {
      el.textContent = Number(el.getAttribute("data-count"));
    });
  }

  function route() {
    const r = parseHash();
    const path = r.path;
    stopPlayer();
    closeLab();
    document.body.classList.remove("locked");
    setActiveNav(path);
    let html = "";
    if (path === "/") html = viewHome();
    else if (path === "/themen") html = viewTopics(r.params);
    else if (path.indexOf("/thema/") === 0) html = viewTopic(path.split("/")[2]);
    else if (path.indexOf("/lektion/") === 0) html = viewLesson(path.split("/")[2], path.split("/")[3]);
    else if (path === "/videos") html = viewVideos();
    else if (path.indexOf("/film/") === 0) html = viewFilmPlayer(path.split("/")[2]);
    else if (path.indexOf("/video/") === 0) html = viewVideoPlayer(path.split("/")[2]);
    else if (path === "/periodensystem") html = viewPSE(r.params);
    else if (path === "/labor") html = viewLab();
    else if (path === "/training") html = viewTraining(r.params);
    else if (path === "/pruefung") html = viewExam();
    else if (path === "/fortschritt") html = viewProgress();
    else if (path === "/formeln") html = viewFormeln();
    else html = viewNotFound();

    const app = $("#app");
    app.innerHTML = html;
    app.focus({ preventScroll: true });
    window.scrollTo(0, 0);

    initReveal();
    animateCounts();
    afterRender(path);
  }

  function afterRender(path) {
    if (path === "/") bindHome();
    else if (path === "/themen") bindTopics();
    else if (path.indexOf("/thema/") === 0) bindTopic();
    else if (path.indexOf("/lektion/") === 0) bindLesson(path.split("/")[2], path.split("/")[3]);
    else if (path === "/videos") bindVideos();
    else if (path.indexOf("/film/") === 0) bindFilmPlayer(path.split("/")[2]);
    else if (path.indexOf("/video/") === 0) bindVideoPlayer(path.split("/")[2]);
    else if (path === "/periodensystem") bindPSE();
    else if (path === "/labor") bindLab();
    else if (path === "/training") bindTraining();
    else if (path === "/pruefung") bindExam();
    else if (path === "/fortschritt") bindProgress();
    else if (path === "/formeln") bindFormeln();
  }

  /* ---------------- Shared view bits ---------------- */

  function pageHead(kicker, title, lead, extra) {
    return '<section class="page-head"><div class="container">' +
      '<p class="eyebrow"><span class="pulse-dot"></span>' + kicker + "</p>" +
      "<h1>" + title + "</h1>" +
      (lead ? '<p class="lead">' + lead + "</p>" : "") +
      (extra || "") +
      "</div></section>";
  }

  function topicCard(t, idx) {
    const a = areaOf(t);
    const prog = Store.data.topics[t.id] || { c: 0, t: 0 };
    const done = t.lessons.filter(function (l) { return (Store.data.lessons[t.id + "/" + l.id] || {}).done; }).length;
    return '<a class="topic-card reveal" href="#/thema/' + t.id + '" style="--topic:' + a.color + '">' +
      '<div class="topic-card-top"><span class="topic-num">' + String(idx + 1).padStart(2, "0") + "</span><span class=\"topic-ico\">" + icon(t.icon) + "</span></div>" +
      '<span class="topic-area">' + a.name + "</span>" +
      "<h3>" + t.title + "</h3>" +
      "<p>" + t.short + "</p>" +
      '<div class="topic-meta"><span>' + icon("book") + t.lessons.length + " Lektionen</span><span>" + icon("clock") + t.minutes + " min</span></div>" +
      progressBar(pct(done, t.lessons.length), done + " / " + t.lessons.length + " Lektionen") +
      '<span class="topic-go">' + icon("arrow") + "</span>" +
      "</a>";
  }

  function videoCard(v, idx) {
    const watched = !!Store.data.videos[v.id];
    const t = topicOf(v.topic);
    const total = v.scenes.reduce(function (a, s) { return a + s.duration; }, 0);
    return '<a class="video-card reveal" href="#/video/' + v.id + '" style="--topic:' + v.accent + '">' +
      '<div class="video-poster" style="--topic:' + v.accent + '">' +
        '<div class="poster-grid"></div>' +
        '<span class="poster-scene">' + (v.scenes[0] ? v.scenes[0].title : "Lernvideo") + "</span>" +
        '<span class="poster-play">' + icon("play") + "</span>" +
        '<span class="poster-time">' + fmtTime(total) + "</span>" +
        (watched ? '<span class="poster-done">' + icon("check") + " gesehen</span>" : "") +
      "</div>" +
      '<div class="video-body"><span class="video-topic">' + (t ? t.title : "Chemie") + " · " + v.scenes.length + " Kapitel</span>" +
      "<h3>" + v.title + "</h3><p>" + v.subtitle + "</p>" +
      '<span class="video-link">Video ansehen ' + icon("arrow") + "</span></div>" +
      "</a>";
  }

  function filmCard(f) {
    const watched = !!Store.data.videos["film-" + f.id];
    const t = topicOf(f.topic);
    const isDeep = f.series === "deep";
    const ep = isDeep
      ? (f.episodeLabel ? "Prüfungstraining · " + f.episodeLabel : "Prüfungstraining " + String(f.episode).padStart(2, "0") + " / 08")
      : "Folge " + String(f.episode).padStart(2, "0");
    return '<a class="film-card reveal' + (isDeep ? " deep" : "") + '" href="#/film/' + f.id + '" style="--topic:' + f.accent + '">' +
      '<div class="film-poster" role="img" aria-label="Vorschaubild zum Lernfilm ' + esc(f.title) + '" style="background-image:url(\'' + f.poster + '\')">' +
        '<span class="film-play">' + icon("play") + "</span>" +
        '<span class="film-duration">' + f.durationLabel + "</span>" +
        (watched ? '<span class="poster-done">' + icon("check") + " gesehen</span>" : "") +
      "</div>" +
      '<div class="film-body">' +
        '<span class="film-ep">' + ep + " · " + (t ? t.title : "Chemie") + "</span>" +
        "<h3>" + f.title + "</h3>" +
        "<p>" + f.subtitle + "</p>" +
        '<div class="film-meta"><span>' + icon("video") + f.chapters.length + " Kapitel</span><span>" + icon("clock") + f.durationLabel + "</span></div>" +
        '<span class="video-link">' + (isDeep ? "Training ansehen" : "Film ansehen") + " " + icon("arrow") + "</span>" +
      "</div>" +
      "</a>";
  }

  /* ---------------- Home ---------------- */

  function viewHome() {
    const prog = overallProgress();
    const lvl = Store.level();
    const lessonsCount = ALL_LESSONS.length;
    const quizzes = ALL_LESSONS.reduce(function (a, x) { return a + x.lesson.quiz.length; }, 0);
    const daily = dailyQuestion();
    const last = Store.data.lastLesson ? ALL_LESSONS.find(function (x) { return x.topic.id === Store.data.lastLesson.topic && x.lesson.id === Store.data.lastLesson.lesson; }) : null;

    return '' +
    '<section class="hero"><div class="container hero-grid">' +
      '<div class="hero-copy">' +
        '<p class="eyebrow"><span class="pulse-dot"></span> Klasse 9 · Gymnasium G9 · Chemie</p>' +
        "<h1>Chemie verstehen,<br><em>nicht auswendig lernen.</em></h1>" +
        '<p class="lead">Der komplette Stoff der 9. Klasse – Atombau, Bindungen, Redox, Säuren &amp; Basen, Organik und Mol. Mit Erklärseiten, Lernfilmen, interaktivem Periodensystem und Experimentlabor.</p>' +
        '<div class="hero-cta">' +
          '<a class="btn btn-primary" href="#/themen">Lernpfad starten ' + icon("arrow") + "</a>" +
          '<a class="btn btn-ghost" href="#/videos">' + icon("play") + " Lernfilme ansehen</a>" +
        "</div>" +
        '<div class="hero-stats">' +
          '<span><b data-count="' + lessonsCount + '">0</b> Lektionen</span>' +
          '<span><b data-count="' + (FILMS.length + DEEP.length) + '">0</b> Lernvideos</span>' +
          '<span><b data-count="' + quizzes + '">0</b> Quizfragen</span>' +
          '<span><b data-count="' + D.elements.length + '">0</b> Elemente</span>' +
        "</div>" +
      "</div>" +
      '<div class="hero-visual">' +
        '<div class="hero-lab-card">' +
          '<div class="hero-lab-head"><span class="lab-dots"><i></i><i></i><i></i></span><span>chemielab · live</span><span class="lab-status">G9</span></div>' +
          '<div class="hero-atom">' + atomSVG([2, 8, 1], "Na") +
            '<span class="chip chip-1">Na⁺</span><span class="chip chip-2">H₂O</span><span class="chip chip-3">pH 7</span>' +
          "</div>" +
          '<div class="hero-lab-foot">' +
            '<div class="lab-ring" style="--p:' + prog.pct + '"><span>' + prog.pct + '%</span></div>' +
            '<div class="lab-foot-text"><b>Level ' + lvl.n + " · " + LEVEL_NAMES[Math.min(lvl.n - 1, LEVEL_NAMES.length - 1)] + "</b><span>" + prog.done + " von " + prog.total + " Lektionen abgeschlossen</span></div>" +
          "</div>" +
        "</div>" +
        '<div class="hero-note">' + icon("bolt") + "<span>Kein Konto nötig – dein Fortschritt bleibt in deinem Browser.</span></div>" +
      "</div>" +
    "</div></section>" +

    '<section class="section"><div class="container">' +
      '<div class="section-head"><div><p class="kicker">Dein Lernpfad</p><h2>Acht Themen, <em>ein roter Faden.</em></h2></div><a class="text-link" href="#/themen">Alle Themen ' + icon("arrow") + "</a></div>" +
      (last ? '<a class="resume-bar reveal" href="#/lektion/' + last.topic.id + "/" + last.lesson.id + '"><span class="resume-ico">' + icon("play") + '</span><span><b>Weiterlernen: ' + last.lesson.title + "</b><small>" + last.topic.title + "</small></span>" + icon("arrow") + "</a>" : "") +
      '<div class="topic-grid">' + D.topics.map(topicCard).join("") + "</div>" +
    "</div></section>" +

    '<section class="section alt"><div class="container">' +
      '<div class="section-head"><div><p class="kicker">Lernfilme</p><h2>In vier Minuten <em>durch ein Thema.</em></h2></div><a class="text-link" href="#/videos">Alle Videos ' + icon("arrow") + "</a></div>" +
      '<div class="film-grid">' + FILMS.slice(0, 3).map(filmCard).join("") + "</div>" +
      '<a class="film-short-link reveal" href="#/videos">' + icon("play") + " Dazu 8 interaktive Kurzclips mit 60 Sekunden " + icon("arrow") + "</a>" +
      '<div class="deep-banner reveal"><div><span class="kicker">Prüfungstraining</span><h3>Neun kurze Videos für die Klassenarbeit.</h3><p>PSE lesen, Ionen bilden, Redoxgleichungen, Salzbildung, pH, Energie, Organik, Mol und Elektrochemie – jeweils in 2–3 Minuten.</p></div><a class="btn btn-dark" href="#/videos">Trainings ansehen ' + icon("arrow") + "</a></div>" +
    "</div></section>" +

    '<section class="section"><div class="container tools-grid-wrap">' +
      '<div class="section-head"><div><p class="kicker">Werkzeuge</p><h2>Nicht nur lesen. <em>Ausprobieren.</em></h2></div></div>' +
      '<div class="tools-grid">' +
        toolCard("periodensystem", "grid", "Periodensystem", "29 Elemente interaktiv: Schalenmodell, Gruppen und Steckbriefe.", "PSE öffnen") +
        toolCard("labor", "lab", "Experimentlabor", "Acht Versuche durchführen – mit Beobachtung, Gleichung und Sicherheit.", "Ins Labor") +
        toolCard("training", "target", "Training", "Gemischte Fragen, Kombos und XP. Dein Wissen unter Druck testen.", "Training starten") +
        toolCard("formeln", "book", "Formelsammlung", "Alle Formeln, Regeln und 44 Fachbegriffe an einem Ort.", "Nachschlagen") +
      "</div>" +
    "</div></section>" +

    '<section class="section alt"><div class="container daily-wrap">' +
      '<div class="daily-card reveal">' +
        '<div class="daily-head"><span class="kicker">Tagesfrage</span><span class="daily-tag">' + new Date().toLocaleDateString("de-DE", { day: "2-digit", month: "long" }) + "</span></div>" +
        '<h3>' + daily.q.q + "</h3>" +
        '<div class="daily-options">' + daily.q.options.map(function (o, i) {
          return '<button type="button" class="daily-opt" data-opt="' + i + '">' + o + "</button>";
        }).join("") + "</div>" +
        '<div class="daily-feedback" hidden></div>' +
        '<a class="daily-more" href="#/lektion/' + daily.lesson.topic.id + "/" + daily.lesson.lesson.id + '">Mehr zu ' + daily.lesson.topic.title + " " + icon("arrow") + "</a>" +
      "</div>" +
      '<div class="daily-side reveal">' +
        '<div class="mini-stat"><b>' + D.elements.length + "</b><span>Elemente im PSE</span></div>" +
        '<div class="mini-stat"><b>' + D.glossary.length + "</b><span>Fachbegriffe erklärt</span></div>" +
        '<div class="mini-stat"><b>' + D.experiments.length + "</b><span>Experimente im Labor</span></div>" +
        '<a class="btn btn-dark" href="#/pruefung">Klassenarbeit simulieren ' + icon("arrow") + "</a>" +
      "</div>" +
    "</div></section>" +

    '<section class="cta-band"><div class="container cta-inner">' +
      "<div><p class=\"kicker light\">Bereit?</p><h2>Fang mit dem Atom an. <em>Der Rest ergibt sich.</em></h2><p>In 38 Minuten durch Atombau und Periodensystem – mit Sofort-Feedback und ohne Anmeldung.</p></div>" +
      '<a class="btn btn-lime" href="#/thema/atombau">Mit Atombau starten ' + icon("arrow") + "</a>" +
    "</div></section>";
  }

  function toolCard(route, ico, title, text, cta) {
    return '<a class="tool-card reveal" href="#/' + route + '">' +
      '<span class="tool-ico">' + icon(ico) + "</span>" +
      "<h3>" + title + "</h3><p>" + text + "</p>" +
      '<span class="tool-cta">' + cta + " " + icon("arrow") + "</span>" +
      "</a>";
  }

  function dailyQuestion() {
    const bank = [];
    D.topics.forEach(function (t) {
      t.lessons.forEach(function (l) {
        l.quiz.forEach(function (q) {
          bank.push({ q: q, lesson: { topic: t, lesson: l } });
        });
      });
    });
    return bank[dayOfYear() % bank.length];
  }

  function bindHome() {
    const card = $(".daily-card");
    if (!card) return;
    const daily = dailyQuestion();
    $$(".daily-opt", card).forEach(function (btn) {
      btn.addEventListener("click", function () {
        const i = Number(btn.getAttribute("data-opt"));
        if (card.getAttribute("data-answered")) return;
        card.setAttribute("data-answered", "1");
        $$(".daily-opt", card).forEach(function (b) {
          b.disabled = true;
          if (Number(b.getAttribute("data-opt")) === daily.q.correct) b.classList.add("is-correct");
        });
        if (i !== daily.q.correct) btn.classList.add("is-wrong");
        const fb = $(".daily-feedback", card);
        fb.hidden = false;
        fb.className = "daily-feedback " + (i === daily.q.correct ? "ok" : "no");
        fb.innerHTML = "<b>" + (i === daily.q.correct ? "Richtig!" : "Nicht ganz.") + "</b><p>" + daily.q.e + "</p>";
        SFX.play(i === daily.q.correct ? "correct" : "wrong");
      });
    });
  }

  /* ---------------- Topics overview ---------------- */

  function viewTopics() {
    const areas = Object.keys(D.areas);
    return pageHead("Themen", "Der komplette <em>G9-Stoff</em>", "23 Lektionen, sortiert vom Atom bis zur Elektrolyse. Jede Lektion enthält Erklärung, Beispiele, Merksätze und ein kurzes Quiz.", '<div class="page-tags"><span>' + ALL_LESSONS.length + " Lektionen</span><span>" + D.topics.length + " Themen</span><span>Klasse 9</span></div>") +
      '<section class="section tight"><div class="container">' +
        '<div class="filter-bar reveal">' +
          '<div class="filter-tabs" role="tablist">' +
            '<button class="filter-tab active" data-area="alle">Alle</button>' +
            areas.map(function (a) { return '<button class="filter-tab" data-area="' + a + '" style="--topic:' + D.areas[a].color + '">' + D.areas[a].name + "</button>"; }).join("") +
          "</div>" +
          '<label class="search-field">' + icon("search") + '<input id="topicSearch" type="search" placeholder="Thema oder Stichwort suchen …" aria-label="Themen durchsuchen"></label>' +
        "</div>" +
        '<div class="topic-grid large" id="topicGrid">' + D.topics.map(topicCard).join("") + "</div>" +
        '<p class="empty-note" id="topicEmpty" hidden>Kein Thema gefunden. Probier ein anderes Stichwort.</p>' +
        '<div class="syllabus-note reveal">' + icon("book") + "<div><b>Abgestimmt auf Klasse 9 (G9)</b><p>Die Themen folgen dem typischen Gymnasiallehrplan: Atombau und PSE, chemische Bindung, Redoxreaktionen, Säuren und Basen, Energie, organische Chemie, chemisches Rechnen und Elektrochemie. Je nach Bundesland kannst du das eine oder andere Thema auch in Klasse 10 wiederfinden.</p></div></div>" +
      "</div></section>";
  }

  function bindTopics() {
    let area = "alle";
    function apply() {
      const q = ($("#topicSearch") ? $("#topicSearch").value : "").toLowerCase().trim();
      let visible = 0;
      $$("#topicGrid .topic-card").forEach(function (card, i) {
        const t = D.topics[i];
        const matchArea = area === "alle" || t.area === area;
        const hay = (t.title + " " + t.short + " " + areaOf(t).name).toLowerCase();
        const matchText = !q || hay.indexOf(q) !== -1;
        const show = matchArea && matchText;
        card.hidden = !show;
        if (show) visible++;
      });
      if ($("#topicEmpty")) $("#topicEmpty").hidden = visible > 0;
    }
    $$(".filter-tab").forEach(function (b) {
      b.addEventListener("click", function () {
        $$(".filter-tab").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        area = b.getAttribute("data-area");
        SFX.play("tap");
        apply();
      });
    });
    const input = $("#topicSearch");
    if (input) input.addEventListener("input", apply);
  }

  /* ---------------- Topic detail ---------------- */

  function viewTopic(id) {
    const t = topicOf(id);
    if (!t) return viewNotFound();
    const a = areaOf(t);
    const done = t.lessons.filter(function (l) { return (Store.data.lessons[t.id + "/" + l.id] || {}).done; }).length;
    const video = D.videos.find(function (v) { return v.topic === t.id; });
    const film = FILMS.find(function (f) { return f.topic === t.id; });
    const deepFilms = DEEP.filter(function (f) { return f.topic === t.id; });
    const idx = D.topics.indexOf(t);
    const prev = D.topics[idx - 1], next = D.topics[idx + 1];

    return '<section class="topic-hero" style="--topic:' + a.color + '"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/themen">Themen</a><span>/</span><span>' + a.name + "</span></nav>" +
      '<div class="topic-hero-grid">' +
        '<div class="topic-hero-copy">' +
          '<span class="topic-badge"><span style="background:' + a.color + '"></span>' + a.name + " · " + (t.level === 1 ? "Grundlagen" : t.level === 2 ? "Aufbau" : "Vertiefung") + "</span>" +
          "<h1>" + t.title + "</h1>" +
          '<p class="lead">' + t.intro + "</p>" +
          '<div class="topic-hero-actions"><a class="btn btn-primary" href="#/lektion/' + t.id + "/" + t.lessons[0].id + '">Erste Lektion starten ' + icon("arrow") + "</a>" +
          (video ? '<a class="btn btn-ghost" href="#/video/' + video.id + '">' + icon("play") + " Video ansehen</a>" : "") +
          '<a class="btn btn-quiet" href="#/training?topic=' + t.id + '">' + icon("target") + " Thema üben</a></div>" +
        "</div>" +
        '<aside class="topic-facts">' +
          '<div class="fact"><span>' + icon("book") + "Lektionen</span><b>" + t.lessons.length + "</b></div>" +
          '<div class="fact"><span>' + icon("clock") + "Lernzeit</span><b>" + t.minutes + " min</b></div>" +
          '<div class="fact"><span>' + icon("target") + "Fragen</span><b>" + t.lessons.reduce(function (n, l) { return n + l.quiz.length; }, 0) + "</b></div>" +
          '<div class="fact wide"><span>Dein Fortschritt</span>' + progressBar(pct(done, t.lessons.length), done + " / " + t.lessons.length + " Lektionen abgeschlossen") + "</div>" +
        "</aside>" +
      "</div>" +
    "</div></section>" +

    '<section class="section tight"><div class="container topic-layout">' +
      '<div class="topic-main">' +
        '<div class="section-head small"><div><p class="kicker">Lektionen</p><h2>Schritt für Schritt</h2></div></div>' +
        '<div class="lesson-list">' + t.lessons.map(function (l, i) {
          const p = Store.lessonProgress(t.id, l.id);
          return '<a class="lesson-row reveal" href="#/lektion/' + t.id + "/" + l.id + '">' +
            '<span class="lesson-num' + (p.done ? " done" : "") + '">' + (p.done ? icon("check") : String(i + 1).padStart(2, "0")) + "</span>" +
            '<span class="lesson-info"><b>' + l.title + "</b><small>" + l.summary + "</small></span>" +
            '<span class="lesson-meta"><span>' + l.minutes + " min</span><span>" + l.quiz.length + " Fragen</span></span>" +
            '<span class="lesson-arrow">' + icon("chevron") + "</span>" +
            "</a>";
        }).join("") + "</div>" +
        '<div class="topic-next">' +
          (prev ? '<a href="#/thema/' + prev.id + '">' + icon("arrowLeft") + "<span><small>Vorher</small><b>" + prev.title + "</b></span></a>" : "<span></span>") +
          (next ? '<a class="right" href="#/thema/' + next.id + '"><span><small>Als Nächstes</small><b>' + next.title + "</b></span>" + icon("arrow") + "</a>" : "<span></span>") +
        "</div>" +
      "</div>" +
      '<aside class="topic-side">' +
        '<div class="side-card"><h3>Das kannst du danach</h3><ul class="goal-list">' + t.goals.map(function (g) { return "<li>" + icon("check") + "<span>" + g + "</span></li>"; }).join("") + "</ul></div>" +
        (film ? '<a class="side-video" href="#/film/' + film.id + '" style="--topic:' + film.accent + '"><span class="side-video-play">' + icon("play") + '</span><div><small>Lernfilm · ' + film.durationLabel + '</small><b>' + film.title + "</b></div></a>" :
          video ? '<a class="side-video" href="#/video/' + video.id + '" style="--topic:' + video.accent + '"><span class="side-video-play">' + icon("play") + '</span><div><small>Passender Kurzclip</small><b>' + video.title + "</b></div></a>" : "") +
        (deepFilms.length ? '<div class="side-deep-list">' + deepFilms.map(function (df) {
          return '<a class="side-deep" href="#/film/' + df.id + '"><span class="sd-ico">' + icon("play") + '</span><span class="sd-txt"><small>Prüfungstraining · ' + df.durationLabel + "</small><b>" + df.title + "</b></span>" + icon("arrow") + "</a>";
        }).join("") + "</div>" : "") +
        '<div class="side-card accent"><h3>Merksatz</h3><p>' + topicMotto(t.id) + "</p></div>" +
      "</aside>" +
    "</div></section>";
  }

  function topicMotto(id) {
    const m = {
      atombau: "Die Protonenzahl bestimmt das Element, die Valenzelektronen bestimmen sein Verhalten.",
      bindung: "Gleiche Elektronen teilen, ungleiche abgeben – so entstehen Moleküle, Salze und Metalle.",
      redox: "Ohne Elektronenabgabe keine Elektronenaufnahme. Redox kommt immer im Doppelpack.",
      "saeuren-basen": "Säuren geben Protonen ab, Basen nehmen sie auf. Alles andere folgt daraus.",
      energie: "Energie wird nicht erzeugt, nur umverteilt – auch bei jeder chemischen Reaktion.",
      organik: "Kohlenstoff ist der Baumeister: vier Bindungen, unendliche Möglichkeiten.",
      rechnen: "Masse rein, Stoffmenge raus – das Mol ist die Brücke zwischen Waage und Teilchen.",
      elektrochemie: "Eine Batterie ist eine Redoxreaktion mit angezogener Handbremse."
    };
    return m[id] || "Chemie ist die Kunst, Veränderung zu erklären.";
  }

  function bindTopic() {}

  /* ---------------- Lesson ---------------- */

  function viewLesson(topicId, lessonId) {
    const t = topicOf(topicId);
    if (!t) return viewNotFound();
    const l = t.lessons.find(function (x) { return x.id === lessonId; });
    if (!l) return viewNotFound();
    const a = areaOf(t);
    const idx = t.lessons.indexOf(l);
    const prev = t.lessons[idx - 1], next = t.lessons[idx + 1];
    const p = Store.lessonProgress(t.id, l.id);
    const video = D.videos.find(function (v) { return v.topic === t.id; });
    const film = FILMS.find(function (f) { return f.topic === t.id; });
    const deepFilms = DEEP.filter(function (f) { return f.topic === t.id; });

    return '<section class="lesson-head" style="--topic:' + a.color + '"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/themen">Themen</a><span>/</span><a href="#/thema/' + t.id + '">' + t.title + "</a><span>/</span><span>Lektion " + (idx + 1) + "</span></nav>" +
      '<div class="lesson-head-row">' +
        "<div>" +
          '<span class="topic-badge small"><span style="background:' + a.color + '"></span>' + a.name + "</span>" +
          "<h1>" + l.title + "</h1>" +
          '<p class="lead">' + l.summary + "</p>" +
          '<div class="lesson-badges"><span>' + icon("clock") + l.minutes + " min</span><span>" + icon("target") + l.quiz.length + " Quizfragen</span><span>" + icon("book") + "Lektion " + (idx + 1) + " von " + t.lessons.length + "</span></div>" +
        "</div>" +
        '<div class="lesson-progress-card">' + progressRing(pct(p.c, Math.max(1, p.t)), pct(p.c, Math.max(1, p.t)) + "%") + "<span>Deine Quote<br>in dieser Lektion</span></div>" +
      "</div>" +
    "</div></section>" +

    '<section class="section tight"><div class="container lesson-layout">' +
      '<article class="article">' +
        l.blocks.map(blockHTML).join("") +
        '<div class="article-divider"><span>Kurz geprüft</span></div>' +
        '<div class="quiz-block" id="lessonQuiz">' +
          '<div class="quiz-block-head"><div><p class="kicker">Quiz</p><h2>' + l.quiz.length + ' Fragen zum Abschluss</h2><p>Antworte, lies die Erklärung – und sichere dir XP.</p></div><span class="quiz-xp">+10 XP pro richtiger Antwort</span></div>' +
          quizHTML(l.quiz, "lesson") +
          '<div class="quiz-finish" id="quizFinish" hidden></div>' +
        "</div>" +
        (film ? '<a class="lesson-video-hint" href="#/film/' + film.id + '" style="--topic:' + film.accent + '"><span class="side-video-play">' + icon("play") + '</span><span><small>Lernfilm · ' + film.durationLabel + '</small><b>' + film.title + "</b></span>" + icon("arrow") + "</a>" :
          video ? '<a class="lesson-video-hint" href="#/video/' + video.id + '" style="--topic:' + video.accent + '"><span class="side-video-play">' + icon("play") + '</span><span><small>Das Thema im Kurzclip</small><b>' + video.title + "</b></span>" + icon("arrow") + "</a>" : "") +
      "</article>" +
      '<aside class="lesson-side">' +
        '<div class="side-card sticky"><h3>In dieser Lektion</h3>' +
          '<ul class="toc">' + l.blocks.map(function (b) { return "<li>" + blockLabel(b) + "</li>"; }).join("") + "</ul>" +
          '<a class="btn btn-primary full" href="#/training?topic=' + t.id + '">' + icon("target") + " Training zu " + t.title + "</a>" +
          (deepFilms.length ? '<div class="lesson-deep">' + deepFilms.map(function (df) {
            return '<a class="lesson-deep-link" href="#/film/' + df.id + '">' + icon("play") + "<span>" + df.title + "</span>" + icon("arrow") + "</a>";
          }).join("") + "</div>" : "") +
        "</div>" +
      "</aside>" +
    "</div></section>" +

    '<section class="section tight"><div class="container lesson-nav">' +
      (prev ? '<a class="lesson-nav-link" href="#/lektion/' + t.id + "/" + prev.id + '">' + icon("arrowLeft") + "<span><small>Vorherige Lektion</small><b>" + prev.title + "</b></span></a>" : '<span></span>') +
      (next ? '<a class="lesson-nav-link right" href="#/lektion/' + t.id + "/" + next.id + '"><span><small>Nächste Lektion</small><b>' + next.title + "</b></span>" + icon("arrow") + "</a>" :
        '<a class="lesson-nav-link right" href="#/thema/' + t.id + '"><span><small>Zurück zum Thema</small><b>' + t.title + "</b></span>" + icon("arrow") + "</a>") +
    "</div></section>";
  }

  function blockLabel(b) {
    if (b.t === "def") return "Definition: " + b.term;
    if (b.t === "note") return b.label || "Merksatz";
    if (b.t === "figure") return "Abbildung";
    if (b.t === "table") return "Tabelle";
    if (b.t === "formula") return "Formel";
    if (b.t === "example") return "Rechenbeispiel";
    if (b.t === "list") return "Auf einen Blick";
    return "Erklärung";
  }

  function progressRing(value, text) {
    return '<div class="ring" style="--p:' + clamp(value, 0, 100) + '"><span>' + esc(text) + "</span></div>";
  }

  function bindLesson(topicId, lessonId) {
    const t = topicOf(topicId);
    if (!t) return;
    const l = t.lessons.find(function (x) { return x.id === lessonId; });
    if (!l) return;
    const quiz = $("#lessonQuiz");
    if (!quiz) return;
    let answered = 0, correct = 0, finished = false;
    bindQuiz(quiz, l.quiz, function (qi, ok) {
      answered++;
      if (ok) correct++;
      const justDone = Store.recordLesson(t.id, l, ok, l.quiz.length);
      Store.record(t.id, ok);
      updateRing(quiz, correct, answered);
      if (answered >= l.quiz.length && !finished) {
        finished = true;
        showQuizFinish(quiz, correct, l.quiz.length, justDone);
      }
    });
  }

  function updateRing(root, c, t) {
    const ring = $(".lesson-progress-card .ring", $(".lesson-head"));
    if (ring) {
      const v = pct(c, t);
      ring.style.setProperty("--p", v);
      ring.querySelector("span").textContent = v + "%";
    }
  }

  function showQuizFinish(root, correct, total, justDone) {
    const box = $("#quizFinish");
    if (!box) return;
    box.hidden = false;
    const v = pct(correct, total);
    let msg = v === 100 ? "Perfekt – alles richtig!" : v >= 70 ? "Stark, das sitzt schon gut." : "Guter Start – lies die Erklärungen noch einmal in Ruhe.";
    box.innerHTML = '<div class="finish-ico">' + icon(v >= 70 ? "check" : "bolt") + "</div>" +
      "<div><b>" + correct + " von " + total + " richtig · " + v + "%</b><p>" + msg + "</p></div>" +
      '<a class="btn btn-dark" href="#/lektion/' + currentTopicId() + "/" + nextLessonId() + '">Nächste Lektion ' + icon("arrow") + "</a>";
    if (justDone) confetti();
    box.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function currentTopicId() {
    const parts = parseHash().path.split("/");
    return parts[2];
  }
  function nextLessonId() {
    const t = topicOf(currentTopicId());
    if (!t) return "";
    const cur = parseHash().path.split("/")[3];
    const i = t.lessons.findIndex(function (x) { return x.id === cur; });
    if (i > -1 && t.lessons[i + 1]) return t.lessons[i + 1].id;
    return t.lessons[0].id;
  }

  /* ---------------- Videos ---------------- */

  function viewVideos() {
    const watchedFilms = FILMS.filter(function (f) { return Store.data.videos["film-" + f.id]; }).length;
    const watchedDeep = DEEP.filter(function (f) { return Store.data.videos["film-" + f.id]; }).length;
    const watchedClips = D.videos.filter(function (v) { return Store.data.videos[v.id]; }).length;
    return pageHead("Lernvideos", "Fünf Filme, <em>neun Trainings.</em>", "Die kompletten G9-Themen als echte Lernfilme – dazu neun kurze Prüfungstrainings, die genau eine Fähigkeit in den Mittelpunkt stellen. Alles mit Sprecher, Kapiteln und Transkript.", '<div class="page-tags"><span>' + FILMS.length + " Lernfilme</span><span>" + DEEP.length + " Trainings</span><span>" + D.videos.length + " Kurzclips</span></div>") +
      '<section class="section tight"><div class="container">' +
        '<div class="section-head small"><div><p class="kicker">Lernfilme · 3–4 Minuten</p><h2>Der komplette Stoff, <em>en bloc.</em></h2></div><span class="video-count">' + watchedFilms + " / " + FILMS.length + " gesehen</span></div>" +
        '<div class="film-grid">' + FILMS.map(filmCard).join("") + "</div>" +
        '<div class="film-info reveal">' + icon("speak") + "<div><b>Echte Videos, kein Mitlesen nötig</b><p>Jede Folge ist ein gerenderter Film mit deutscher Sprecherstimme, Bossa-Nova-Musik, Kapitelmarken und Transkript. Du kannst direkt in ein Kapitel springen – ideal zum Wiederholen vor der Klassenarbeit.</p><p class=\"music-credit\">Musik: Kevin MacLeod (incompetech.com), CC BY 4.0 – je Folge eine andere Bossa-Nova-Nummer.</p></div></div>" +
        '<div class="section-head small spaced"><div><p class="kicker">Prüfungstraining · 2–3 Minuten</p><h2>Ein Thema, <em>eine Aufgabe.</em></h2></div><span class="video-count">' + watchedDeep + " / " + DEEP.length + " gesehen</span></div>" +
        '<p class="deep-intro reveal">Neun kompakte Trainings für die Aufgaben, die in der Klassenarbeit zählen: PSE lesen, Ionen bilden, Redoxgleichungen aufstellen, pH und Neutralisation, Energieprofile, Organik, Mol-Rechnen, Elektrochemie und Salzbildung. <a href="#/film/deep-salzbildung">Neu: Salzbildung &amp; Elektronenübergang – das Arbeitsblatt-Training.</a></p>' +
        '<div class="film-grid deep-grid">' + DEEP.map(filmCard).join("") + "</div>" +
        '<div class="section-head small spaced"><div><p class="kicker">Kurzclips · 60 Sekunden</p><h2>Schnell <em>klick gemacht.</em></h2></div><span class="video-count">' + watchedClips + " / " + D.videos.length + " gesehen</span></div>" +
        '<div class="video-grid large">' + D.videos.map(videoCard).join("") + "</div>" +
        '<div class="video-hint reveal">' + icon("play") + "<div><b>So funktionieren die Kurzclips</b><p>Sie laufen direkt im Browser als animierte Erklärstrecke mit Untertiteln und optionaler Browser-Stimme. Perfekt für den Einstieg – die Langfassung findest du oben.</p></div></div>" +
      "</div></section>";
  }

  function bindVideos() {}

  /* ---------------- Long-form films ---------------- */

  function viewFilmPlayer(id) {
    const f = filmOf(id);
    if (!f) return viewNotFound();
    const t = topicOf(f.topic);
    const watched = !!Store.data.videos["film-" + f.id];
    const chapters = f.chapters || [];

    const isDeep = f.series === "deep";
    const headKicker = isDeep
      ? (f.episodeLabel ? "Prüfungstraining · " + f.episodeLabel : "Prüfungstraining · " + String(f.episode).padStart(2, "0") + " / 08")
      : "Lernfilm · Folge " + String(f.episode).padStart(2, "0") + " / 05";

    return '<section class="section tight film-page" style="--topic:' + f.accent + '"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/videos">Lernvideos</a><span>/</span><span>' + (t ? t.title : "Chemie") + "</span></nav>" +
      '<div class="film-head">' +
        '<span class="kicker">' + headKicker + "</span>" +
        "<h1>" + f.title + "</h1>" +
        '<p class="lead">' + f.subtitle + "</p>" +
        '<div class="page-tags"><span>' + f.durationLabel + " Laufzeit</span><span>" + chapters.length + " Kapitel</span><span>" + (t ? t.title : "Chemie") + "</span><span>Klasse 9 · G9</span></div>" +
      "</div>" +
      '<div class="film-layout">' +
        '<div class="film-main">' +
          '<div class="film-video-shell">' +
            '<video id="filmVideo" class="film-video" controls playsinline preload="metadata" poster="' + f.poster + '">' +
              '<source src="' + f.src + '" type="video/mp4">Dein Browser unterstützt das Video-Tag nicht. Lade die Datei direkt herunter: <a href="' + f.src + '">' + f.src + "</a>" +
            "</video>" +
          "</div>" +
          '<div class="film-under">' +
            '<div class="film-under-left"><span class="watched-pill' + (watched ? " on" : "") + '" id="filmWatched">' + icon(watched ? "check" : "video") + (watched ? "Angesehen" : "Noch nicht angesehen") + "</span><span>Direkt im Browser · kein Download nötig</span></div>" +
            (t ? '<a class="btn btn-primary" href="#/thema/' + t.id + '">Passende Lektionen ' + icon("arrow") + "</a>" : "") +
          "</div>" +
          '<div class="film-about">' +
            '<h2>Worum es geht</h2><p>' + f.description + "</p>" +
            '<p class="music-credit">Musik: „' + (f.music || "Bossa Antigua") + '“ von Kevin MacLeod (<a href="https://incompetech.com" target="_blank" rel="noopener">incompetech.com</a>), lizenziert unter <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</p>' +
            '<div class="film-about-grid">' +
              '<div><span>Klasse</span><b>9 · Gymnasium G9</b></div>' +
              '<div><span>Länge</span><b>' + f.durationLabel + "</b></div>" +
              '<div><span>Kapitel</span><b>' + chapters.length + "</b></div>" +
              '<div><span>Fach</span><b>Chemie</b></div>' +
            "</div>" +
          "</div>" +
          '<details class="transcript"><summary><span>Vollständiges Transkript</span><small>' + chapters.length + " Kapitel</small>" + icon("chevron") + "</summary>" +
            '<div class="transcript-body">' + chapters.map(function (c, i) {
              return '<div class="transcript-row"><span>' + String(i + 1).padStart(2, "0") + "</span><div><b>" + c.title + "</b><p>" + c.text + "</p></div></div>";
            }).join("") + "</div>" +
          "</details>" +
        "</div>" +
        '<aside class="film-side">' +
          '<div class="side-card"><h3>Kapitel</h3><ol class="film-chapters" id="filmChapters">' + chapters.map(function (c, i) {
            return '<li><button type="button" class="film-chapter' + (i === 0 ? " active" : "") + '" data-t="' + c.t + '"><span class="fc-time">' + fmtTime(c.t) + '</span><span class="fc-txt"><small>Kapitel ' + (i + 1) + " · " + c.label + "</small><b>" + c.title + "</b></span></button></li>";
          }).join("") + "</ol></div>" +
          '<div class="side-card accent"><h3>Gut zu wissen</h3><p>Der Film ist eine gerenderte Produktion. Du kannst jederzeit pausieren, zurückspulen oder über die Kapitel direkt zu einem Abschnitt springen.</p></div>' +
          (t ? '<a class="side-video" href="#/thema/' + t.id + '" style="--topic:' + f.accent + '"><span class="side-video-play">' + icon("book") + '</span><div><small>Zum Thema</small><b>' + t.title + "</b></div></a>" : "") +
        "</aside>" +
      "</div>" +
    "</div></section>";
  }

  function bindFilmPlayer(id) {
    const f = filmOf(id);
    if (!f) return;
    const video = $("#filmVideo");
    const chapters = f.chapters || [];
    if (!video) return;
    const buttons = $$(".film-chapter");

    function setActive(i) {
      buttons.forEach(function (b, bi) { b.classList.toggle("active", bi === i); });
    }
    function activeIndex(time) {
      let idx = 0;
      chapters.forEach(function (c, i) { if (time >= c.t - 0.4) idx = i; });
      return idx;
    }
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const t = Number(btn.getAttribute("data-t")) || 0;
        function doSeek() {
          try { video.currentTime = t; } catch (e) {}
          video.play().catch(function () {});
          setActive(activeIndex(t));
        }
        if (video.readyState >= 1) doSeek();
        else { video.addEventListener("loadedmetadata", doSeek, { once: true }); video.load(); }
        SFX.play("tap");
        video.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
    video.addEventListener("timeupdate", function () {
      setActive(activeIndex(video.currentTime));
    });
    let marked = false;
    function markWatched() {
      if (marked) return;
      marked = true;
      const isNew = Store.videoWatched("film-" + f.id);
      const pill = $("#filmWatched");
      if (pill) {
        pill.classList.add("on");
        pill.innerHTML = icon("check") + "Angesehen";
      }
      if (isNew) {
        toast("Lernfilm abgeschlossen · +25 XP", "good");
        confetti();
        SFX.play("level");
        updateHeader();
      }
    }
    video.addEventListener("ended", markWatched);
    video.addEventListener("timeupdate", function () {
      if (video.duration && video.currentTime / video.duration > 0.95) markWatched();
    });
  }

  let player = { video: null, idx: 0, elapsed: 0, playing: false, voice: true, timer: null, ended: false };

  function playerTotal(v) { return v.scenes.reduce(function (a, s) { return a + s.duration; }, 0); }
  function playerElapsed(v) {
    let sum = 0;
    for (let i = 0; i < player.idx; i++) sum += v.scenes[i].duration;
    return sum + player.elapsed;
  }

  function stopPlayer() {
    if (player.timer) { clearInterval(player.timer); player.timer = null; }
    player.playing = false;
    try { SFX.stopSpeak(); } catch (e) {}
  }

  function viewVideoPlayer(id) {
    const v = D.videos.find(function (x) { return x.id === id; });
    if (!v) return viewNotFound();
    const t = topicOf(v.topic);
    const total = playerTotal(v);
    const related = t ? t.lessons[0] : null;
    player = { video: v, idx: 0, elapsed: 0, playing: false, voice: true, timer: null, ended: false };

    return '<section class="section tight player-page" style="--topic:' + v.accent + '"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/videos">Lernvideos</a><span>/</span><span>' + (t ? t.title : "Chemie") + "</span></nav>" +
      '<div class="player-layout">' +
        '<div class="player-main">' +
          '<div class="player" id="player" data-video="' + v.id + '">' +
            '<div class="player-screen" id="playerScreen">' + playerScreenHTML(v, 0) + "</div>" +
            '<div class="player-controls">' +
              '<button class="pc-btn pc-play" id="pcPlay" type="button" aria-label="Abspielen">' + icon("play") + "</button>" +
              '<button class="pc-btn" id="pcPrev" type="button" aria-label="Vorheriges Kapitel">' + icon("arrowLeft") + "</button>" +
              '<button class="pc-btn" id="pcNext" type="button" aria-label="Nächstes Kapitel">' + icon("arrow") + "</button>" +
              '<button class="pc-btn pc-restart" id="pcRestart" type="button" aria-label="Neu starten">' + icon("reset") + "</button>" +
              '<span class="pc-time" id="pcTime">0:00 / ' + fmtTime(total) + "</span>" +
              '<div class="pc-track" id="pcTrack" role="slider" tabindex="0" aria-label="Videofortschritt" aria-valuemin="0" aria-valuemax="' + Math.round(total) + '" aria-valuenow="0"><span class="pc-fill" id="pcFill"></span>' +
                v.scenes.map(function (s, i) { return '<i class="pc-tick" data-idx="' + i + '" style="left:' + (sceneStart(v, i) / total * 100) + '%"></i>'; }).join("") +
              "</div>" +
              '<button class="pc-btn pc-voice on" id="pcVoice" type="button" aria-pressed="true" title="Sprachausgabe an/aus">' + icon("speak") + "<span>Stimme</span></button>" +
            "</div>" +
            '<div class="player-end" id="playerEnd" hidden></div>' +
          "</div>" +
          '<div class="player-info">' +
            '<div class="player-info-head"><span class="kicker" style="color:' + v.accent + '">' + (t ? t.title : "Lernvideo") + " · " + v.scenes.length + " Kapitel · " + fmtTime(total) + "</span><h1>" + v.title + "</h1><p>" + v.description + "</p></div>" +
            '<div class="player-actions">' +
              (t ? '<a class="btn btn-primary" href="#/lektion/' + t.id + "/" + t.lessons[0].id + '">Passende Lektion ' + icon("arrow") + "</a>" : "") +
              '<a class="btn btn-ghost" href="#/videos">' + icon("arrowLeft") + " Alle Videos</a>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<aside class="player-side">' +
          '<div class="side-card"><h3>Kapitel</h3><ol class="chapter-list" id="chapterList">' + v.scenes.map(function (s, i) {
            return '<li><button type="button" class="chapter-btn' + (i === 0 ? " active" : "") + '" data-idx="' + i + '"><span class="chapter-dur">' + fmtTime(s.duration) + '</span><span class="chapter-txt"><small>' + s.label + "</small><b>" + s.title + "</b></span></button></li>";
          }).join("") + "</ol></div>" +
          '<div class="side-card accent"><h3>Gut zu wissen</h3><p>Die Stimme wird von deinem Browser erzeugt. Wenn du keine deutsche Stimme hörst, kannst du sie in den Systemeinstellungen hinzufügen – oder einfach mit Untertiteln schauen.</p></div>' +
          (related ? '<a class="side-video" href="#/thema/' + t.id + '" style="--topic:' + v.accent + '"><span class="side-video-play">' + icon("book") + '</span><div><small>Ganzes Thema</small><b>' + t.title + "</b></div></a>" : "") +
        "</aside>" +
      "</div>" +
    "</div></section>";
  }

  function sceneStart(v, i) {
    let s = 0;
    for (let k = 0; k < i; k++) s += v.scenes[k].duration;
    return s;
  }

  function playerScreenHTML(v, idx) {
    const s = v.scenes[idx];
    return '<div class="scene-chip">' + s.label + "</div>" +
      '<h2 class="scene-title">' + s.title + "</h2>" +
      '<div class="scene-visual">' + visualHTML(s.visual) + "</div>" +
      '<div class="scene-caption"><span class="caption-ico">' + icon("speak") + "</span><p>" + s.narration + "</p></div>" +
      '<span class="scene-count">' + (idx + 1) + " / " + v.scenes.length + "</span>";
  }

  function visualHTML(v) {
    if (!v) return "";
    switch (v.type) {
      case "number": return '<div class="vis-number"><b>' + v.value + '</b><span>' + v.unit + "</span></div>";
      case "atom": return atomSVG(v.shells || [2, 8, 1], v.el || "", true) + (v.note ? '<p class="vis-note">' + v.note + "</p>" : "");
      case "cards": return '<div class="vis-cards">' + v.items.map(function (c) {
        return '<div class="vis-card" style="--c:' + (c.color || "#0e9f6e") + '"><b>' + c.title + "</b><span>" + c.text + "</span></div>";
      }).join("") + "</div>";
      case "formula": return '<div class="vis-formula">' + v.lines.map(function (l) { return "<code>" + l + "</code>"; }).join("") + (v.note ? "<small>" + v.note + "</small>" : "") + "</div>";
      case "compare": return '<div class="vis-compare">' +
        '<div class="vis-panel" style="--c:' + (v.left.color || "#e0562f") + '"><b>' + v.left.title + "</b><span>" + v.left.text + "</span></div>" +
        '<div class="vis-vs">vs</div>' +
        '<div class="vis-panel" style="--c:' + (v.right.color || "#2b46f5") + '"><b>' + v.right.title + "</b><span>" + v.right.text + "</span></div>" +
        "</div>";
      case "flow": return '<div class="vis-flow">' + v.steps.map(function (s, i) {
        return (i ? '<span class="vis-flow-arrow">' + icon("arrow") + "</span>" : "") + '<div class="vis-step"><b>' + s.t + "</b><span>" + s.d + "</span></div>";
      }).join("") + "</div>";
      case "ph": return phSVG(v.value, v.label);
      case "energy": return energySVG(v.mode);
      case "table": return tableHTML(v.head, v.rows);
      case "molecule": return (v.atoms ? moleculeSVG(v.atoms, v.bonds) : "") + (v.note ? '<p class="vis-note">' + v.note + "</p>" : "");
      case "lattice": return '<div class="vis-lattice">' + [1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1].map(function (n, i) {
        return '<span class="' + (n > 0 ? "pos" : "neg") + '">' + (n > 0 ? "+" : "−") + "</span>";
      }).join("") + "</div>";
      default: return "";
    }
  }

  function bindVideoPlayer(id) {
    const v = D.videos.find(function (x) { return x.id === id; });
    if (!v) return;
    const playBtn = $("#pcPlay"), screen = $("#playerScreen"), fill = $("#pcFill"), timeEl = $("#pcTime");
    const track = $("#pcTrack"), endBox = $("#playerEnd"), voiceBtn = $("#pcVoice");

    function renderScene() {
      screen.innerHTML = playerScreenHTML(v, player.idx);
      $$("#chapterList .chapter-btn").forEach(function (b) {
        const i = Number(b.getAttribute("data-idx"));
        b.classList.toggle("active", i === player.idx);
        b.classList.toggle("done", i < player.idx);
      });
      if (voiceBtn) voiceBtn.classList.toggle("on", player.voice);
      if (player.voice && player.playing) SFX.speak(v.scenes[player.idx].narration);
    }
    function setPlayBtn() {
      if (!playBtn) return;
      playBtn.innerHTML = player.playing ? '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>' : icon("play");
      playBtn.setAttribute("aria-label", player.playing ? "Pausieren" : "Abspielen");
    }
    function updateProgress() {
      const total = playerTotal(v);
      const cur = playerElapsed(v);
      if (fill) fill.style.width = clamp((cur / total) * 100, 0, 100) + "%";
      if (timeEl) timeEl.textContent = fmtTime(cur) + " / " + fmtTime(total);
      if (track) track.setAttribute("aria-valuenow", String(Math.round(cur)));
    }
    function tick() {
      if (!player.playing) return;
      player.elapsed += 0.12;
      if (player.elapsed >= v.scenes[player.idx].duration) {
        player.elapsed = 0;
        if (player.idx < v.scenes.length - 1) {
          player.idx++;
          SFX.play("whoosh");
          renderScene();
        } else {
          finishPlayer();
          return;
        }
      }
      updateProgress();
    }
    function start() {
      if (player.ended) { player.idx = 0; player.elapsed = 0; player.ended = false; if (endBox) endBox.hidden = true; renderScene(); }
      player.playing = true;
      setPlayBtn();
      if (player.voice) SFX.speak(v.scenes[player.idx].narration);
      if (player.timer) clearInterval(player.timer);
      player.timer = setInterval(tick, 120);
    }
    function pause() {
      player.playing = false;
      setPlayBtn();
      if (player.timer) { clearInterval(player.timer); player.timer = null; }
      SFX.stopSpeak();
    }
    function finishPlayer() {
      pause();
      player.ended = true;
      player.playing = false;
      setPlayBtn();
      updateProgress();
      const isNew = Store.videoWatched(v.id);
      if (endBox) {
        endBox.hidden = false;
        endBox.innerHTML = '<b>' + (isNew ? "Video abgeschlossen · +25 XP" : "Video abgeschlossen") + "</b><span>Jetzt das Gelernte im Quiz testen?</span>" +
          (topicOf(v.topic) ? '<a class="btn btn-dark" href="#/lektion/' + v.topic + "/" + topicOf(v.topic).lessons[0].id + '">Lektion öffnen ' + icon("arrow") + "</a>" : "");
      }
      SFX.play("finish");
      if (isNew) confetti();
    }
    function seekToRatio(ratio) {
      const total = playerTotal(v);
      let target = clamp(ratio, 0, 0.999) * total;
      let i = 0;
      while (i < v.scenes.length - 1 && target >= v.scenes[i].duration) { target -= v.scenes[i].duration; i++; }
      player.idx = i;
      player.elapsed = target;
      player.ended = false;
      if (endBox) endBox.hidden = true;
      renderScene();
      updateProgress();
      if (player.playing && player.voice) SFX.speak(v.scenes[i].narration);
    }

    if (playBtn) playBtn.addEventListener("click", function () {
      if (player.playing) pause(); else { SFX.unlock(); start(); }
    });
    const prevBtn = $("#pcPrev"), nextBtn = $("#pcNext"), restartBtn = $("#pcRestart");
    if (prevBtn) prevBtn.addEventListener("click", function () {
      player.idx = Math.max(0, player.idx - 1); player.elapsed = 0; player.ended = false;
      if (endBox) endBox.hidden = true;
      renderScene(); updateProgress(); SFX.play("tap");
    });
    if (nextBtn) nextBtn.addEventListener("click", function () {
      if (player.idx < v.scenes.length - 1) { player.idx++; player.elapsed = 0; player.ended = false; if (endBox) endBox.hidden = true; renderScene(); updateProgress(); }
    });
    if (restartBtn) restartBtn.addEventListener("click", function () {
      player.idx = 0; player.elapsed = 0; player.ended = false; if (endBox) endBox.hidden = true;
      renderScene(); updateProgress(); if (player.playing) SFX.speak(v.scenes[0].narration);
    });
    if (voiceBtn) voiceBtn.addEventListener("click", function () {
      player.voice = !player.voice;
      voiceBtn.classList.toggle("on", player.voice);
      voiceBtn.setAttribute("aria-pressed", String(player.voice));
      if (player.voice) { if (player.playing) SFX.speak(v.scenes[player.idx].narration); }
      else SFX.stopSpeak();
    });
    if (track) {
      track.addEventListener("click", function (e) {
        const rect = track.getBoundingClientRect();
        seekToRatio((e.clientX - rect.left) / rect.width);
      });
      track.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { seekToRatio(clamp(playerElapsed(v) / playerTotal(v) + 0.02, 0, 1)); }
        if (e.key === "ArrowLeft") { seekToRatio(clamp(playerElapsed(v) / playerTotal(v) - 0.02, 0, 1)); }
      });
    }
    $$("#chapterList .chapter-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        player.idx = Number(b.getAttribute("data-idx"));
        player.elapsed = 0;
        player.ended = false;
        if (endBox) endBox.hidden = true;
        renderScene();
        updateProgress();
        if (!player.playing) start();
        else if (player.voice) SFX.speak(v.scenes[player.idx].narration);
      });
    });
    updateProgress();
  }

  /* ---------------- Periodensystem ---------------- */

  const CAT_LABEL = {
    alcali: "Alkalimetall",
    erdalkali: "Erdalkalimetall",
    uebergang: "Übergangsmetall",
    metall: "Metall",
    halbmetall: "Halbmetall",
    nichtmetall: "Nichtmetall",
    halogen: "Halogen",
    edelgas: "Edelgas"
  };

  function groupLabel(g) {
    if (g === 1) return "Alkalimetalle";
    if (g === 2) return "Erdalkalimetalle";
    if (g === 7) return "Halogene";
    if (g === 8) return "Edelgase";
    if (g >= 3 && g <= 12) return "Nebengruppe " + g;
    return "Hauptgruppe " + (g <= 2 ? g : g - 10);
  }

  function viewPSE() {
    return pageHead("Periodensystem", "Die Landkarte <em>der Elemente.</em>", "29 Elemente interaktiv: Klick auf ein Symbol und du siehst Schalenmodell, Atommasse, Gruppe und Verwendung.", '<div class="page-tags"><span>' + D.elements.length + " Elemente</span><span>Hauptgruppen 1–8</span><span>Perioden 1–6</span></div>") +
      '<section class="section tight"><div class="container pse-legend">' +
        Object.keys(CAT_LABEL).map(function (c) { return '<span class="legend-chip cat-' + c + '"><i></i>' + CAT_LABEL[c] + "</span>"; }).join("") +
      "</div></section>" +
      '<section class="section tight"><div class="container pse-layout">' +
        '<div class="pse-scroll"><div class="pse-table" id="pseTable">' +
          '<span class="pse-corner">Periode</span>' +
          Array.from({ length: 18 }, function (_, i) {
            const g = i + 1;
            return '<span class="pse-group' + (g <= 2 || g >= 13 ? " main" : "") + '" style="grid-column:' + (g + 1) + ';grid-row:1">' + g + "</span>";
          }).join("") +
          [1, 2, 3, 4, 5, 6].map(function (p) {
            return '<span class="pse-period" style="grid-column:1;grid-row:' + (p + 1) + '">' + p + "</span>";
          }).join("") +
          D.elements.map(function (e) {
            return '<button class="pse-el cat-' + e.cat + '" type="button" data-z="' + e.z + '" style="grid-column:' + (e.group + 1) + ";grid-row:" + (e.period + 1) + '" aria-label="' + e.name + '">' +
              '<span class="pse-z">' + e.z + '</span><span class="pse-sym">' + e.sym + '</span><span class="pse-name">' + e.name + "</span></button>";
          }).join("") +
        "</div></div>" +
        '<aside class="pse-detail" id="pseDetail">' + pseDetailHTML(D.elements.find(function (e) { return e.z === 11; }) || D.elements[0]) + "</aside>" +
      "</div></section>" +
      '<section class="section tight"><div class="container pse-note reveal">' + icon("book") + "<div><b>Warum diese Anordnung?</b><p>Die <b>Perioden</b> (Zeilen) entsprechen der Zahl der besetzten Schalen. Die <b>Hauptgruppen</b> (Spalten) entsprechen der Zahl der Valenzelektronen. Deshalb stehen Elemente einer Gruppe untereinander – sie reagieren ähnlich. Gezeigt werden die für Klasse 9 wichtigsten Elemente; das vollständige PSE hat 118.</p></div></div></section>";
  }

  function pseDetailHTML(e) {
    return '<div class="pse-detail-top" style="--c:' + catColor(e.cat) + '"><span class="pse-big-z">' + e.z + '</span><span class="pse-big-sym">' + e.sym + "</span><span class=\"pse-cat\">" + CAT_LABEL[e.cat] + "</span></div>" +
      "<h3>" + e.name + "</h3>" +
      '<div class="pse-facts"><span><b>' + e.mass + "</b> u Atommasse</span><span><b>" + groupLabel(e.group) + "</b></span><span><b>Periode " + e.period + "</b></span></div>" +
      '<div class="pse-shell">' + atomSVG(e.shells, e.sym, true) + '<div class="pse-shell-info"><span>Elektronenverteilung</span><b>' + e.shells.join(" – ") + "</b><span>" + e.shells[e.shells.length - 1] + " Valenzelektronen</span></div></div>" +
      '<p class="pse-info">' + e.info + "</p>" +
      '<div class="pse-use"><span>Verwendung</span><b>' + e.use + "</b></div>";
  }

  function catColor(cat) {
    return {
      alcali: "#e0562f", erdalkali: "#e89a0c", uebergang: "#0d7d8c", metall: "#5b8c5a",
      halbmetall: "#8a6d3b", nichtmetall: "#2b46f5", halogen: "#0e9f6e", edelgas: "#6d4df6"
    }[cat] || "#5b665c";
  }

  function bindPSE() {
    const table = $("#pseTable"), detail = $("#pseDetail");
    if (!table || !detail) return;
    table.addEventListener("click", function (e) {
      const btn = e.target.closest(".pse-el");
      if (!btn) return;
      const z = Number(btn.getAttribute("data-z"));
      const el = D.elements.find(function (x) { return x.z === z; });
      if (!el) return;
      $$(".pse-el", table).forEach(function (b) { b.classList.toggle("active", b === btn); });
      detail.innerHTML = pseDetailHTML(el);
      detail.classList.remove("pulse");
      void detail.offsetWidth;
      detail.classList.add("pulse");
      SFX.play("tap");
    });
    const first = table.querySelector('.pse-el[data-z="11"]');
    if (first) first.classList.add("active");
  }

  /* ---------------- Labor ---------------- */

  function viewLab() {
    return pageHead("Experimentlabor", "Chemie zum <em>Anklicken.</em>", "Acht Versuche, die du sonst nur mit Schutzbrille und Abzug machen würdest. Starte die Reaktion, beobachte, lies die Gleichung – und merke dir die Sicherheitshinweise.", '<div class="page-tags"><span>' + D.experiments.length + ' Versuche</span><span>' + Object.keys(Store.data.labs).length + ' durchgeführt</span><span>virtuell &amp; sicher</span></div>') +
      '<section class="section tight"><div class="container">' +
        '<div class="lab-grid">' + D.experiments.map(function (x, i) {
          const done = !!Store.data.labs[x.id];
          return '<article class="lab-card reveal' + (done ? " done" : "") + '" data-lab="' + x.id + '" style="--c:' + x.color + '">' +
            '<div class="lab-card-top"><span class="lab-index">' + String(i + 1).padStart(2, "0") + '</span><span class="lab-energy">' + x.energy + "</span></div>" +
            '<div class="lab-mini">' + labStageHTML(x.type, true) + "</div>" +
            "<h3>" + x.title + "</h3><p>" + x.subtitle + "</p>" +
            '<div class="lab-eq">' + x.equation + "</div>" +
            '<div class="lab-card-foot"><span class="lab-start">' + icon("play") + " Versuch starten</span>" + (done ? '<span class="lab-done">' + icon("check") + " durchgeführt</span>" : "") + "</div>" +
            "</article>";
        }).join("") + "</div>" +
        '<div class="lab-warning reveal">' + icon("bolt") + "<div><b>Wichtig: Das ist eine Simulation.</b><p>Die Animationen ersetzen kein echtes Experiment. Echte Versuche mit Natrium, Säuren oder offenen Flammen nur im Unterricht mit Lehrkraft, Schutzbrille und passender Sicherheitsausstattung durchführen.</p></div></div>" +
      "</div></section>" +
      '<div class="lab-modal" id="labModal" hidden><div class="lab-modal-backdrop" data-close></div><div class="lab-modal-panel" role="dialog" aria-modal="true" aria-labelledby="labModalTitle"><button class="lab-modal-close" type="button" data-close aria-label="Schließen">' + icon("close") + '</button><div id="labModalBody"></div></div></div>';
  }

  function labStageHTML(type, mini) {
    const bubbles = Array.from({ length: 7 }, function (_, i) { return '<i style="--i:' + i + '"></i>'; }).join("");
    let extra = "";
    if (type === "sodium") extra = '<span class="fx-flame"></span><span class="fx-spark s1"></span><span class="fx-spark s2"></span><span class="fx-spark s3"></span>';
    if (type === "magnesium") extra = '<span class="fx-flash"></span><span class="fx-ray r1"></span><span class="fx-ray r2"></span><span class="fx-ray r3"></span>';
    if (type === "foam") extra = '<span class="fx-foam"><i></i><i></i><i></i><i></i><i></i></span>';
    if (type === "precipitate") extra = '<span class="fx-snow"></span>';
    if (type === "electrolysis") extra = '<span class="fx-shock"></span>';
    if (type === "copper") extra = '<span class="fx-heat"></span>';
    if (type === "spark") extra = '<span class="fx-spark s1"></span><span class="fx-spark s2"></span><span class="fx-spark s3"></span>';
    if (type === "bubbles") extra = '<span class="fx-fizz"></span>';
    return '<div class="beaker-stage' + (mini ? " mini" : "") + ' type-' + type + '">' +
      '<div class="beaker"><div class="beaker-glass"><div class="beaker-liquid"></div><div class="beaker-bubbles">' + bubbles + "</div></div><div class=\"beaker-base\"></div></div>" + extra + "</div>";
  }

  function openLab(id) {
    const x = D.experiments.find(function (e) { return e.id === id; });
    const modal = $("#labModal");
    if (!x || !modal) return;
    const body = $("#labModalBody");
    body.innerHTML = '<div class="lab-modal-head" style="--c:' + x.color + '"><span class="kicker">Versuch · ' + x.energy + "</span><h2 id=\"labModalTitle\">" + x.title + "</h2><p>" + x.subtitle + "</p></div>" +
      '<div class="lab-modal-stage">' + labStageHTML(x.type, false) + '<div class="lab-play-row"><button class="btn btn-dark" id="labReplay" type="button">' + icon("play") + ' Reaktion starten</button><span class="lab-formula">' + x.equation + "</span></div></div>" +
      '<div class="lab-modal-grid">' +
        '<div><h4>' + icon("target") + "Beobachtung</h4><p>" + x.observation + "</p></div>" +
        '<div><h4>' + icon("atom") + "Erklärung</h4><p>" + x.explanation + "</p></div>" +
        '<div class="safety"><h4>' + icon("bolt") + "Sicherheit</h4><p>" + x.safety + "</p></div>" +
        '<div><h4>' + icon("flask") + "Edukte</h4><p>" + x.educts + "</p></div>" +
      "</div>" +
      '<div class="lab-modal-foot"><a class="btn btn-ghost" href="#/thema/' + (x.id === "wasser-elektrolyse" ? "elektrochemie" : x.id === "essig-natron" || x.id === "silberchlorid" ? "saeuren-basen" : x.id === "kupfer-sauerstoff" || x.id === "eisenwolle" ? "redox" : "atombau") + '">Passendes Thema ' + icon("arrow") + "</a><span class=\"lab-done-note\" id=\"labDoneNote\"></span></div>";
    modal.hidden = false;
    document.body.classList.add("locked");
    setTimeout(function () { const p = $(".lab-modal-close"); if (p) p.focus(); }, 30);
    const replay = $("#labReplay");
    if (replay) {
      replay.addEventListener("click", function () {
        const stage = $(".lab-modal-stage .beaker-stage");
        if (stage) {
          stage.classList.remove("run");
          void stage.offsetWidth;
          stage.classList.add("run");
        }
        SFX.play("whoosh");
        const isNew = Store.labDone(x.id);
        const note = $("#labDoneNote");
        if (note) note.innerHTML = isNew ? icon("check") + " Als durchgeführt markiert · +15 XP" : icon("check") + " Bereits durchgeführt";
        if (isNew) { toast("Experiment durchgeführt · +15 XP", "good"); confetti(); }
        const card = $('.lab-card[data-lab="' + x.id + '"]');
        if (card) card.classList.add("done");
      });
    }
    const stage0 = $(".lab-modal-stage .beaker-stage");
    if (stage0) stage0.classList.add("run");
  }

  function closeLab() {
    const modal = $("#labModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("locked");
    const stage = $(".lab-modal-stage .beaker-stage");
    if (stage) stage.classList.remove("run");
  }

  function bindLab() {
    const modal = $("#labModal");
    $$(".lab-card").forEach(function (card) {
      card.addEventListener("click", function () {
        openLab(card.getAttribute("data-lab"));
        SFX.play("pop");
      });
    });
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target.closest("[data-close]")) closeLab();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeLab();
      });
    }
  }

  /* ---------------- Training ---------------- */

  function viewTraining(params) {
    const wanted = params.get("topic");
    const selected = wanted && topicOf(wanted) ? wanted : "alle";
    const d = Store.data;
    const acc = pct(d.correct, Math.max(1, d.answered));
    return pageHead("Training", "Wissen unter <em>Druck.</em>", "Zehn gemischte Fragen, sofortiges Feedback und XP für jede richtige Antwort. Wähle ein Thema oder trainiere quer durch den ganzen Stoff.", '<div class="page-tags"><span>10 Fragen pro Runde</span><span>' + d.answered + " beantwortet</span><span>" + acc + "% Quote</span></div>") +
      '<section class="section tight"><div class="container">' +
        '<div class="training-stats">' +
          statCard("target", d.answered, "Fragen beantwortet") +
          statCard("check", d.correct, "richtig beantwortet") +
          statCard("bolt", d.bestCombo, "beste Kombo") +
          statCard("star", d.perfectRuns, "perfekte Runden") +
        "</div>" +
        '<div class="training-setup" id="trainingSetup">' +
          '<div class="setup-head"><div><p class="kicker">Runde vorbereiten</p><h2>Welches Thema?</h2></div><span class="setup-info">' + icon("clock") + " ca. 5 Minuten</span></div>" +
          '<div class="topic-pills">' +
            '<button class="topic-pill' + (selected === "alle" ? " active" : "") + '" data-topic="alle">Alle Themen</button>' +
            D.topics.map(function (t) {
              return '<button class="topic-pill' + (selected === t.id ? " active" : "") + '" data-topic="' + t.id + '" style="--topic:' + areaOf(t).color + '">' + t.title + "</button>";
            }).join("") +
          "</div>" +
          '<div class="setup-foot"><div class="setup-note">' + icon("bolt") + "<span>Falsche Antworten kosten keine Punkte – du bekommst immer die Erklärung.</span></div><button class=\"btn btn-primary\" id=\"trainStart\" type=\"button\">Training starten " + icon("arrow") + "</button></div>" +
        "</div>" +
        '<div class="training-stage" id="trainingStage" hidden></div>' +
        '<div class="exam-banner reveal"><div><span class="kicker">Klassenarbeit</span><h3>Bereit für 30 Punkte?</h3><p>Acht Aufgaben im Stil einer echten Klassenarbeit – mit Lösung und Selbsteinschätzung.</p></div><a class="btn btn-dark" href="#/pruefung">Zur Klassenarbeit ' + icon("arrow") + "</a></div>" +
      "</div></section>";
  }

  function statCard(ico, value, label) {
    return '<div class="stat-card reveal"><span class="stat-ico">' + icon(ico) + "</span><div><b>" + value + "</b><span>" + label + "</span></div></div>";
  }

  function bindTraining() {
    const setup = $("#trainingSetup"), stage = $("#trainingStage");
    if (!setup || !stage) return;
    let selected = (parseHash().params.get("topic") || "alle");
    if (selected !== "alle" && !topicOf(selected)) selected = "alle";

    $$(".topic-pill", setup).forEach(function (b) {
      b.addEventListener("click", function () {
        $$(".topic-pill", setup).forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        selected = b.getAttribute("data-topic");
        SFX.play("tap");
      });
    });

    let questions = [], idx = 0, correct = 0, combo = 0, maxCombo = 0, startXp = 0;

    function bank() {
      const out = [];
      D.topics.forEach(function (t) {
        if (selected !== "alle" && t.id !== selected) return;
        t.lessons.forEach(function (l) {
          l.quiz.forEach(function (q) { out.push({ q: q, topic: t }); });
        });
      });
      return out;
    }

    function start() {
      questions = shuffle(bank()).slice(0, 10);
      idx = 0; correct = 0; combo = 0; maxCombo = 0; startXp = Store.data.xp;
      setup.hidden = true;
      stage.hidden = false;
      renderQuestion();
      setup.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function renderQuestion() {
      const item = questions[idx];
      const a = areaOf(item.topic);
      stage.innerHTML = '<div class="train-top"><span class="train-count">Frage <b>' + (idx + 1) + "</b> / " + questions.length + "</span>" +
        '<div class="train-score"><span>' + icon("check") + correct + "</span><span>" + icon("bolt") + combo + "er Kombo</span></div></div>" +
        '<div class="train-progress"><span style="width:' + pct(idx, questions.length) + '%"></span></div>' +
        '<div class="train-card" style="--topic:' + a.color + '">' +
          '<span class="train-topic">' + areaOf(item.topic).name + " · " + item.topic.title + "</span>" +
          '<h2 class="train-q">' + item.q.q + "</h2>" +
          '<div class="quiz-options">' + item.q.options.map(function (o, oi) {
            return '<button class="quiz-opt" type="button" data-opt="' + oi + '"><span class="opt-key">' + String.fromCharCode(65 + oi) + "</span><span>" + o + "</span></button>";
          }).join("") + "</div>" +
          '<div class="quiz-feedback" hidden></div>' +
        "</div>" +
        '<div class="train-foot"><button class="btn btn-dark" id="trainNext" type="button" disabled>' + (idx === questions.length - 1 ? "Ergebnis ansehen" : "Nächste Frage") + " " + icon("arrow") + "</button></div>";

      $$(".quiz-opt", stage).forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (stage.getAttribute("data-answered")) return;
          stage.setAttribute("data-answered", "1");
          const oi = Number(btn.getAttribute("data-opt"));
          const ok = oi === item.q.correct;
          $$(".quiz-opt", stage).forEach(function (b) {
            b.disabled = true;
            if (Number(b.getAttribute("data-opt")) === item.q.correct) b.classList.add("is-correct");
          });
          if (!ok) btn.classList.add("is-wrong");
          if (ok) { correct++; combo++; if (combo > maxCombo) maxCombo = combo; }
          else combo = 0;
          const fb = $(".quiz-feedback", stage);
          fb.hidden = false;
          fb.className = "quiz-feedback " + (ok ? "ok" : "no");
          fb.innerHTML = "<b>" + (ok ? "Richtig!" : "Nicht ganz.") + "</b><p>" + item.q.e + "</p>";
          $(".train-score", stage).innerHTML = "<span>" + icon("check") + correct + "</span><span>" + icon("bolt") + combo + "er Kombo</span>";
          Store.record(item.topic.id, ok);
          const nx = $("#trainNext");
          nx.disabled = false;
          nx.focus();
          SFX.play(ok ? "correct" : "wrong");
        });
      });

      const nx = $("#trainNext");
      nx.addEventListener("click", function () {
        stage.removeAttribute("data-answered");
        idx++;
        if (idx >= questions.length) finish();
        else renderQuestion();
      });
    }

    function finish() {
      const v = pct(correct, questions.length);
      const xp = Store.data.xp - startXp;
      Store.data.trainingRuns += 1;
      if (v === 100) Store.data.perfectRuns += 1;
      Store.checkBadges();
      Store.save();
      updateHeader();
      let msg = v === 100 ? "Perfekt. Alles richtig." : v >= 70 ? "Stark – das sitzt." : v >= 40 ? "Solide Basis, jetzt die Lücken schließen." : "Noch Luft nach oben – lies die Lektionen noch einmal.";
      stage.innerHTML = '<div class="train-result reveal">' +
        '<div class="result-ring">' + progressRing(v, v + "%") + "</div>" +
        '<div class="result-copy"><p class="kicker">Runde geschafft</p><h2>' + correct + " von " + questions.length + " richtig</h2><p>" + msg + "</p>" +
          '<div class="result-stats"><span><b>+' + xp + "</b> XP</span><span><b>" + maxCombo + "</b> beste Kombo</span><span><b>" + v + "%</b> Quote</span></div>" +
          '<div class="result-actions"><button class="btn btn-primary" id="trainAgain" type="button">' + icon("reset") + " Nochmal</button><a class=\"btn btn-ghost\" href=\"#/themen\">Anderes Thema</a><a class=\"btn btn-quiet\" href=\"#/fortschritt\">Fortschritt " + icon("arrow") + "</a></div>" +
        "</div></div>";
      $("#trainAgain").addEventListener("click", start);
      if (v === 100) { confetti(); SFX.play("level"); }
    }

    $("#trainStart").addEventListener("click", start);
  }

  /* ---------------- Klassenarbeit ---------------- */

  function viewExam() {
    return pageHead("Klassenarbeit", "Der <em>Ernstfall.</em>", "Acht Aufgaben, 30 Punkte, alle Themen der 9. Klasse. Erst rechnen, dann aufdecken – die Bewertung nimmst du bei den offenen Aufgaben selbst vor.", '<div class="page-tags"><span>30 Punkte</span><span>8 Aufgaben</span><span>ca. 45 Minuten</span></div>') +
      '<section class="section tight"><div class="container exam-layout">' +
        '<div class="exam-main">' +
          '<div class="exam-sheet" id="examSheet">' + D.exam.map(function (task, i) { return examTaskHTML(task, i); }).join("") + "</div>" +
          '<div class="exam-actions"><button class="btn btn-ghost" id="examReveal" type="button">' + icon("book") + " Lösungen anzeigen</button><button class=\"btn btn-dark\" id=\"examGrade\" type=\"button\">" + icon("check") + " Auswerten</button></div>" +
          '<div class="exam-result" id="examResult" hidden></div>' +
        "</div>" +
        '<aside class="exam-side">' +
          '<div class="side-card sticky"><h3>Hinweise</h3><ul class="exam-hints"><li>Bearbeite die Aufgaben der Reihe nach.</li><li>Bei Multiple Choice zählt die erste Auswahl.</li><li>Offene Aufgaben: Lösung aufdecken und ehrlich selbst bewerten.</li><li>Punkte: 1–6 pro Aufgabe, insgesamt 30.</li></ul>' +
          '<div class="exam-scale"><span>Note 1 ab 27 P.</span><span>Note 2 ab 24 P.</span><span>Note 3 ab 18 P.</span><span>Note 4 ab 12 P.</span><span>Note 5 ab 6 P.</span></div>' +
          '<a class="btn btn-primary full" href="#/training">' + icon("target") + " Erst üben</a></div>" +
        "</aside>" +
      "</div></section>";
  }

  function examTaskHTML(task, i) {
    const t = topicOf(task.topic);
    return '<article class="exam-task" data-id="' + task.id + '" data-type="' + task.type + '" data-points="' + task.points + '">' +
      '<div class="exam-task-head"><span class="exam-num">Aufgabe ' + (i + 1) + '</span><span class="exam-points">' + task.points + " Punkte</span></div>" +
      '<span class="exam-topic">' + (t ? t.title : "Chemie") + "</span>" +
      '<h3 class="exam-q">' + task.q + "</h3>" +
      (task.type === "mc"
        ? '<div class="exam-options">' + task.options.map(function (o, oi) {
            return '<button class="exam-opt" type="button" data-opt="' + oi + '"><span class="opt-key">' + String.fromCharCode(65 + oi) + "</span><span>" + o + "</span></button>";
          }).join("") + "</div>"
        : '<textarea class="exam-input" rows="3" placeholder="Deine Lösung in Stichworten (optional) …" aria-label="Deine Lösung"></textarea>') +
      '<div class="exam-solution" hidden><b>Lösung</b><p>' + task.solution + "</p>" +
        (task.checklist ? '<div class="exam-checklist">' + task.checklist.map(function (c) { return "<span>" + c + "</span>"; }).join("") + "</div>" : "") +
        (task.type === "open" ? '<div class="self-check"><span>Wie viel hast du?</span><button type="button" data-earn="' + task.points + '">Volle Punkte</button><button type="button" data-earn="0">Nicht geschafft</button></div>' : "") +
      "</div>" +
      "</article>";
  }

  function bindExam() {
    const sheet = $("#examSheet");
    if (!sheet) return;
    const mc = {};
    const earned = {};
    let revealed = false;

    $$(".exam-task", sheet).forEach(function (card) {
      const id = card.getAttribute("data-id");
      const type = card.getAttribute("data-type");
      if (type === "mc") {
        $$(".exam-opt", card).forEach(function (btn) {
          btn.addEventListener("click", function () {
            if (card.getAttribute("data-locked")) return;
            $$(".exam-opt", card).forEach(function (b) { b.classList.remove("selected"); });
            btn.classList.add("selected");
            mc[id] = Number(btn.getAttribute("data-opt"));
            SFX.play("tap");
          });
        });
      }
      $$(".self-check button", card).forEach(function (btn) {
        btn.addEventListener("click", function () {
          $$(".self-check button", card).forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
          earned[id] = Number(btn.getAttribute("data-earn"));
          SFX.play("tap");
        });
      });
    });

    const revealBtn = $("#examReveal");
    if (revealBtn) revealBtn.addEventListener("click", function () {
      revealed = true;
      $$(".exam-solution", sheet).forEach(function (s) { s.hidden = false; });
      $$(".exam-task", sheet).forEach(function (card) {
        const id = card.getAttribute("data-id");
        const task = D.exam.find(function (x) { return x.id === id; });
        if (task.type === "mc") {
          card.setAttribute("data-locked", "1");
          $$(".exam-opt", card).forEach(function (b) {
            b.disabled = true;
            if (Number(b.getAttribute("data-opt")) === task.correct) b.classList.add("is-correct");
            else if (mc[id] === Number(b.getAttribute("data-opt"))) b.classList.add("is-wrong");
          });
        }
      });
      toast("Lösungen eingeblendet – jetzt selbst bewerten", "good");
      revealBtn.disabled = true;
      revealBtn.innerHTML = icon("check") + " Lösungen sichtbar";
    });

    const gradeBtn = $("#examGrade");
    if (gradeBtn) gradeBtn.addEventListener("click", function () {
      let total = 0;
      D.exam.forEach(function (task) {
        if (task.type === "mc") {
          if (mc[task.id] === task.correct) total += task.points;
        } else {
          total += earned[task.id] || 0;
        }
      });
      const openCount = D.exam.filter(function (t) { return t.type === "open"; });
      const openAssessed = openCount.filter(function (t) { return earned[t.id] != null; }).length;
      Store.data.examBest = Math.max(Store.data.examBest, total);
      Store.save();
      Store.checkBadges();
      updateHeader();
      const note = total >= 27 ? 1 : total >= 24 ? 2 : total >= 18 ? 3 : total >= 12 ? 4 : total >= 6 ? 5 : 6;
      const box = $("#examResult");
      box.hidden = false;
      box.innerHTML = '<div class="result-ring">' + progressRing(Math.round(total / 30 * 100), total + "/30") + "</div>" +
        '<div class="result-copy"><p class="kicker">Auswertung</p><h2>Note ' + note + "</h2><p>" + (note <= 2 ? "Sehr stark – du beherrschst den Stoff der 9. Klasse." : note === 3 ? "Gut gemacht. Schau dir die Themen mit den meisten Lücken noch einmal an." : "Noch nicht ganz – aber genau dafür ist die Simulation da. Übe gezielt weiter.") + "</p>" +
        '<div class="result-stats"><span><b>' + total + "</b> von 30 Punkten</span><span><b>" + openAssessed + "</b> von " + openCount.length + " offenen Aufgaben bewertet</span></div>" +
        (openAssessed < openCount.length ? '<p class="exam-warn">Tipp: ' + (openCount.length - openAssessed) + " offene Aufgabe(n) wurden noch nicht selbst bewertet und zählen 0 Punkte.</p>" : "") +
        '<div class="result-actions"><button class="btn btn-primary" id="examAgain" type="button">' + icon("reset") + ' Neu starten</button><a class="btn btn-ghost" href="#/themen">Themen wiederholen</a></div></div>';
      box.scrollIntoView({ behavior: "smooth", block: "center" });
      if (total >= 24) { confetti(); SFX.play("level"); } else SFX.play("pop");
      const again = $("#examAgain");
      if (again) again.addEventListener("click", function () {
        location.hash = "#/pruefung?r=" + Date.now();
      });
    });
  }

  /* ---------------- Fortschritt ---------------- */

  function viewProgress() {
    const d = Store.data;
    const lvl = Store.level();
    const prog = overallProgress();
    const acc = pct(d.correct, Math.max(1, d.answered));
    const days = d.days.slice(-28);
    const daySet = {};
    days.forEach(function (k) { daySet[k] = true; });
    let heat = "";
    for (let i = 27; i >= 0; i--) {
      const dt = new Date(Date.now() - i * 86400000);
      const k = dayKey(dt);
      heat += '<span class="heat-dot' + (daySet[k] ? " on" : "") + '" title="' + k + '"></span>';
    }
    const unlocked = d.badges.length;

    return pageHead("Fortschritt", "Dein <em>Laborbuch.</em>", "Alles wird lokal in deinem Browser gespeichert – kein Konto, kein Server. Hier siehst du, was du schon geschafft hast.", '<div class="page-tags"><span>' + d.xp + " XP</span><span>Level " + lvl.n + "</span><span>" + unlocked + " / " + BADGES.length + " Abzeichen</span></div>") +
      '<section class="section tight"><div class="container">' +
        '<div class="progress-grid">' +
          '<div class="progress-hero reveal"><div class="ring big" style="--p:' + lvl.pct + '"><span>' + lvl.n + "</span></div>" +
            "<div><p class=\"kicker\">Level " + lvl.n + "</p><h2>" + LEVEL_NAMES[Math.min(lvl.n - 1, LEVEL_NAMES.length - 1)] + "</h2><p>" + (lvl.next ? (lvl.next - lvl.xp) + " XP bis Level " + (lvl.n + 1) : "Maximallevel erreicht") + "</p>" +
            progressBar(lvl.pct, d.xp + " XP") + "</div></div>" +
          '<div class="progress-kpis">' +
            statCard("target", d.answered, "Fragen beantwortet") +
            statCard("check", d.correct, "davon richtig") +
            statCard("bolt", acc + "%", "Trefferquote") +
            statCard("clock", Store.effectiveStreak() + " T", "aktuelle Serie") +
          "</div>" +
        "</div>" +
        '<div class="progress-columns">' +
          '<div class="side-card"><div class="card-head-row"><h3>Themen im Überblick</h3><span>' + prog.done + " / " + prog.total + " Lektionen</span></div>" +
            '<div class="mastery-list">' + D.topics.map(function (t) {
              const st = d.topics[t.id] || { c: 0, t: 0 };
              const done = t.lessons.filter(function (l) { return (d.lessons[t.id + "/" + l.id] || {}).done; }).length;
              return '<a class="mastery-row" href="#/thema/' + t.id + '" style="--topic:' + areaOf(t).color + '"><span class="mastery-name">' + t.title + "</span><span class=\"mastery-count\">" + st.c + "/" + st.t + "</span>" + progressBar(pct(done, t.lessons.length), done + "/" + t.lessons.length + " Lektionen") + "</a>";
            }).join("") + "</div>" +
          "</div>" +
          '<div class="side-card"><div class="card-head-row"><h3>Aktivität</h3><span>letzte 28 Tage</span></div><div class="heatmap">' + heat + "</div>" +
            '<div class="activity-legend"><span><i class="heat-dot on"></i> gelernt</span><span><i class="heat-dot"></i> Pause</span></div>' +
            '<div class="activity-numbers"><div><b>' + Object.keys(d.videos).length + "</b><span>Videos &amp; Filme</span></div><div><b>" + Object.keys(d.labs).length + "</b><span>Experimente</span></div><div><b>" + d.trainingRuns + "</b><span>Trainingsrunden</span></div></div>" +
          "</div>" +
        "</div>" +
        '<div class="badge-section"><div class="section-head small"><div><p class="kicker">Abzeichen</p><h2>' + unlocked + " von " + BADGES.length + " freigeschaltet</h2></div></div><div class=\"badge-grid\">" +
          BADGES.map(function (b) {
            const on = d.badges.indexOf(b.id) !== -1;
            return '<div class="badge-card' + (on ? " on" : "") + '"><span class="badge-mark">' + b.mark + '</span><div><b>' + b.name + "</b><span>" + b.desc + "</span></div>" + (on ? '<span class="badge-check">' + icon("check") + "</span>" : '<span class="badge-lock">' + icon("lock") + "</span>") + "</div>";
          }).join("") + "</div></div>" +
        '<div class="reset-row"><div><b>Alles zurücksetzen?</b><p>Löscht XP, Abzeichen, Video- und Lektionsfortschritt aus diesem Browser.</p></div><button class="btn btn-quiet danger" id="resetProgress" type="button">' + icon("reset") + " Fortschritt löschen</button></div>" +
      "</div></section>";
  }

  function bindProgress() {
    const reset = $("#resetProgress");
    if (!reset) return;
    reset.addEventListener("click", function () {
      if (!window.confirm("Wirklich allen Fortschritt löschen? Das kann nicht rückgängig gemacht werden.")) return;
      try { localStorage.removeItem(STORE_KEY); } catch (e) {}
      location.reload();
    });
  }

  /* ---------------- Formelsammlung ---------------- */

  const FORMELN = [
    { area: "stoffe", title: "Atombau & Teilchen", items: [
      ["Ordnungszahl", "Z = Anzahl der Protonen = Anzahl der Elektronen (neutral)"],
      ["Massenzahl", "A = Protonen + Neutronen"],
      ["Neutronen", "N = A − Z"],
      ["Schalenbesetzung", "2 – 8 – 8 – 18 … (von innen nach außen)"],
      ["Valenzelektronen", "Elektronen auf der äußersten Schale – Hauptgruppennummer"]
    ]},
    { area: "stoffe", title: "Chemische Bindung", items: [
      ["Ionenbildung", "Metall gibt e⁻ ab (Kation), Nichtmetall nimmt e⁻ auf (Anion)"],
      ["Ladungsausgleich", "Summe der Ladungen im Salz = 0, z. B. Ca²⁺ + 2 Cl⁻ → CaCl₂"],
      ["Elektronenpaarbindung", "Gemeinsames Elektronenpaar; H: 1, O: 2, N: 3, C: 4 Bindungen"],
      ["Edelgasregel", "Atome streben 8 Valenzelektronen an (Helium: 2)"]
    ]},
    { area: "reaktion", title: "Redox & Elektrochemie", items: [
      ["Oxidation", "Elektronenabgabe, Oxidationszahl steigt"],
      ["Reduktion", "Elektronenaufnahme, Oxidationszahl sinkt"],
      ["Oxidationszahl", "Summe aller OZ = Ladung des Teilchens; O meist −2, H meist +1"],
      ["Elektronenausgleich", "kgV der abgegebenen und aufgenommenen Elektronen"],
      ["Zellspannung", "U = E(Kathode) − E(Anode)"],
      ["Elektrolyse", "Redoxreaktion mit elektrischer Energie (endotherm)"]
    ]},
    { area: "saeuren", title: "Säuren & Basen", items: [
      ["pH-Wert", "pH = −log c(H₃O⁺); Skala 0–14, 7 = neutral"],
      ["Faktor 10", "Eine pH-Stufe = zehnfache Oxonium-Konzentration"],
      ["Neutralisation", "Säure + Base → Salz + Wasser"],
      ["Beispiel", "HCl + NaOH → NaCl + H₂O"]
    ]},
    { area: "reaktion", title: "Energie", items: [
      ["Exotherm", "Energie wird frei, ΔH < 0, Umgebung erwärmt sich"],
      ["Endotherm", "Energie wird aufgenommen, ΔH > 0, Umgebung kühlt ab"],
      ["Katalysator", "Senkt die Aktivierungsenergie, wird nicht verbraucht"]
    ]},
    { area: "rechnen", title: "Chemisches Rechnen", items: [
      ["Teilchenzahl", "N = n · N_A mit N_A = 6,022 · 10²³ mol⁻¹"],
      ["Stoffmenge", "n = m / M"],
      ["Masse", "m = n · M"],
      ["Molare Masse", "M = Summe der Atommassen aus dem PSE (g/mol)"],
      ["Konzentration", "c = n / V (mol/L)"],
      ["Molares Volumen", "V = n · 22,4 L/mol (Gase bei Normbedingungen)"]
    ]},
    { area: "organik", title: "Organische Chemie", items: [
      ["Alkane", "CₙH₂ₙ₊₂, nur Einfachbindungen, gesättigt"],
      ["Alkene", "CₙH₂ₙ, mindestens eine C=C-Doppelbindung"],
      ["Alkohole", "Funktionelle Gruppe –OH"],
      ["Gärung", "C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂"],
      ["Nachweis C=C", "Bromwasser wird entfärbt"]
    ]}
  ];

  function viewFormeln() {
    return pageHead("Formelsammlung", "Alles auf <em>einen Blick.</em>", "Die wichtigsten Formeln, Regeln und 44 Fachbegriffe – zum Nachschlagen während der Hausaufgaben.", '<div class="page-tags"><span>' + D.glossary.length + " Begriffe</span><span>" + FORMELN.length + " Themenblöcke</span><span>Klasse 9</span></div>") +
      '<section class="section tight"><div class="container">' +
        '<div class="formula-grid">' + FORMELN.map(function (block) {
          return '<div class="formula-group reveal" style="--topic:' + (D.areas[block.area] ? D.areas[block.area].color : "#0e9f6e") + '"><h3>' + block.title + "</h3>" + block.items.map(function (it) {
            return '<div class="formula-item"><b>' + it[0] + "</b><span>" + it[1] + "</span></div>";
          }).join("") + "</div>";
        }).join("") + "</div>" +
      "</div></section>" +
      '<section class="section tight"><div class="container glossary-wrap">' +
        '<div class="glossary-head"><div><p class="kicker">Glossar</p><h2>' + D.glossary.length + ' Fachbegriffe</h2></div><label class="search-field">' + icon("search") + '<input id="glossSearch" type="search" placeholder="Begriff suchen …" aria-label="Glossar durchsuchen"></label></div>' +
        '<div class="glossary-list" id="glossaryList">' + D.glossary.map(function (g) {
          const t = topicOf(g.topic);
          return '<details class="gloss-item" data-search="' + esc((g.t + " " + g.d).toLowerCase()) + '"><summary><span>' + g.t + "</span><small>" + (t ? t.title : "") + "</small>" + icon("chevron") + "</summary><p>" + g.d + "</p></details>";
        }).join("") + "</div>" +
        '<p class="empty-note" id="glossEmpty" hidden>Kein Begriff gefunden.</p>' +
        '<div class="exam-banner reveal"><div><span class="kicker">Bereit für die Prüfung?</span><h3>Klassenarbeit simulieren</h3><p>Acht Aufgaben, 30 Punkte, Selbsteinschätzung und Note.</p></div><a class="btn btn-dark" href="#/pruefung">Zur Klassenarbeit ' + icon("arrow") + "</a></div>" +
      "</div></section>";
  }

  function bindFormeln() {
    const input = $("#glossSearch");
    if (!input) return;
    input.addEventListener("input", function () {
      const q = input.value.toLowerCase().trim();
      let visible = 0;
      $$("#glossaryList .gloss-item").forEach(function (item) {
        const show = !q || item.getAttribute("data-search").indexOf(q) !== -1;
        item.hidden = !show;
        if (show) visible++;
      });
      const empty = $("#glossEmpty");
      if (empty) empty.hidden = visible > 0;
    });
  }

  /* ---------------- 404 ---------------- */

  function viewNotFound() {
    return '<section class="section"><div class="container notfound">' +
      '<span class="notfound-code">404</span>' +
      "<h1>Diese Reaktion <em>existiert nicht.</em></h1>" +
      "<p>Die Seite wurde nicht gefunden. Vielleicht wurde sie umgeleitet – oder du hast dich vertippt.</p>" +
      '<div class="hero-cta"><a class="btn btn-primary" href="#/">Zur Startseite ' + icon("arrow") + '</a><a class="btn btn-ghost" href="#/themen">Alle Themen</a></div>' +
      "</div></section>";
  }

  /* ---------------- Boot ---------------- */

  Store.init();
  SFX.setMuted(!Store.data.sound);
  const soundBtn = $("#soundToggle");
  if (soundBtn) {
    soundBtn.setAttribute("aria-pressed", String(!!Store.data.sound));
    soundBtn.classList.toggle("off", !Store.data.sound);
    soundBtn.addEventListener("click", function () {
      const on = !Store.data.sound;
      Store.data.sound = on;
      Store.save();
      SFX.setMuted(!on);
      soundBtn.setAttribute("aria-pressed", String(on));
      soundBtn.classList.toggle("off", !on);
      if (on) SFX.play("pop");
    });
  }
  const menuBtn = $("#menuBtn");
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      const nav = $("#mainNav");
      const open = !nav.classList.contains("open");
      nav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      SFX.play("tap");
    });
  }
  document.addEventListener("click", function (e) {
    const nav = $("#mainNav");
    if (nav && nav.classList.contains("open") && !e.target.closest(".site-header")) nav.classList.remove("open");
  });
  window.addEventListener("hashchange", route);
  window.addEventListener("resize", function () {
    const c = $("#confetti");
    if (c) { c.width = window.innerWidth; c.height = window.innerHeight; }
  });

  updateHeader();
  route();
})();
