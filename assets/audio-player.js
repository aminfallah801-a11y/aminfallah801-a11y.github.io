/* =====================================================================
   StudioAudio v3 — Multi-Voice Neural MP3 Player + Global Speed + Sync
   Made by Mohammad Amin Fallah — EFL Teacher, Ardakan
   - Plays pre-generated Microsoft Neural MP3s (Ava, Andrew, Emma, Brian)
   - Intercepts window.speechSynthesis.speak() & cancel() cleanly
   - Global speed toggle (0.75x / 1x / 1.2x) synced via localStorage
   - Auto-records Last Opened App, Daily Streak & 21/21 study progress
   - Syncs Hub dark/light theme & renders compact floating nav/speed pill
   ===================================================================== */
(function (global) {
  'use strict';

  const BASE = 'https://aminfallah801-a11y.github.io/audio/';
  const HUB_URL = 'https://aminfallah801-a11y.github.io/';
  const ss = global.speechSynthesis || null;
  const origSpeak = ss && ss.speak ? ss.speak.bind(ss) : null;
  const origCancel = ss && ss.cancel ? ss.cancel.bind(ss) : null;

  const SPEEDS = [0.75, 1.0, 1.2];
  const SPEED_KEY = 'prospect_audio_speed';
  const STREAK_KEY = 'prospect_streak';
  const LAST_KEY = 'prospect_last_app';
  const MISTAKE_KEY = 'prospect_mistakes';
  const THEME_KEY = 'prospect_hub_theme';

  let manifest = null;
  let manifestPromise = null;
  let curAudio = null;
  let curBtn = null;
  let seqTok = 0;

  function norm(txt) {
    return String(txt || '')
      .toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[\u2026]/g, '...')
      .replace(/[^a-z0-9'\s\-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getSpeed() {
    try {
      const v = parseFloat(localStorage.getItem(SPEED_KEY) || '1');
      return SPEEDS.includes(v) ? v : 1.0;
    } catch (e) { return 1.0; }
  }

  function setSpeed(v) {
    const num = Number(v);
    const chosen = SPEEDS.includes(num) ? num : 1.0;
    try { localStorage.setItem(SPEED_KEY, String(chosen)); } catch (e) {}
    if (curAudio) {
      try { curAudio.playbackRate = chosen; } catch (e) {}
    }
    updateSpeedPills(chosen);
    try { global.dispatchEvent(new CustomEvent('prospect:speed', { detail: chosen })); } catch (e) {}
    return chosen;
  }

  function cycleSpeed() {
    const cur = getSpeed();
    const idx = SPEEDS.indexOf(cur);
    return setSpeed(SPEEDS[(idx + 1) % SPEEDS.length]);
  }

  function fmtSpeed(v) {
    return (v === 1 ? '1' : String(v)) + '×';
  }

  function updateSpeedPills(v) {
    try {
      document.querySelectorAll('[data-prospect-speed-btn]').forEach(el => {
        el.textContent = '🔊 ' + fmtSpeed(v);
      });
    } catch (e) {}
  }

  // ---- Daily Streak & Progress Helpers ----
  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function yesterdayStr() {
    const d = new Date(Date.now() - 86400000);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getStreak() {
    try {
      const s = JSON.parse(localStorage.getItem(STREAK_KEY) || '{}');
      return {
        count: Number(s.count) || 0,
        best: Number(s.best) || 0,
        lastDate: s.lastDate || '',
        dates: Array.isArray(s.dates) ? s.dates : []
      };
    } catch (e) { return { count: 0, best: 0, lastDate: '', dates: [] }; }
  }

  function touchStreak() {
    try {
      const t = todayStr();
      const s = getStreak();
      if (s.lastDate === t) return s;
      const count = s.lastDate === yesterdayStr() ? s.count + 1 : 1;
      const best = Math.max(s.best, count);
      const dates = s.dates.includes(t) ? s.dates : [...s.dates.slice(-29), t];
      const next = { count, best, lastDate: t, dates };
      localStorage.setItem(STREAK_KEY, JSON.stringify(next));
      return next;
    } catch (e) { return { count: 0, best: 0, lastDate: '', dates: [] }; }
  }

  // Detect current app route on aminfallah801-a11y.github.io (or standalone repo paths)
  function detectRoute() {
    const p = (global.location && global.location.pathname) || '';
    let m;
    // Monorepo routes: /prospect1/lesson2/
    m = p.match(/\/prospect([123])\/(lesson([1-8])|vocab-arcade|quiz-challenge|lesson3-games|grammar-l1-3|grammar-v1|review-l1-3|quest-l1-3)\/?/i);
    if (m) {
      const g = Number(m[1]);
      const seg = m[2].toLowerCase();
      const ln = m[3] ? Number(m[3]) : 0;
      let lsKey = '';
      if (ln) lsKey = `p${g}_l${ln}_`;
      else if (seg === 'vocab-arcade') lsKey = `p${g}_va_`;
      else if (seg === 'quiz-challenge') lsKey = `p${g}_qc_`;
      else if (seg === 'lesson3-games') lsKey = 'p1_l3g_';
      else if (seg === 'grammar-l1-3') lsKey = g === 2 ? 'p2_gr2_' : `p${g}_gr13_`;
      else if (seg === 'grammar-v1') lsKey = 'p2_gr1_';
      else if (seg === 'review-l1-3') lsKey = 'p1_rv13_';
      else if (seg === 'quest-l1-3') lsKey = 'p1_qt13_';
      return { g, seg, ln, lsKey, url: `/prospect${g}/${seg}/`, isTrackOnly: (g === 3 && (ln === 3 || ln === 4)) || (!ln && seg !== 'vocab-arcade' && seg !== 'quiz-challenge') };
    }
    // Standalone legacy repo paths: /prospect1-lesson2/
    m = p.match(/\/prospect([123])-(lesson([1-8])|vocab-arcade|quiz-challenge|lesson3-games|grammar2|grammar|grammer-review|review)\/?/i);
    if (m) {
      const g = Number(m[1]);
      const seg = m[2].toLowerCase();
      const ln = m[3] ? Number(m[3]) : 0;
      return { g, seg, ln, lsKey: ln ? `p${g}_l${ln}_` : '', url: global.location.pathname, isStandalone: true, isTrackOnly: (g === 3 && (ln === 3 || ln === 4)) || !ln };
    }
    if (/\/PROSPECT1-REVIEW1\/?/i.test(p)) return { g: 1, seg: 'quest-l1-3', ln: 0, lsKey: 'p1_qt13_', url: global.location.pathname, isStandalone: true, isTrackOnly: true };
    if (/\/(lesson2-prospect|LESSON2PROSPECT1)\/?/i.test(p)) return { g: 1, seg: 'lesson2', ln: 2, lsKey: 'p1_l2_', url: global.location.pathname, isStandalone: true, isTrackOnly: false };
    return null;
  }

  const route = detectRoute();
  let sessionAudioBonus = 0;

  function recordActivity(points) {
    touchStreak();
    if (!route || !route.lsKey || !route.isTrackOnly) return;
    try {
      const add = Math.max(0, Number(points) || 1);
      if (sessionAudioBonus >= 20 && add > 0) return;
      sessionAudioBonus += add;
      const cur = parseInt(localStorage.getItem(route.lsKey + 'stars') || '0', 10) || 0;
      localStorage.setItem(route.lsKey + 'stars', String(cur + add));
      localStorage.setItem(route.lsKey + 'visited', '1');
    } catch (e) {}
  }

  function recordVisit() {
    if (!route) return;
    try {
      touchStreak();
      const titleRaw = (document.title || '').split('|')[0].trim() || (route.ln ? `Lesson ${route.ln}` : route.seg);
      localStorage.setItem(LAST_KEY, JSON.stringify({
        url: route.isStandalone ? `./prospect${route.g}/${route.seg}/` : ('.' + route.url),
        grade: route.g,
        label: route.ln ? `Lesson ${route.ln}` : route.seg.replace(/-/g, ' '),
        title: titleRaw,
        ts: Date.now()
      }));
      if (route.lsKey && route.isTrackOnly) {
        localStorage.setItem(route.lsKey + 'visited', '1');
      }
    } catch (e) {}
  }

  function recordMistake(item) {
    try {
      if (!item || !item.en) return;
      const en = String(item.en).trim();
      if (!en) return;
      const list = JSON.parse(localStorage.getItem(MISTAKE_KEY) || '[]');
      const k = norm(en);
      const idx = list.findIndex(x => norm(x.en) === k);
      if (idx >= 0) {
        list[idx].count = (list[idx].count || 1) + 1;
        list[idx].rightStreak = 0;
        list[idx].ts = Date.now();
        if (item.fa && !list[idx].fa) list[idx].fa = item.fa;
      } else {
        list.unshift({
          en,
          fa: item.fa || '',
          g: item.g || (route ? route.g : 0),
          src: item.src || (route ? (route.ln ? `P${route.g} L${route.ln}` : `P${route.g}`) : 'Quiz'),
          count: 1,
          rightStreak: 0,
          ts: Date.now()
        });
      }
      localStorage.setItem(MISTAKE_KEY, JSON.stringify(list.slice(0, 120)));
    } catch (e) {}
  }

  // ---- Theme Sync with Hub ----
  function syncTheme() {
    try {
      const t = localStorage.getItem(THEME_KEY);
      if (!t) return;
      const el = document.documentElement;
      if (el.hasAttribute('data-theme') && el.getAttribute('data-theme') !== t) {
        el.setAttribute('data-theme', t);
      }
      if (t === 'dark' && el.classList && !el.classList.contains('dark') && (document.querySelector('[class*="dark:"]') || el.hasAttribute('data-theme'))) {
        // Only add Tailwind dark class if app actually uses dark: utilities
        if (document.body && /dark:/.test(document.documentElement.innerHTML.slice(0, 60000))) {
          el.classList.add('dark');
        }
      }
    } catch (e) {}
  }

  // ---- Compact Floating Nav + Speed Pill ----
  function mountFloatingBar() {
    if (!route || document.getElementById('prospect-float-pill')) return;
    const oldBar = document.getElementById('prospect-sync-bar');
    if (oldBar) oldBar.remove();
    const isStandalone = !!route.isStandalone;
    const base = isStandalone ? HUB_URL : '/';
    const gUrl = `${base}prospect${route.g}/`;
    const speed = getSpeed();

    const style = document.createElement('style');
    style.textContent = `
      #prospect-float-pill{position:fixed;bottom:14px;left:14px;z-index:9998;display:inline-flex;align-items:center;gap:5px;padding:5px;border-radius:999px;background:rgba(15,23,42,.88);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 8px 24px rgba(15,23,42,.28);border:1px solid rgba(255,255,255,.16);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Tahoma,sans-serif;max-width:calc(100vw - 28px);}
      #prospect-float-pill a,#prospect-float-pill button{display:inline-flex;align-items:center;gap:4px;padding:6px 10px;border-radius:999px;color:#F8FAFC;font-size:11.5px;font-weight:700;text-decoration:none;border:none;background:transparent;cursor:pointer;white-space:nowrap;transition:background .15s;}
      #prospect-float-pill a:hover,#prospect-float-pill button:hover{background:rgba(255,255,255,.14);}
      #prospect-float-pill .pf-hub{background:#0D9488;color:#fff;}
      #prospect-float-pill .pf-hub:hover{background:#0F766E;}
      #prospect-float-pill .pf-spd{background:rgba(255,255,255,.12);color:#FDE68A;}
      @media print{#prospect-float-pill{display:none!important;}}
      @media (max-width:480px){#prospect-float-pill .pf-lbl{display:none;}#prospect-float-pill a,#prospect-float-pill button{padding:6px 9px;}}
    `;
    document.head.appendChild(style);

    const bar = document.createElement('div');
    bar.id = 'prospect-float-pill';
    bar.innerHTML =
      `<a class="pf-hub" href="${base}" title="Prospect Hub">🏠<span class="pf-lbl"> Hub</span></a>` +
      `<a href="${gUrl}" title="Grade ${route.g + 6}">📚<span class="pf-lbl"> G${route.g + 6}</span></a>` +
      `<button type="button" class="pf-spd" data-prospect-speed-btn title="Audio speed (click to cycle 0.75× / 1× / 1.2×)">🔊 ${fmtSpeed(speed)}</button>`;
    document.body.appendChild(bar);
    bar.querySelector('[data-prospect-speed-btn]').addEventListener('click', () => cycleSpeed());
  }

  // ---- Audio Manifest & Playback ----
  function loadManifest() {
    if (manifestPromise) return manifestPromise;
    manifestPromise = fetch(BASE + 'manifest.json')
      .then(r => (r.ok ? r.json() : {}))
      .then(d => { manifest = d || {}; return manifest; })
      .catch(() => { manifest = {}; return manifest; });
    return manifestPromise;
  }

  function setBtn(btn) {
    try { if (curBtn) curBtn.classList.remove('speaking'); } catch (e) {}
    curBtn = btn || null;
    try { if (curBtn) curBtn.classList.add('speaking'); } catch (e) {}
  }

  function stopAudioOnly() {
    seqTok++;
    try {
      if (curAudio) { curAudio.pause(); curAudio.currentTime = 0; curAudio = null; }
    } catch (e) {}
    setBtn(null);
  }

  function stop() {
    stopAudioOnly();
    try { if (origCancel) origCancel(); } catch (e) {}
  }

  function calcRate(slow, overrideRate) {
    const baseSpd = getSpeed();
    if (slow) return Math.max(0.6, +(baseSpd * 0.78).toFixed(2));
    if (typeof overrideRate === 'number' && overrideRate > 0) {
      if (overrideRate <= 0.78) return Math.max(0.6, +(baseSpd * 0.78).toFixed(2));
      if (overrideRate >= 1.15) return Math.min(1.4, +(baseSpd * 1.15).toFixed(2));
    }
    return baseSpd;
  }

  function fallbackSpeak(txt, slow, onEnd) {
    try {
      if (!origSpeak || !ss || !txt) { if (onEnd) onEnd(); return; }
      const u = new SpeechSynthesisUtterance(String(txt));
      const vs = (ss.getVoices() || []).filter(v => (v.lang || '').toLowerCase().startsWith('en'));
      const best = vs.find(v => /online.*natural|neural/i.test(v.name)) ||
                   vs.find(v => /google us english|samantha/i.test(v.name)) ||
                   vs.find(v => v.lang === 'en-US') || vs[0];
      if (best) { u.voice = best; u.lang = best.lang; } else u.lang = 'en-US';
      u.rate = calcRate(slow);
      u.onend = () => { if (onEnd) onEnd(); };
      u.onerror = () => { if (onEnd) onEnd(); };
      if (ss.paused) ss.resume();
      origSpeak(u);
    } catch (e) { if (onEnd) onEnd(); }
  }

  // Convert bare digit strings 0..100 to English words if manifest holds word form
  const ONES = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
  const TENS = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
  function numToWord(n) {
    if (n < 20) return ONES[n];
    if (n === 100) return 'one hundred';
    const t = Math.floor(n / 10), o = n % 10;
    return o ? TENS[t] + ' ' + ONES[o] : TENS[t];
  }

  function lookup(txt) {
    if (!manifest) return null;
    const raw = String(txt || '').trim();
    const k = norm(raw);
    if (!k) return null;
    if (manifest[k]) return manifest[k];
    if (/^\d{1,3}$/.test(k)) {
      const n = parseInt(k, 10);
      if (n >= 0 && n <= 100) {
        const w = numToWord(n);
        if (manifest[w]) return manifest[w];
      }
    }
    if (raw.includes('/')) {
      const p0 = norm(raw.split('/')[0]);
      if (p0 && manifest[p0]) return manifest[p0];
    }
    return null;
  }

  function playClip(file, rate, myTok, onOk, onErr) {
    try {
      const a = new Audio(BASE + file);
      a.playbackRate = rate;
      curAudio = a;
      let done = false;
      const fin = (err) => {
        if (done) return;
        done = true;
        if (curAudio === a) curAudio = null;
        if (myTok !== seqTok) return;
        if (err) onErr(); else onOk();
      };
      a.onended = () => fin(false);
      a.onerror = () => fin(true);
      const p = a.play();
      if (p && p.catch) p.catch(() => fin(true));
    } catch (e) {
      if (myTok === seqTok) onErr();
    }
  }

  async function play(txt, opts) {
    opts = opts || {};
    stop();
    const myTok = seqTok;
    setBtn(opts.btn);
    recordActivity(1);
    if (!manifest) await loadManifest();
    if (myTok !== seqTok) return false;
    const file = lookup(txt);
    const rate = calcRate(!!opts.slow, opts.rate);
    if (file) {
      playClip(
        file,
        rate,
        myTok,
        () => { setBtn(null); if (opts.onEnd) opts.onEnd(); },
        () => { fallbackSpeak(txt, opts.slow, () => { if (myTok === seqTok) { setBtn(null); if (opts.onEnd) opts.onEnd(); } }); }
      );
      return true;
    }
    fallbackSpeak(txt, opts.slow, () => { if (myTok === seqTok) { setBtn(null); if (opts.onEnd) opts.onEnd(); } });
    return false;
  }

  async function playSeq(items, onStep, onDone, btn) {
    stop();
    const myTok = seqTok;
    setBtn(btn);
    recordActivity(2);
    if (!manifest) await loadManifest();
    const step = (i) => {
      if (myTok !== seqTok) return;
      if (i >= items.length) { setBtn(null); if (onDone) onDone(); return; }
      if (onStep) onStep(i);
      const txt = items[i];
      const file = lookup(txt);
      const rate = calcRate(false);
      const next = () => { if (myTok === seqTok) setTimeout(() => step(i + 1), 220); };
      if (file) {
        playClip(file, rate, myTok, next, () => fallbackSpeak(txt, false, next));
        return;
      }
      fallbackSpeak(txt, false, next);
    };
    step(0);
  }

  function fireEnd(utter) {
    try {
      const ev = { type: 'end', target: utter, utterance: utter };
      if (typeof utter.onend === 'function') utter.onend(ev);
      if (typeof utter.dispatchEvent === 'function' && typeof Event === 'function') {
        try { utter.dispatchEvent(new Event('end')); } catch (e) {}
      }
    } catch (e) {}
  }

  // Intercept window.speechSynthesis.speak() so ALL apps upgrade automatically
  if (ss && origSpeak && origCancel) {
    ss.cancel = function () {
      stopAudioOnly();
      return origCancel();
    };
    ss.speak = function (utter) {
      try {
        const txt = utter && utter.text ? String(utter.text) : '';
        if (!txt) return origSpeak(utter);
        recordActivity(1);
        const slow = !!(utter && typeof utter.rate === 'number' && utter.rate <= 0.78);
        const rate = calcRate(slow, utter && utter.rate);

        if (manifest) {
          const file = lookup(txt);
          if (!file) return origSpeak(utter);
          stopAudioOnly();
          try { origCancel(); } catch (e) {}
          const myTok = seqTok;
          playClip(
            file,
            rate,
            myTok,
            () => fireEnd(utter),
            () => { if (myTok === seqTok) origSpeak(utter); }
          );
          return;
        }

        stopAudioOnly();
        try { origCancel(); } catch (e) {}
        const myTok = seqTok;
        loadManifest().then(() => {
          if (myTok !== seqTok) return;
          const file = lookup(txt);
          if (!file) { origSpeak(utter); return; }
          playClip(
            file,
            rate,
            myTok,
            () => fireEnd(utter),
            () => { if (myTok === seqTok) origSpeak(utter); }
          );
        });
      } catch (e) {
        return origSpeak(utter);
      }
    };
  }

  // Init on DOM ready
  loadManifest();
  const onReady = () => {
    syncTheme();
    recordVisit();
    mountFloatingBar();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onReady);
  else onReady();

  global.StudioAudio = {
    play, playSeq, stop, norm, loadManifest,
    hasClip: (t) => !!lookup(t),
    getSpeed, setSpeed, cycleSpeed, fmtSpeed
  };
  global.StudioProgress = {
    recordMistake, recordActivity, getStreak, touchStreak, getSpeed, setSpeed, cycleSpeed, detectRoute
  };
})(window);
