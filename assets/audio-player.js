/* =====================================================================
   StudioAudio — Pre-generated Neural MP3 Player for Prospect English
   Made by Mohammad Amin Fallah — EFL Teacher, Ardakan
   Plays studio-quality Microsoft Neural MP3s (en-US-AvaNeural) hosted
   locally in /audio/, with safe fallback to window.speechSynthesis.
   ===================================================================== */
(function (global) {
  'use strict';

  const BASE = 'https://aminfallah801-a11y.github.io/audio/';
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

  function stop() {
    seqTok++;
    try {
      if (curAudio) { curAudio.pause(); curAudio.currentTime = 0; curAudio = null; }
    } catch (e) {}
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
    setBtn(null);
  }

  function fallbackSpeak(txt, slow, onEnd) {
    try {
      if (!('speechSynthesis' in window) || !txt) { if (onEnd) onEnd(); return; }
      const u = new SpeechSynthesisUtterance(String(txt));
      const vs = (speechSynthesis.getVoices() || []).filter(v => (v.lang || '').toLowerCase().startsWith('en'));
      const best = vs.find(v => /online.*natural|neural/i.test(v.name)) ||
                   vs.find(v => /google us english|samantha/i.test(v.name)) ||
                   vs.find(v => v.lang === 'en-US') || vs[0];
      if (best) { u.voice = best; u.lang = best.lang; } else u.lang = 'en-US';
      u.rate = slow ? 0.72 : 0.94;
      u.onend = () => { if (onEnd) onEnd(); };
      u.onerror = () => { if (onEnd) onEnd(); };
      if (speechSynthesis.paused) speechSynthesis.resume();
      speechSynthesis.speak(u);
    } catch (e) { if (onEnd) onEnd(); }
  }

  function lookup(txt) {
    if (!manifest) return null;
    const k = norm(txt);
    return manifest[k] || null;
  }

  async function play(txt, opts) {
    opts = opts || {};
    stop();
    const myTok = seqTok;
    setBtn(opts.btn);
    if (!manifest) await loadManifest();
    if (myTok !== seqTok) return;
    const file = lookup(txt);
    if (file) {
      try {
        const a = new Audio(BASE + file);
        a.playbackRate = opts.slow ? 0.76 : 1.0;
        curAudio = a;
        let done = false;
        const finish = (err) => {
          if (done) return;
          done = true;
          if (curAudio === a) curAudio = null;
          if (myTok !== seqTok) return;
          if (err) fallbackSpeak(txt, opts.slow, () => { setBtn(null); if (opts.onEnd) opts.onEnd(); });
          else { setBtn(null); if (opts.onEnd) opts.onEnd(); }
        };
        a.onended = () => finish(false);
        a.onerror = () => finish(true);
        const p = a.play();
        if (p && p.catch) p.catch(() => finish(true));
        return true;
      } catch (e) {}
    }
    fallbackSpeak(txt, opts.slow, () => { if (myTok === seqTok) { setBtn(null); if (opts.onEnd) opts.onEnd(); } });
    return false;
  }

  async function playSeq(items, onStep, onDone, btn) {
    stop();
    const myTok = seqTok;
    setBtn(btn);
    if (!manifest) await loadManifest();
    const step = (i) => {
      if (myTok !== seqTok) return;
      if (i >= items.length) { setBtn(null); if (onDone) onDone(); return; }
      if (onStep) onStep(i);
      const txt = items[i];
      const file = lookup(txt);
      const next = () => { if (myTok === seqTok) setTimeout(() => step(i + 1), 220); };
      if (file) {
        try {
          const a = new Audio(BASE + file);
          curAudio = a;
          let fb = false;
          a.onended = () => { if (curAudio === a) curAudio = null; next(); };
          a.onerror = () => { if (fb) return; fb = true; fallbackSpeak(txt, false, next); };
          const p = a.play();
          if (p && p.catch) p.catch(() => { if (fb) return; fb = true; fallbackSpeak(txt, false, next); });
          return;
        } catch (e) {}
      }
      fallbackSpeak(txt, false, next);
    };
    step(0);
  }

  // Preload manifest silently
  loadManifest();

  global.StudioAudio = { play, playSeq, stop, norm, loadManifest, hasClip: (t) => !!lookup(t) };
})(window);
