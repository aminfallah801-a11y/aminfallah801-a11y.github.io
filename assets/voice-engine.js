/* =====================================================================
   NaturalTTS — Shared Natural Text-to-Speech Engine for Prospect Apps
   Made by Mohammad Amin Fallah — EFL Teacher, Ardakan
   Layers:
     1. Real human-recorded MP3s for single words (Free Dictionary API)
     2. Best ranked Online/Natural/Neural browser voice (speechSynthesis)
     3. Respects saved user prefs from /voice-studio/ (localStorage)
   100% Free • Zero API Key • Safe Offline Fallback
   ===================================================================== */
(function (global) {
  'use strict';

  const PREF_KEY = 'prospect_voice_prefs';
  const audioCache = new Map(); // word -> mp3 url | null
  let currentAudio = null;
  let rankedVoices = [];
  let cachedPrefs = null;

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREF_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { mode: 'auto', voiceName: '', rate: 0.92 };
  }

  function savePrefs(patch) {
    cachedPrefs = Object.assign({}, getPrefs(), patch);
    try { localStorage.setItem(PREF_KEY, JSON.stringify(cachedPrefs)); } catch (e) {}
    return cachedPrefs;
  }

  function getPrefs() {
    if (!cachedPrefs) cachedPrefs = loadPrefs();
    return cachedPrefs;
  }

  function scoreVoice(v) {
    const name = (v.name || '').toLowerCase();
    const lang = (v.lang || '').toLowerCase();
    if (!lang.startsWith('en')) return -1;
    let s = 0;
    if (lang === 'en-us') s += 18;
    else if (lang === 'en-gb') s += 16;
    else s += 10;

    // Tier 1: Modern Neural / Online Natural voices
    if (/online.*natural|natural.*online/.test(name)) s += 120;
    else if (/\bnatural\b|\bneural\b/.test(name)) s += 100;
    if (/ava|andrew|emma|brian|aria|jenny|guy|sonia|ryan|libby/.test(name) && /microsoft|natural|online/.test(name)) s += 25;

    // Tier 2: Google / Apple Enhanced high-quality voices
    if (/google us english|google uk english/.test(name)) s += 85;
    if (/enhanced|premium|compact|siri/.test(name)) s += 60;
    if (/samantha|allison|ava|zoe|karen|daniel|tessa|moira|serena|nicky/.test(name)) s += 42;

    // Penalize older robotic defaults
    if (/microsoft david|microsoft zira|microsoft mark|espeak|festival|desktop/.test(name) && !/natural|online/.test(name)) s -= 20;
    if (v.localService === false) s += 8; // cloud voices are usually higher quality
    return s;
  }

  function refreshVoices() {
    try {
      if (!('speechSynthesis' in window)) return [];
      const all = speechSynthesis.getVoices() || [];
      rankedVoices = all
        .filter(v => (v.lang || '').toLowerCase().startsWith('en'))
        .map(v => ({ voice: v, score: scoreVoice(v) }))
        .sort((a, b) => b.score - a.score)
        .map(x => x.voice);
    } catch (e) { rankedVoices = []; }
    return rankedVoices;
  }

  function pickBestVoice(preferredName) {
    if (!rankedVoices.length) refreshVoices();
    if (!rankedVoices.length) return null;
    if (preferredName) {
      const exact = rankedVoices.find(v => v.name === preferredName);
      if (exact) return exact;
    }
    return rankedVoices[0];
  }

  function stop() {
    try {
      if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
      }
    } catch (e) {}
    try {
      if ('speechSynthesis' in window) speechSynthesis.cancel();
    } catch (e) {}
  }

  function speakBrowser(text, opts) {
    try {
      if (!('speechSynthesis' in window) || !text) return;
      const prefs = getPrefs();
      const u = new SpeechSynthesisUtterance(String(text));
      const v = pickBestVoice((opts && opts.voiceName) || prefs.voiceName);
      if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = 'en-US'; }
      u.rate = (opts && opts.slow) ? 0.72 : (opts && opts.rate) || prefs.rate || 0.92;
      u.pitch = 1.0;
      if (opts && opts.onEnd) { u.onend = opts.onEnd; u.onerror = opts.onEnd; }
      if (speechSynthesis.paused) speechSynthesis.resume();
      speechSynthesis.speak(u);
    } catch (e) {
      if (opts && opts.onEnd) opts.onEnd();
    }
  }

  async function lookupHumanAudio(word) {
    const key = String(word || '').trim().toLowerCase();
    if (!key || !/^[a-z\-]+$/.test(key)) return null;
    if (audioCache.has(key)) return audioCache.get(key);
    try {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 3200) : null;
      const res = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(key), {
        signal: ctrl ? ctrl.signal : undefined
      });
      if (timer) clearTimeout(timer);
      if (!res.ok) { audioCache.set(key, null); return null; }
      const data = await res.json();
      const phonetics = (data[0] && data[0].phonetics) || [];
      // Prefer US English MP3, then UK, then any MP3
      const us = phonetics.find(p => p.audio && /-us\.mp3/i.test(p.audio));
      const uk = phonetics.find(p => p.audio && /-uk\.mp3/i.test(p.audio));
      const any = phonetics.find(p => p.audio && p.audio.length > 4);
      const url = (us && us.audio) || (uk && uk.audio) || (any && any.audio) || null;
      const normalized = url ? (url.startsWith('//') ? 'https:' + url : url) : null;
      audioCache.set(key, normalized);
      return normalized;
    } catch (e) {
      audioCache.set(key, null);
      return null;
    }
  }

  async function speak(text, opts) {
    opts = opts || {};
    const clean = String(text || '').trim();
    if (!clean) return;
    stop();

    const prefs = getPrefs();
    const mode = opts.mode || prefs.mode || 'auto';
    const isSingleWord = /^[A-Za-z\-]+$/.test(clean) && !opts.slow;

    if (isSingleWord && (mode === 'auto' || mode === 'human') && navigator.onLine !== false) {
      try {
        const mp3 = await lookupHumanAudio(clean);
        if (mp3) {
          const a = new Audio(mp3);
          a.playbackRate = 1.0;
          currentAudio = a;
          let fellBack = false;
          const fallback = () => {
            if (fellBack) return;
            fellBack = true;
            if (currentAudio === a) currentAudio = null;
            speakBrowser(clean, opts);
          };
          a.onended = () => { if (currentAudio === a) currentAudio = null; if (opts.onEnd) opts.onEnd(); };
          a.onerror = fallback;
          const p = a.play();
          if (p && p.catch) p.catch(fallback);
          return 'human';
        }
      } catch (e) {}
    }

    speakBrowser(clean, opts);
    return 'neural';
  }

  if ('speechSynthesis' in window) {
    refreshVoices();
    if (typeof speechSynthesis.onvoiceschanged !== 'undefined') {
      speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  global.NaturalTTS = {
    speak,
    speakBrowser,
    lookupHumanAudio,
    stop,
    getRankedVoices: refreshVoices,
    pickBestVoice,
    scoreVoice,
    getPrefs,
    savePrefs
  };
})(window);
