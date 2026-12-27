/* =====================================================================
   Lesson Studio v6 — Unified Companion Engine for All 21 Lessons
   Mounts a non-destructive Lesson Ribbon (Goals, Grammar, Trap, Culture,
   Interactive Role-Play, Sentence Builder, 3-Q Exit Ticket, Prev/Next Nav)
   plus bottom progression bar, XP rewards, audio playback & handout print.
   Made by Mohammad Amin Fallah — EFL Teacher, Ardakan
   ===================================================================== */
(function (global) {
  'use strict';

  const DATA = global.LESSON_STUDIO;
  if (!DATA) return;

  const p = (global.location && global.location.pathname) || '';
  const m = p.match(/\/prospect([123])\/lesson([1-8])\/?/i);
  if (!m) return;

  const G = Number(m[1]);
  const N = Number(m[2]);
  const KEY_ID = `p${G}_l${N}`;
  const item = DATA[KEY_ID];
  if (!item) return;

  const MAX_LESSONS = { 1: 8, 2: 7, 3: 6 };
  const prevUrl = N > 1 ? `../lesson${N - 1}/` : '';
  const nextUrl = N < MAX_LESSONS[G] ? `../lesson${N + 1}/` : '';
  const arcadeUrl = `../vocab-arcade/`;
  const gbUrl = `../../grammar-basics/`;

  const XP_KEY = 'prospect_bonus_xp';
  const DONE_KEY = `${KEY_ID}_exit_done`;
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim();

  function say(txt, btn) {
    try { if (global.StudioAudio) global.StudioAudio.play(txt, { btn }); } catch (e) {}
  }

  function addXP(amt, el) {
    try {
      const cur = parseInt(localStorage.getItem(XP_KEY) || '0', 10) || 0;
      localStorage.setItem(XP_KEY, String(cur + amt));
      if (global.StudioProgress && global.StudioProgress.touchStreak) global.StudioProgress.touchStreak();
    } catch (e) {}
    try {
      const pop = document.createElement('div');
      pop.className = 'ls-xp-pop';
      pop.textContent = `+${amt} XP`;
      const r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : { left: global.innerWidth / 2, top: 120, width: 0 };
      pop.style.left = Math.max(16, Math.min(global.innerWidth - 90, r.left + r.width / 2 - 24)) + 'px';
      pop.style.top = Math.max(20, r.top) + 'px';
      document.body.appendChild(pop);
      setTimeout(() => pop.remove(), 980);
    } catch (e) {}
  }

  function chime(ok) {
    try {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC(), osc = ctx.createOscillator(), g = ctx.createGain();
      osc.connect(g); g.connect(ctx.destination);
      osc.type = ok ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(ok ? 523.25 : 230, ctx.currentTime);
      if (ok) osc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.14);
      g.gain.setValueAtTime(0.08, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.24);
      osc.start(); osc.stop(ctx.currentTime + 0.25);
    } catch (e) {}
  }

  function logMistake(en, fa) {
    try {
      if (global.StudioProgress && global.StudioProgress.recordMistake) {
        global.StudioProgress.recordMistake({ en, fa, g: G, src: `P${G} L${N} Studio` });
      }
    } catch (e) {}
  }

  function mount() {
    if (document.getElementById('ls-shell')) return;
    const isDone = (() => { try { return localStorage.getItem(DONE_KEY) === '1'; } catch (e) { return false; } })();

    const shell = document.createElement('section');
    shell.id = 'ls-shell';
    shell.setAttribute('aria-label', 'Unified Lesson Studio');
    shell.style.setProperty('--ls-accent', item.accent || '#0D9488');

    const scrambled = shuffle(item.scramble.words);
    let picked = [];
    let exitIdx = 0, exitRight = 0, exitLocked = false;

    shell.innerHTML = `
      <div class="ls-card">
        <div class="ls-bar">
          <div class="ls-brand">
            <span class="ls-grade-pill">P${G} • L${N}</span>
            <span class="ls-theme-txt">✨ ${esc(item.theme)}</span>
          </div>
          <div class="ls-nav-grp">
            <a class="ls-mini-link ${prevUrl ? '' : 'dis'}" href="${prevUrl || '#'}">← Prev</a>
            <a class="ls-mini-link ${nextUrl ? '' : 'dis'}" href="${nextUrl || '#'}">Next →</a>
            <a class="ls-mini-link" href="${gbUrl}">📐 Grammar</a>
            <button type="button" class="ls-mini-btn" id="ls-print-btn" title="Print Lesson Handout">🖨️ Handout</button>
          </div>
        </div>

        <div class="ls-tabs" role="tablist">
          <button type="button" class="ls-tab" data-lstab="brief">🎯 Goals &amp; Grammar</button>
          <button type="button" class="ls-tab" data-lstab="trap">⚠️ Trap &amp; Culture</button>
          <button type="button" class="ls-tab" data-lstab="play">🗣️ Role-Play &amp; Builder</button>
          <button type="button" class="ls-tab ${isDone ? 'done-tab' : ''}" data-lstab="exit" id="ls-exit-tab">${isDone ? '✅ Exit Ticket Done' : '⚡ Exit Ticket (+15 XP)'}</button>
        </div>

        <!-- Panel 1: Goals & Grammar -->
        <div class="ls-body" id="ls-pane-brief">
          <div class="ls-grid-2">
            <div class="ls-box">
              <h4>🎯 Learning Goals</h4>
              <ul class="ls-goal-list">
                ${item.goals.map(g => `<li><span>✓</span><div><div>${esc(g[0])}</div><div class="ls-rtl" style="font-size:11.5px;color:var(--ls-muted);">${esc(g[1])}</div></div></li>`).join('')}
              </ul>
            </div>
            <div class="ls-box">
              <h4>📐 ${esc(item.grammar.title)}</h4>
              <div class="ls-formula">${esc(item.grammar.formula)}</div>
              <p style="font-size:12.5px;margin:4px 0;">${esc(item.grammar.tipEn)}</p>
              <p class="ls-rtl" style="font-size:12px;color:var(--ls-muted);margin:4px 0;">${esc(item.grammar.tipFa)}</p>
              <div class="ls-btn-row">
                <button type="button" class="ls-mini-btn" id="ls-gram-say">🔊 Hear Pattern</button>
                <a class="ls-mini-link" href="${gbUrl}">Full Grammar Lab →</a>
              </div>
            </div>
          </div>
        </div>

        <!-- Panel 2: Common Trap & Culture -->
        <div class="ls-body" id="ls-pane-trap">
          <div class="ls-grid-2">
            <div class="ls-box">
              <h4>⚠️ Common Mistake Trap</h4>
              <div class="ls-trap-row">
                <div class="ls-wrong">✗ ${esc(item.trap.wrong)}</div>
                <div class="ls-right">✓ ${esc(item.trap.right)}</div>
              </div>
              <p style="font-size:12.5px;margin:6px 0 3px;">${esc(item.trap.whyEn)}</p>
              <p class="ls-rtl" style="font-size:12px;color:var(--ls-muted);margin:0;">${esc(item.trap.whyFa)}</p>
              <div class="ls-btn-row"><button type="button" class="ls-mini-btn" id="ls-trap-say">🔊 Hear Right Form</button></div>
            </div>
            <div class="ls-box">
              <h4>🌍 Culture &amp; Real-Life Tip: ${esc(item.culture.title)}</h4>
              <p style="font-size:12.5px;margin:4px 0;">${esc(item.culture.en)}</p>
              <p class="ls-rtl" style="font-size:12px;color:var(--ls-muted);margin:6px 0 0;">${esc(item.culture.fa)}</p>
            </div>
          </div>
        </div>

        <!-- Panel 3: Role-Play & Sentence Builder -->
        <div class="ls-body" id="ls-pane-play">
          <div class="ls-grid-2">
            <div class="ls-box">
              <h4>🗣️ Mini Role-Play (${esc(item.roleplay.speaker)})</h4>
              <div style="font-size:13.5px;font-weight:800;margin-bottom:2px;">“${esc(item.roleplay.prompt)}”</div>
              <div class="ls-rtl" style="font-size:11.5px;color:var(--ls-muted);margin-bottom:6px;">${esc(item.roleplay.promptFa)}</div>
              <button type="button" class="ls-mini-btn" id="ls-rp-say">🔊 Listen to ${esc(item.roleplay.speaker)}</button>
              <div id="ls-rp-opts">
                ${item.roleplay.options.map((o, i) => `<button type="button" class="ls-choice" data-rpi="${i}">${esc(o.text)}</button>`).join('')}
              </div>
              <div class="ls-fb" id="ls-rp-fb"></div>
            </div>
            <div class="ls-box">
              <h4>🧩 Sentence Builder</h4>
              <div class="ls-rtl" style="font-size:12px;color:var(--ls-muted);margin-bottom:4px;">${esc(item.scramble.fa)}</div>
              <div class="ls-tray" id="ls-tray"></div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;" id="ls-bank"></div>
              <div class="ls-btn-row">
                <button type="button" class="ls-mini-btn" id="ls-scr-check">✓ Check</button>
                <button type="button" class="ls-mini-btn" id="ls-scr-clear">↺ Reset</button>
                <button type="button" class="ls-mini-btn" id="ls-scr-say">🔊 Hint</button>
              </div>
              <div class="ls-fb" id="ls-scr-fb"></div>
            </div>
          </div>
        </div>

        <!-- Panel 4: 3-Question Exit Ticket -->
        <div class="ls-body" id="ls-pane-exit">
          <div class="ls-box" id="ls-exit-box"></div>
        </div>
      </div>
    `;

    // Smart placement: right after sticky header / nav, before main content
    const mainEl = document.querySelector('main');
    if (mainEl && mainEl.parentNode) mainEl.parentNode.insertBefore(shell, mainEl);
    else {
      const hdr = document.querySelector('header');
      if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(shell, hdr.nextSibling);
      else document.body.insertBefore(shell, document.body.firstChild);
    }

    // Bottom progression bar above footer
    const fnav = document.createElement('nav');
    fnav.id = 'ls-footer-nav';
    fnav.style.setProperty('--ls-accent', item.accent || '#0D9488');
    fnav.innerHTML = `
      <div class="ls-fnav-card">
        <a class="ls-fnav-btn ${prevUrl ? '' : 'dis'}" href="${prevUrl || '../'}" style="${prevUrl ? '' : 'opacity:.45;'}">← ${prevUrl ? 'Lesson ' + (N - 1) : 'Grade Home'}</a>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <a class="ls-fnav-btn" href="${arcadeUrl}">🎮 Grade Arcade</a>
          <a class="ls-fnav-btn" href="${gbUrl}">📐 Grammar Basics</a>
        </div>
        <a class="ls-fnav-btn primary" href="${nextUrl || arcadeUrl}">${nextUrl ? 'Next: Lesson ' + (N + 1) + ' →' : 'Play Arcade →'}</a>
      </div>`;
    const foot = document.querySelector('footer');
    if (foot && foot.parentNode) foot.parentNode.insertBefore(fnav, foot);
    else document.body.appendChild(fnav);

    // Tab toggle (clicking active tab collapses it cleanly!)
    let activeTab = null;
    shell.querySelectorAll('.ls-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.lstab;
        if (activeTab === k) {
          activeTab = null;
          shell.querySelectorAll('.ls-tab').forEach(x => x.classList.remove('active'));
          shell.querySelectorAll('.ls-body').forEach(x => x.classList.remove('open'));
          return;
        }
        activeTab = k;
        shell.querySelectorAll('.ls-tab').forEach(x => x.classList.toggle('active', x === btn));
        shell.querySelectorAll('.ls-body').forEach(x => x.classList.toggle('open', x.id === 'ls-pane-' + k));
        if (k === 'exit') renderExit();
      });
    });

    // Audio buttons
    shell.querySelector('#ls-gram-say').onclick = e => {
      const part = item.grammar.formula.split('→').pop().split('|')[0].trim();
      say(part, e.currentTarget);
    };
    shell.querySelector('#ls-trap-say').onclick = e => say(item.trap.right.split('/')[0].trim(), e.currentTarget);
    shell.querySelector('#ls-rp-say').onclick = e => say(item.roleplay.prompt, e.currentTarget);

    // Role-play handler
    shell.querySelector('#ls-rp-opts').addEventListener('click', e => {
      const b = e.target.closest('[data-rpi]'); if (!b) return;
      const opt = item.roleplay.options[Number(b.dataset.rpi)];
      const fb = shell.querySelector('#ls-rp-fb');
      shell.querySelectorAll('#ls-rp-opts .ls-choice').forEach(x => x.classList.remove('ok', 'bad'));
      if (opt.ok) {
        b.classList.add('ok'); fb.className = 'ls-fb ok'; fb.textContent = '✅ ' + opt.reply;
        chime(true); addXP(5, b); say(opt.text);
      } else {
        b.classList.add('bad'); fb.className = 'ls-fb bad'; fb.textContent = '💡 ' + opt.reply;
        chime(false);
      }
    });

    // Sentence builder handler
    const renderScr = () => {
      shell.querySelector('#ls-tray').innerHTML = picked.length
        ? picked.map((idx, pos) => `<button type="button" class="ls-tile in" data-pos="${pos}">${esc(scrambled[idx])}</button>`).join('')
        : `<span style="font-size:12px;color:var(--ls-muted);">Tap words below in order…</span>`;
      shell.querySelector('#ls-bank').innerHTML = scrambled.map((w, idx) => `<button type="button" class="ls-tile ${picked.includes(idx) ? 'used' : ''}" data-wi="${idx}">${esc(w)}</button>`).join('');
    };
    renderScr();
    shell.querySelector('#ls-bank').addEventListener('click', e => {
      const b = e.target.closest('[data-wi]'); if (!b) return;
      picked.push(Number(b.dataset.wi)); renderScr();
    });
    shell.querySelector('#ls-tray').addEventListener('click', e => {
      const b = e.target.closest('[data-pos]'); if (!b) return;
      picked.splice(Number(b.dataset.pos), 1); renderScr();
    });
    shell.querySelector('#ls-scr-clear').onclick = () => { picked = []; shell.querySelector('#ls-scr-fb').className = 'ls-fb'; renderScr(); };
    shell.querySelector('#ls-scr-say').onclick = e => say(item.scramble.answer, e.currentTarget);
    shell.querySelector('#ls-scr-check').onclick = e => {
      const built = picked.map(i => scrambled[i]).join(' ');
      const fb = shell.querySelector('#ls-scr-fb');
      if (norm(built) === norm(item.scramble.answer)) {
        fb.className = 'ls-fb ok'; fb.textContent = `🎉 Correct! "${item.scramble.answer}" (+5 XP)`;
        chime(true); addXP(5, e.currentTarget); say(item.scramble.answer);
      } else {
        fb.className = 'ls-fb bad'; fb.textContent = `Not quite — try again!`;
        chime(false);
      }
    };

    // Exit ticket renderer
    function renderExit() {
      const box = shell.querySelector('#ls-exit-box');
      if (exitIdx >= item.exit.length) {
        const perfect = exitRight === item.exit.length;
        try { localStorage.setItem(DONE_KEY, '1'); } catch (e) {}
        const tab = shell.querySelector('#ls-exit-tab');
        tab.textContent = '✅ Exit Ticket Done'; tab.classList.add('done-tab');
        box.innerHTML = `<div style="text-align:center;padding:8px;">
          <div style="font-size:20px;font-weight:900;margin-bottom:4px;">${perfect ? '🏆 3/3 Perfect Mastery!' : `👏 Score: ${exitRight} / ${item.exit.length}`}</div>
          <div style="font-size:13px;color:var(--ls-muted);margin-bottom:10px;">${perfect ? 'You mastered this lesson’s function, grammar, and trap!' : 'Review the Trap & Culture tab or retry any missed item.'}</div>
          <button type="button" class="ls-mini-btn" id="ls-exit-retry">🔄 Retry Exit Ticket</button>
          ${nextUrl ? `<a class="ls-fnav-btn primary" style="margin-left:8px;" href="${nextUrl}">Next: Lesson ${N + 1} →</a>` : ''}
        </div>`;
        if (perfect) addXP(15, box);
        box.querySelector('#ls-exit-retry').onclick = () => { exitIdx = 0; exitRight = 0; renderExit(); };
        return;
      }
      exitLocked = false;
      const q = item.exit[exitIdx];
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="font-size:13px;">⚡ Exit Ticket (${exitIdx + 1} / ${item.exit.length})</strong>
          <span style="font-size:12px;font-weight:800;color:var(--ls-ok);">Score: ${exitRight}</span>
        </div>
        <div style="font-size:15px;font-weight:800;margin-bottom:6px;">${esc(q.q)}</div>
        <div id="ls-eq-opts">${q.opts.map(o => `<button type="button" class="ls-choice" data-a="${esc(o)}">${esc(o)}</button>`).join('')}</div>
        <div class="ls-fb" id="ls-eq-fb"></div>
        <div class="ls-btn-row"><button type="button" class="ls-mini-btn" id="ls-eq-next" style="display:none;">Next →</button></div>`;
      box.querySelector('#ls-eq-opts').addEventListener('click', e => {
        const b = e.target.closest('.ls-choice'); if (!b || exitLocked) return;
        exitLocked = true;
        const fb = box.querySelector('#ls-eq-fb');
        if (b.dataset.a === q.ans) {
          exitRight++; b.classList.add('ok');
          fb.className = 'ls-fb ok'; fb.textContent = '✅ ' + q.why;
          chime(true); say('Correct!');
        } else {
          b.classList.add('bad');
          fb.className = 'ls-fb bad'; fb.textContent = `❌ Answer: ${q.ans} — ${q.why}`;
          chime(false); logMistake(q.q.replace('___', q.ans), q.why);
        }
        box.querySelector('#ls-eq-next').style.display = 'inline-flex';
      });
      box.querySelector('#ls-eq-next').onclick = () => { exitIdx++; renderExit(); };
    }

    // Printable 1-page lesson handout
    shell.querySelector('#ls-print-btn').onclick = () => {
      const w = window.open('', '_blank', 'width=760,height=900');
      if (!w) { window.print(); return; }
      w.document.write(`<!DOCTYPE html><html><head><title>Prospect ${G} Lesson ${N} Handout</title><style>body{font-family:Segoe UI,Tahoma,sans-serif;padding:24px;color:#0F172A;line-height:1.55;}h1{margin:0 0 4px;font-size:22px;}h3{margin:14px 0 5px;font-size:14px;border-bottom:1px solid #CBD5E1;padding-bottom:3px;}.rtl{direction:rtl;text-align:right;}.box{border:1px solid #CBD5E1;border-radius:10px;padding:10px 14px;margin-top:8px;background:#F8FAFC;}.ft{margin-top:18px;font-size:11px;color:#64748B;text-align:center;}</style></head><body><h1>Prospect ${G} (Grade ${G + 6}) — Lesson ${N}: ${esc(item.theme)}</h1><div style="font-size:12px;color:#475569;">Study Handout • Made by Mohammad Amin Fallah — EFL Teacher, Ardakan</div><h3>🎯 Learning Goals</h3><ul>${item.goals.map(g => `<li>${esc(g[0])} — <span class="rtl">${esc(g[1])}</span></li>`).join('')}</ul><h3>📐 Grammar Spotlight: ${esc(item.grammar.title)}</h3><div class="box"><strong>${esc(item.grammar.formula)}</strong><br>${esc(item.grammar.tipEn)}<div class="rtl">${esc(item.grammar.tipFa)}</div></div><h3>⚠️ Common Mistake Trap</h3><div class="box"><span style="color:#E11D48;">✗ ${esc(item.trap.wrong)}</span> &nbsp; → &nbsp; <strong style="color:#059669;">✓ ${esc(item.trap.right)}</strong><br>${esc(item.trap.whyEn)}<div class="rtl">${esc(item.trap.whyFa)}</div></div><h3>🌍 Culture &amp; Real-Life Tip</h3><div class="box"><strong>${esc(item.culture.title)}</strong>: ${esc(item.culture.en)}<div class="rtl">${esc(item.culture.fa)}</div></div><h3>⚡ Practice Check</h3><ol>${item.exit.map(q => `<li>${esc(q.q)} (${q.opts.map(esc).join(' / ')})</li>`).join('')}</ol><div class="ft">aminfallah801-a11y.github.io/prospect${G}/lesson${N}/</div><script>setTimeout(()=>window.print(),250);</script></body></html>`);
      w.document.close();
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(window);
