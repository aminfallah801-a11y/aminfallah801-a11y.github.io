# 📚 Prospect English Hub (Grades 7–9 — Complete Monorepo)

Complete bilingual (English / Persian) **offline-ready PWA** web apps for **ALL 21 lessons** of Iran's *Prospect 1, 2, and 3* English textbooks, featuring **studio neural MP3 audio**, **live student progress tracking**, **6 game arcades**, and a **printable exam worksheet generator**.

**Made by Mohammad Amin Fallah — EFL Teacher, Ardakan**

👉 **Live Portal:** https://aminfallah801-a11y.github.io/

### Key Upgrades
- 🎙️ **Pre-generated Studio Neural Audio (`en-US-AvaNeural`)** — 1,301 MP3 clips hosted in `/audio/` with `manifest.json` and shared `assets/audio-player.js` (automatic `speechSynthesis` interception & fallback across all 21 lessons, 6 arcades, and 6 reviews/games).
- 🗂️ **Unified Monorepo Structure** — `/prospect1/`, `/prospect2/`, `/prospect3/`, `/assets/`, `/audio/`, and `/print-exam/` under one same-origin portal. Legacy standalone repos remain intact for backward compatibility.
- 📊 **Live Student Progress Dashboard** — Shared same-origin `localStorage` stars, learned words, quiz best scores, and per-grade progress bars on the Hub and each Grade Home Page.
- 📲 **Installable PWA** — `manifest.json`, vector app icon, and `sw.js` service worker caching MP3 clips cache-first for offline replay.
- 🖨️ **Teacher Print & Exam Worksheet Generator** — Shuffled 10/15/20-question quizzes with PDF print styling and answer key toggle at [`/print-exam/`](https://aminfallah801-a11y.github.io/print-exam/).

### Grade Home Pages & Tools
- **Prospect 1 (Grade 7 — پایه هفتم):** https://aminfallah801-a11y.github.io/prospect1/
- **Prospect 2 (Grade 8 — پایه هشتم):** https://aminfallah801-a11y.github.io/prospect2/
- **Prospect 3 (Grade 9 — پایه نهم):** https://aminfallah801-a11y.github.io/prospect3/
- **Print & Exam Generator:** https://aminfallah801-a11y.github.io/print-exam/

---

## Structure

```
/
├── index.html          # Main Hub + Progress Dashboard + PWA install
├── manifest.json       # Web App Manifest
├── sw.js               # Service Worker (cache-first MP3, network-first HTML/JS)
├── assets/
│   ├── audio-player.js # window.StudioAudio shared MP3 player
│   └── icon.svg        # PWA vector icon
├── audio/
│   ├── manifest.json   # Normalized phrase -> MP3 filename map (1,301 clips)
│   └── *.mp3           # Pre-generated en-US-AvaNeural audio clips
├── print-exam/         # Teacher Print & Exam Worksheet Generator
├── prospect1/          # Grade 7 Home + lesson1..8 + arcades + reviews
├── prospect2/          # Grade 8 Home + lesson1..7 + arcades + grammar review
└── prospect3/          # Grade 9 Home + lesson1..6 + arcades + grammar review
```
