/* =====================================================================
   StudioAudio — Pre-generated Neural MP3 Player for Prospect English
   Made by Mohammad Amin Fallah — EFL Teacher, Ardakan
   Plays studio-quality Microsoft Neural MP3s (en-US-AvaNeural) hosted
   locally in /audio/, with safe fallback to browser speechSynthesis.
   Also intercepts window.speechSynthesis.speak() so older lessons,
   conversations, and games automatically upgrade to studio neural audio.
   ===================================================================== */
(function (global) {
  'use strict';

  const BASE = 'https://aminfallah801-a11y.github.io/audio/';
  const ss = global.speechSynthesis || null;
  const origSpeak = ss && ss.speak ? ss.speak.bind(ss) : null;
  const origCancel = ss && ss.cancel ? ss.cancel.bind(ss) : null;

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

  function fallbackSpeak(txt, slow, onEnd) {
    try {
      if (!origSpeak || !ss || !txt) { if (onEnd) onEnd(); return; }
      const u = new SpeechSynthesisUtterance(String(txt));
      const vs = (ss.getVoices() || []).filter(v => (v.lang || '').toLowerCase().startsWith('en'));
      const best = vs.find(v => /online.*natural|neural/i.test(v.name)) ||
                   vs.find(v => /google us english|samantha/i.test(v.name)) ||
                   vs.find(v => v.lang === 'en-US') || vs[0];
      if (best) { u.voice = best; u.lang = best.lang; } else u.lang = 'en-US';
      u.rate = slow ? 0.72 : 0.94;
      u.onend = () => { if (onEnd) onEnd(); };
      u.onerror = () => { if (onEnd) onEnd(); };
      if (ss.paused) ss.resume();
      origSpeak(u);
    } catch (e) { if (onEnd) onEnd(); }
  }

  function lookup(txt) {
    if (!manifest) return null;
    const k = norm(txt);
    if (!k) return null;
    if (manifest[k]) return manifest[k];
    // Handle slash variants like "eraser / rubber"
    const raw = String(txt || '');
    if (raw.includes('/')) {
      const p0 = norm(raw.split('/')[0]);
      if (p0 && manifest[p0]) return manifest[p0];
    }
    return null;
  }

  function playClip(file, slow, myTok, onOk, onErr) {
    try {
      const a = new Audio(BASE + file);
      a.playbackRate = slow ? 0.78 : 1.0;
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
    if (!manifest) await loadManifest();
    if (myTok !== seqTok) return false;
    const file = lookup(txt);
    if (file) {
      playClip(
        file,
        !!opts.slow,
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
    if (!manifest) await loadManifest();
    const step = (i) => {
      if (myTok !== seqTok) return;
      if (i >= items.length) { setBtn(null); if (onDone) onDone(); return; }
      if (onStep) onStep(i);
      const txt = items[i];
      const file = lookup(txt);
      const next = () => { if (myTok === seqTok) setTimeout(() => step(i + 1), 220); };
      if (file) {
        playClip(file, false, myTok, next, () => fallbackSpeak(txt, false, next));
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

  // Upgrade any app that calls window.speechSynthesis.speak() directly!
  if (ss && origSpeak && origCancel) {
    ss.cancel = function () {
      stopAudioOnly();
      return origCancel();
    };
    ss.speak = function (utter) {
      try {
        const txt = utter && utter.text ? String(utter.text) : '';
        if (!txt) return origSpeak(utter);
        const slow = !!(utter && typeof utter.rate === 'number' && utter.rate <= 0.8);

        // If manifest is already loaded, check synchronously for zero lag!
        if (manifest) {
          const file = lookup(txt);
          if (!file) return origSpeak(utter);
          stopAudioOnly();
          try { origCancel(); } catch (e) {}
          const myTok = seqTok;
          playClip(
            file,
            slow,
            myTok,
            () => fireEnd(utter),
            () => { if (myTok === seqTok) origSpeak(utter); }
          );
          return;
        }

        // Manifest still loading — await it briefly before speaking
        stopAudioOnly();
        try { origCancel(); } catch (e) {}
        const myTok = seqTok;
        loadManifest().then(() => {
          if (myTok !== seqTok) return;
          const file = lookup(txt);
          if (!file) { origSpeak(utter); return; }
          playClip(
            file,
            slow,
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

  // Preload manifest immediately
  loadManifest();

  global.StudioAudio = { play, playSeq, stop, norm, loadManifest, hasClip: (t) => !!lookup(t) };
})(window);
