/* =====================================================================
   ProspectHub Core Engine (v3)
   Shared helpers for Hub, Grade Pages, Dictation, Mistakes, Print-Exam
   - Complete 21/21 Progress + Daily Streak + 8 Achievement Badges
   - Bilingual EN / فارسی UI toggle (persisted)
   - Mistakes Deck (spaced practice queue)
   - Export / Import JSON progress backup
   - Shareable Eitaa/WhatsApp text summary + Canvas PNG Report Card
   - Offline Printable QR Code Modal
   Made by Mohammad Amin Fallah — EFL Teacher, Ardakan
   ===================================================================== */
(function (global) {
  'use strict';

  const LANG_KEY = 'prospect_lang';
  const THEME_KEY = 'prospect_hub_theme';
  const LAST_KEY = 'prospect_last_app';
  const MISTAKE_KEY = 'prospect_mistakes';
  const STREAK_KEY = 'prospect_streak';
  const NAME_KEY = 'prospect_student_name';
  const CLASS_KEY = 'prospect_student_class';

  function rNum(k) {
    try { const v = parseInt(localStorage.getItem(k) || '0', 10); return Number.isFinite(v) && v > 0 ? v : 0; } catch (e) { return 0; }
  }
  function rLen(k) {
    try { const a = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(a) ? a.length : 0; } catch (e) { return 0; }
  }

  function showToast(msg) {
    let el = document.getElementById('prospect-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'prospect-toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2400);
  }

  // ---- Bilingual EN / FA ----
  function getLang() {
    try { return localStorage.getItem(LANG_KEY) === 'fa' ? 'fa' : 'en'; } catch (e) { return 'en'; }
  }
  function setLang(lang) {
    const l = lang === 'fa' ? 'fa' : 'en';
    try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
    document.documentElement.setAttribute('lang', l);
    document.body.classList.toggle('fa-mode', l === 'fa');
    document.querySelectorAll('[data-lang-btn]').forEach(b => { b.textContent = l === 'fa' ? 'EN' : 'فا'; });
    try { global.dispatchEvent(new CustomEvent('prospect:lang', { detail: l })); } catch (e) {}
    return l;
  }
  function toggleLang() { return setLang(getLang() === 'fa' ? 'en' : 'fa'); }
  function t(en, fa) { return getLang() === 'fa' ? fa : en; }

  // ---- Theme ----
  function getTheme() {
    try { return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; }
  }
  function setTheme(th) {
    const n = th === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', n);
    try { localStorage.setItem(THEME_KEY, n); } catch (e) {}
    document.querySelectorAll('[data-theme-btn]').forEach(b => { b.textContent = n === 'dark' ? '☀️' : '🌙'; });
    return n;
  }
  function toggleTheme() { return setTheme(getTheme() === 'dark' ? 'light' : 'dark'); }

  // ---- Streak & Last App ----
  function getStreak() {
    try {
      const s = JSON.parse(localStorage.getItem(STREAK_KEY) || '{}');
      return { count: Number(s.count) || 0, best: Number(s.best) || 0, lastDate: s.lastDate || '' };
    } catch (e) { return { count: 0, best: 0, lastDate: '' }; }
  }
  function getLastApp() {
    try {
      const x = JSON.parse(localStorage.getItem(LAST_KEY) || 'null');
      return x && x.url ? x : null;
    } catch (e) { return null; }
  }

  // ---- Full 21/21 Progress ----
  function getLessonProg(meta) {
    if (!meta || !meta.lsKey) return { stars: 0, learned: 0, best: 0, started: false };
    if (meta.lsMode === 'std') {
      const stars = rNum(meta.lsKey + 'stars');
      const learned = rLen(meta.lsKey + 'learned');
      let best = 0;
      try { const bp = JSON.parse(localStorage.getItem(meta.lsKey + 'best_prac') || '{}'); best = Math.max(bp.easy || 0, bp.normal || 0, bp.hard || 0); } catch (e) {}
      return { stars, learned, best, started: stars > 0 || learned > 0 || best > 0 };
    }
    if (meta.lsMode === 'legacy') {
      const stars = rNum(meta.lsKey + 'score');
      const learned = rLen(meta.lsKey + 'learned');
      return { stars, learned, best: 0, started: stars > 0 || learned > 0 };
    }
    // track-only (p3_l3_, p3_l4_)
    const stars = rNum(meta.lsKey + 'stars');
    const visited = localStorage.getItem(meta.lsKey + 'visited') === '1';
    return { stars, learned: 0, best: 0, started: stars > 0 || visited };
  }

  function getArcadeProg(a) {
    const stars = rNum(a.lsKey + 'stars');
    const bestB = rNum(a.lsKey + 'bestB');
    return { stars, bestB, started: stars > 0 || bestB > 0 };
  }

  function getReviewProg(r) {
    const stars = rNum(r.lsKey + 'stars');
    const visited = localStorage.getItem(r.lsKey + 'visited') === '1';
    return { stars, started: stars > 0 || visited };
  }

  function getAllProgress(gradeFilter) {
    const D = global.PROSPECT_DATA || { lessons: [], arcades: [], reviews: [] };
    let stars = 0, arcadeStars = 0, dictStars = 0, started = 0, totalLessons = 0, words = 0;
    const perG = { 1: { started: 0, total: 8, stars: 0, words: 0 }, 2: { started: 0, total: 7, stars: 0, words: 0 }, 3: { started: 0, total: 6, stars: 0, words: 0 } };

    for (const l of D.lessons) {
      const p = getLessonProg(l);
      perG[l.g].stars += p.stars;
      perG[l.g].words += p.learned;
      if (p.started) perG[l.g].started++;
      if (!gradeFilter || l.g === gradeFilter) {
        totalLessons++;
        stars += p.stars;
        words += p.learned;
        if (p.started) started++;
      }
    }
    for (const a of D.arcades) {
      const p = getArcadeProg(a);
      perG[a.g].stars += p.stars;
      if (!gradeFilter || a.g === gradeFilter) {
        stars += p.stars;
        arcadeStars += p.stars;
      }
    }
    for (const r of D.reviews) {
      const p = getReviewProg(r);
      perG[r.g].stars += p.stars;
      if (!gradeFilter || r.g === gradeFilter) {
        stars += p.stars;
      }
    }
    // Dictation & Mistakes stars
    for (const g of [1, 2, 3]) {
      const ds = rNum(`p${g}_dict_stars`);
      perG[g].stars += ds;
      if (!gradeFilter || g === gradeFilter) { dictStars += ds; stars += ds; }
    }
    const streak = getStreak();
    const mistakes = getMistakes();
    const badges = [
      { id: 'first', icon: '🌱', en: 'First Step', fa: 'گام اول', ok: started >= 1 || stars >= 1 },
      { id: 'vocab25', icon: '📖', en: '25 Words', fa: '۲۵ واژه', ok: words >= 25 },
      { id: 'vocab100', icon: '🧠', en: '100 Words', fa: '۱۰۰ واژه', ok: words >= 100 },
      { id: 'star50', icon: '⭐', en: '50 Stars', fa: '۵۰ ستاره', ok: stars >= 50 },
      { id: 'star200', icon: '🏆', en: '200 Stars', fa: '۲۰۰ ستاره', ok: stars >= 200 },
      { id: 'streak3', icon: '🔥', en: '3-Day Streak', fa: '۳ روز پیاپی', ok: streak.best >= 3 || streak.count >= 3 },
      { id: 'arcade', icon: '🎮', en: 'Arcade Player', fa: 'قهرمان بازی', ok: arcadeStars >= 10 },
      { id: 'allg', icon: '🌍', en: 'All 3 Grades', fa: 'هر سه پایه', ok: perG[1].started > 0 && perG[2].started > 0 && perG[3].started > 0 }
    ];
    return { stars, arcadeStars, dictStars, started, totalLessons, words, perG, streak, mistakesCount: mistakes.length, badges };
  }

  // ---- Mistakes Deck ----
  function getMistakes() {
    try {
      const a = JSON.parse(localStorage.getItem(MISTAKE_KEY) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }
  function saveMistakes(list) {
    try { localStorage.setItem(MISTAKE_KEY, JSON.stringify(list.slice(0, 120))); } catch (e) {}
  }
  function addMistake(item) {
    if (!item || !item.en) return;
    const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9'\s\-]/g, ' ').replace(/\s+/g, ' ').trim();
    const list = getMistakes();
    const k = norm(item.en);
    const idx = list.findIndex(x => norm(x.en) === k);
    if (idx >= 0) {
      list[idx].count = (list[idx].count || 1) + 1;
      list[idx].rightStreak = 0;
      list[idx].ts = Date.now();
    } else {
      list.unshift({ en: String(item.en).trim(), fa: item.fa || '', g: item.g || 0, src: item.src || 'Practice', count: 1, rightStreak: 0, ts: Date.now() });
    }
    saveMistakes(list);
  }
  function markMistakeRight(en) {
    const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9'\s\-]/g, ' ').replace(/\s+/g, ' ').trim();
    const list = getMistakes();
    const k = norm(en);
    const idx = list.findIndex(x => norm(x.en) === k);
    if (idx < 0) return false;
    list[idx].rightStreak = (list[idx].rightStreak || 0) + 1;
    const mastered = list[idx].rightStreak >= 2;
    if (mastered) list.splice(idx, 1);
    saveMistakes(list);
    return mastered;
  }
  function removeMistake(en) {
    const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9'\s\-]/g, ' ').replace(/\s+/g, ' ').trim();
    saveMistakes(getMistakes().filter(x => norm(x.en) !== norm(en)));
  }
  function clearMistakes() {
    try { localStorage.removeItem(MISTAKE_KEY); } catch (e) {}
  }

  // ---- Student Name / Class ----
  function getStudent() {
    let name = '', cls = '';
    try {
      name = localStorage.getItem(NAME_KEY) || '';
      cls = localStorage.getItem(CLASS_KEY) || '';
      // Fallback: check lesson student name keys if empty
      if (!name) {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && /_student_name$/.test(k)) { const v = localStorage.getItem(k); if (v) { name = v; break; } }
        }
      }
      if (!cls) {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && /_student_class$/.test(k)) { const v = localStorage.getItem(k); if (v) { cls = v; break; } }
        }
      }
    } catch (e) {}
    return { name, cls };
  }
  function setStudent(name, cls) {
    try {
      localStorage.setItem(NAME_KEY, String(name || '').trim());
      localStorage.setItem(CLASS_KEY, String(cls || '').trim());
    } catch (e) {}
  }

  // ---- Export / Import JSON ----
  function exportProgress() {
    const data = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && /^(p[123]_|prospect_)/.test(k)) data[k] = localStorage.getItem(k);
      }
    } catch (e) {}
    const payload = JSON.stringify({ app: 'prospect-english-hub', version: 3, exportedAt: new Date().toISOString(), data }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prospect-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(t('✅ Backup downloaded!', '✅ فایل پشتیبان ذخیره شد!'));
  }

  function importProgress(file, onDone) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(String(reader.result || '{}'));
        const data = obj && obj.data ? obj.data : obj;
        let restored = 0;
        for (const [k, v] of Object.entries(data)) {
          if (/^(p[123]_|prospect_)/.test(k) && typeof v === 'string') {
            localStorage.setItem(k, v);
            restored++;
          }
        }
        showToast(t(`✅ Restored ${restored} progress entries!`, `✅ ${restored} مورد پیشرفت بازیابی شد!`));
        if (onDone) onDone(restored);
      } catch (e) {
        showToast(t('⚠️ Invalid backup file.', '⚠️ فایل پشتیبان نامعتبر است.'));
      }
    };
    reader.readAsText(file);
  }

  // ---- Share Text Summary (Eitaa / WhatsApp / Telegram) ----
  function buildShareText(gradeFilter) {
    const stu = getStudent();
    const p = getAllProgress(gradeFilter);
    const scope = gradeFilter ? `Prospect ${gradeFilter} (Grade ${gradeFilter + 6})` : 'Prospect 1–3 (Grades 7–9)';
    const unlocked = p.badges.filter(b => b.ok).map(b => b.icon + ' ' + b.en).join(', ');
    return [
      `📚 ${scope} — Student Report`,
      stu.name ? `👤 Student: ${stu.name}${stu.cls ? ' | Class: ' + stu.cls : ''}` : null,
      `⭐ Total Stars: ${p.stars}`,
      `✅ Lessons Started: ${p.started} / ${p.totalLessons}`,
      `📖 Words Learned: ${p.words}`,
      `🎮 Arcade Stars: ${p.arcadeStars} | 🎧 Dictation Stars: ${p.dictStars}`,
      `🔥 Daily Streak: ${p.streak.count} day(s) (Best: ${p.streak.best})`,
      unlocked ? `🏅 Badges: ${unlocked}` : null,
      `📅 ${new Date().toLocaleDateString('en-GB')}`,
      `— Prospect English Hub | Mohammad Amin Fallah (Ardakan)`
    ].filter(Boolean).join('\n');
  }

  function copyShareText(gradeFilter) {
    const txt = buildShareText(gradeFilter);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(
        () => showToast(t('📋 Report copied! Paste in Eitaa / WhatsApp.', '📋 گزارش کپی شد! در ایتا یا واتساپ ارسال کنید.')),
        () => prompt(t('Copy this summary:', 'این خلاصه را کپی کنید:'), txt)
      );
    } else {
      prompt(t('Copy this summary:', 'این خلاصه را کپی کنید:'), txt);
    }
  }

  // ---- Canvas PNG Report Card (1080x1280) ----
  function downloadReportCard(gradeFilter, nameOverride, clsOverride) {
    const stu = getStudent();
    const name = (nameOverride != null ? nameOverride : stu.name) || 'Student';
    const cls = (clsOverride != null ? clsOverride : stu.cls) || '';
    if (nameOverride != null || clsOverride != null) setStudent(name, cls);

    const p = getAllProgress(gradeFilter);
    const W = 1080, H = 1280;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Gradient background
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0F172A');
    bg.addColorStop(0.55, '#134E4A');
    bg.addColorStop(1, '#312E81');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle decorative circles
    ctx.fillStyle = 'rgba(45,212,191,0.12)';
    ctx.beginPath(); ctx.arc(920, 140, 220, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(129,140,248,0.14)';
    ctx.beginPath(); ctx.arc(120, 1140, 240, 0, Math.PI * 2); ctx.fill();

    // Inner white card
    const roundRect = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
    };
    roundRect(64, 72, W - 128, H - 144, 42);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    // Top accent strip
    roundRect(64, 72, W - 128, 220, 42);
    const hdr = ctx.createLinearGradient(64, 72, W - 64, 292);
    hdr.addColorStop(0, '#0D9488');
    hdr.addColorStop(1, '#4F46E5');
    ctx.fillStyle = hdr;
    ctx.fill();
    ctx.fillRect(64, 240, W - 128, 52);

    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.font = 'bold 26px system-ui, Segoe UI, Tahoma, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PROSPECT ENGLISH HUB • PROGRESS REPORT', W / 2, 148);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 54px system-ui, Segoe UI, Tahoma, sans-serif';
    ctx.fillText(name.slice(0, 26), W / 2, 222);
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.font = 'bold 28px system-ui, Segoe UI, Tahoma, sans-serif';
    const sub = [cls ? `Class ${cls}` : null, gradeFilter ? `Prospect ${gradeFilter} (Grade ${gradeFilter + 6})` : 'Grades 7–9', new Date().toLocaleDateString('en-GB')].filter(Boolean).join('  •  ');
    ctx.fillText(sub, W / 2, 270);

    // 4 Metric tiles
    const tiles = [
      ['⭐', String(p.stars), 'Total Stars', '#D97706', '#FEF3C7'],
      ['✅', `${p.started} / ${p.totalLessons}`, 'Lessons Started', '#0D9488', '#CCFBF1'],
      ['📖', String(p.words), 'Words Learned', '#4F46E5', '#EEF2FF'],
      ['🔥', `${p.streak.count}d`, `Streak (Best ${p.streak.best})`, '#E11D48', '#FFE4E6']
    ];
    tiles.forEach((tl, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const x = 114 + col * 438, y = 342 + row * 176;
      roundRect(x, y, 414, 150, 28);
      ctx.fillStyle = tl[4]; ctx.fill();
      ctx.fillStyle = tl[3];
      ctx.font = '900 56px system-ui, Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${tl[0]} ${tl[1]}`, x + 207, y + 82);
      ctx.fillStyle = '#334155';
      ctx.font = 'bold 26px system-ui, Segoe UI, sans-serif';
      ctx.fillText(tl[2], x + 207, y + 124);
    });

    // Grade progress bars
    ctx.textAlign = 'left';
    ctx.fillStyle = '#0F172A';
    ctx.font = '900 30px system-ui, Segoe UI, sans-serif';
    ctx.fillText('Grade Progress', 114, 742);
    const gInfo = [
      [1, 'Prospect 1 (Grade 7)', '#2563EB'],
      [2, 'Prospect 2 (Grade 8)', '#059669'],
      [3, 'Prospect 3 (Grade 9)', '#7C3AED']
    ];
    gInfo.forEach(([gid, label, color], i) => {
      const y = 780 + i * 74;
      const g = p.perG[gid];
      ctx.fillStyle = '#334155';
      ctx.font = 'bold 25px system-ui, Segoe UI, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(label, 114, y + 24);
      ctx.textAlign = 'right';
      ctx.fillText(`${g.started}/${g.total} lessons • ⭐ ${g.stars}`, W - 114, y + 24);
      roundRect(114, y + 36, W - 228, 22, 11);
      ctx.fillStyle = '#E2E8F0'; ctx.fill();
      const fw = Math.max(g.started > 0 ? 22 : 0, Math.round(((W - 228) * g.started) / g.total));
      if (fw > 0) { roundRect(114, y + 36, fw, 22, 11); ctx.fillStyle = color; ctx.fill(); }
    });

    // Badges row
    const earned = p.badges.filter(b => b.ok);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#0F172A';
    ctx.font = '900 28px system-ui, Segoe UI, sans-serif';
    ctx.fillText(`Unlocked Badges (${earned.length}/${p.badges.length})`, W / 2, 1044);
    ctx.font = 'bold 24px system-ui, Segoe UI, sans-serif';
    ctx.fillStyle = '#475569';
    ctx.fillText(earned.length ? earned.map(b => `${b.icon} ${b.en}`).join('   ') : 'Keep studying to unlock your first badge!', W / 2, 1094);

    // Footer credit
    ctx.fillStyle = '#64748B';
    ctx.font = '600 24px system-ui, Segoe UI, Tahoma, sans-serif';
    ctx.fillText('Made by Mohammad Amin Fallah — EFL Teacher, Ardakan', W / 2, 1156);
    ctx.fillStyle = '#0D9488';
    ctx.font = 'bold 22px system-ui, Segoe UI, sans-serif';
    ctx.fillText('aminfallah801-a11y.github.io', W / 2, 1190);

    const a = document.createElement('a');
    a.download = `prospect-report-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'student'}.png`;
    a.href = canvas.toDataURL('image/png');
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast(t('📸 Report Card PNG downloaded!', '📸 کارنامه تصویری ذخیره شد!'));
  }

  // ---- Share Modal (Name/Class + PNG + Eitaa/WhatsApp text) ----
  function openShareModal(gradeFilter) {
    let bd = document.getElementById('prospect-share-modal');
    if (!bd) {
      bd = document.createElement('div');
      bd.id = 'prospect-share-modal';
      bd.className = 'modal-backdrop';
      bd.innerHTML = `
        <div class="modal-box">
          <h3 id="sm-title"></h3>
          <p id="sm-desc"></p>
          <div style="text-align:left;display:grid;gap:8px;margin-bottom:10px;">
            <input id="sm-name" class="search-inp" style="max-width:100%;width:100%;border-radius:12px;" placeholder="Student Name (e.g. Ali Rezaei)">
            <input id="sm-cls" class="search-inp" style="max-width:100%;width:100%;border-radius:12px;" placeholder="Class (e.g. 7-A / 8-2)">
          </div>
          <div class="modal-btns">
            <button type="button" class="pill-btn primary" id="sm-png">📸 Download PNG Card</button>
            <button type="button" class="pill-btn" id="sm-copy">📋 Copy for Eitaa/WhatsApp</button>
            <button type="button" class="pill-btn" id="sm-close">Close</button>
          </div>
        </div>`;
      document.body.appendChild(bd);
      bd.addEventListener('click', e => { if (e.target === bd) bd.classList.remove('open'); });
      bd.querySelector('#sm-close').addEventListener('click', () => bd.classList.remove('open'));
    }
    const stu = getStudent();
    bd.querySelector('#sm-title').textContent = t('📸 Share Student Report Card', '📸 ارسال کارنامه دانش‌آموز');
    bd.querySelector('#sm-desc').textContent = t('Enter your name & class to generate a report card image or copy a text summary for your teacher.', 'نام و کلاس خود را وارد کنید تا کارنامه تصویری بسازید یا متن خلاصه را برای معلم ارسال کنید.');
    bd.querySelector('#sm-name').value = stu.name;
    bd.querySelector('#sm-cls').value = stu.cls;
    bd.querySelector('#sm-png').onclick = () => downloadReportCard(gradeFilter, bd.querySelector('#sm-name').value, bd.querySelector('#sm-cls').value);
    bd.querySelector('#sm-copy').onclick = () => {
      setStudent(bd.querySelector('#sm-name').value, bd.querySelector('#sm-cls').value);
      copyShareText(gradeFilter);
    };
    bd.classList.add('open');
  }

  // ---- Offline Printable QR Code Modal ----
  function openQrModal(url, title, faTitle) {
    if (!global.ProspectQR) { showToast('QR helper not loaded'); return; }
    const absUrl = new URL(url, global.location.href).href;
    let bd = document.getElementById('prospect-qr-modal');
    if (!bd) {
      bd = document.createElement('div');
      bd.id = 'prospect-qr-modal';
      bd.className = 'modal-backdrop';
      bd.innerHTML = `
        <div class="modal-box">
          <h3 id="qr-title"></h3>
          <div class="rtl" id="qr-fa" style="font-size:13px;color:var(--text-muted);font-weight:700;margin-bottom:8px;"></div>
          <div class="qr-stage" id="qr-stage"></div>
          <div id="qr-url" style="font-size:11px;color:var(--text-soft);word-break:break-all;margin-bottom:6px;"></div>
          <div style="font-size:11px;color:var(--text-muted);font-weight:600;">Mohammad Amin Fallah — EFL Teacher, Ardakan</div>
          <div class="modal-btns">
            <button type="button" class="pill-btn primary" id="qr-print">🖨️ Print QR</button>
            <button type="button" class="pill-btn" id="qr-copy">🔗 Copy URL</button>
            <button type="button" class="pill-btn" id="qr-close">Close</button>
          </div>
        </div>`;
      document.body.appendChild(bd);
      bd.addEventListener('click', e => { if (e.target === bd) bd.classList.remove('open'); });
      bd.querySelector('#qr-close').addEventListener('click', () => bd.classList.remove('open'));
    }
    bd.querySelector('#qr-title').textContent = title || 'Scan to Open';
    bd.querySelector('#qr-fa').textContent = faTitle || '';
    bd.querySelector('#qr-stage').innerHTML = global.ProspectQR.toSVG(absUrl, 210);
    bd.querySelector('#qr-url').textContent = absUrl;
    bd.querySelector('#qr-copy').onclick = () => {
      if (navigator.clipboard) navigator.clipboard.writeText(absUrl).catch(() => {});
      showToast(t('🔗 URL copied!', '🔗 لینک کپی شد!'));
    };
    bd.querySelector('#qr-print').onclick = () => {
      const w = window.open('', '_blank', 'width=460,height=560');
      if (!w) { window.print(); return; }
      w.document.write(`<!DOCTYPE html><html><head><title>${title}</title><style>body{font-family:Segoe UI,Tahoma,sans-serif;text-align:center;padding:36px 20px;color:#0F172A;}h2{margin:0 0 6px;font-size:24px;}p{margin:0 0 18px;color:#475569;font-size:16px;direction:rtl;}.box{display:inline-block;padding:18px;border:2px solid #0F172A;border-radius:18px;}.url{margin-top:14px;font-size:12px;color:#334155;word-break:break-all;}.ft{margin-top:18px;font-size:12px;color:#64748B;}</style></head><body><h2>${title}</h2><p>${faTitle || ''}</p><div class="box">${global.ProspectQR.toSVG(absUrl, 260)}</div><div class="url">${absUrl}</div><div class="ft">Made by Mohammad Amin Fallah — EFL Teacher, Ardakan</div><script>setTimeout(()=>window.print(),250);</script></body></html>`);
      w.document.close();
    };
    bd.classList.add('open');
  }

  // ---- Render Progress Ring SVG helper ----
  function renderRing(svgEl, pct) {
    if (!svgEl) return;
    const r = 46;
    const c = 2 * Math.PI * r;
    svgEl.setAttribute('stroke-dasharray', String(c.toFixed(1)));
    svgEl.setAttribute('stroke-dashoffset', String((c * (1 - Math.max(0, Math.min(100, pct)) / 100)).toFixed(1)));
  }

  global.ProspectHub = {
    getLang, setLang, toggleLang, t,
    getTheme, setTheme, toggleTheme,
    getStreak, getLastApp,
    getLessonProg, getArcadeProg, getReviewProg, getAllProgress,
    getMistakes, addMistake, markMistakeRight, removeMistake, clearMistakes,
    getStudent, setStudent,
    exportProgress, importProgress,
    buildShareText, copyShareText, downloadReportCard,
    openShareModal, openQrModal,
    showToast, renderRing
  };
})(window);
