# 🧠 MindEase — Student Mental Wellness Tracker

> Built for **PromptWars @ Google for Developers** · Challenge: Mental Wellness Tracker

A beautiful, fully offline mental wellness tracker designed specifically for Indian students preparing for **JEE, NEET, CUET, CAT, GATE, UPSC**, and board examinations.

---

## 🌟 Features

| Feature | Description |
|---|---|
| **Daily Check-in** | Track mood, energy, sleep, stress & anxiety with intuitive sliders |
| **Stress Trigger Mapping** | Identify what's causing your stress — syllabus, comparisons, family expectations etc. |
| **Habit Tracker** | Log 9 daily wellness habits (exercise, meditation, hydration etc.) |
| **Private Journal** | Free-write with guided prompts — gratitude, wins, worries, intentions |
| **Visual Insights** | 7-day mood bar chart, trigger analysis, habit completion stats |
| **Personalised Tips** | AI-style suggestions based on your patterns |
| **Box Breathing** | Interactive 4-4-4-4 breathing exercise to reduce anxiety instantly |
| **5-4-3-2-1 Grounding** | Mindfulness technique for overwhelming moments |
| **Crisis Helplines** | iCall, Vandrevala Foundation, SNEHA — always visible |
| **Daily Affirmations** | Curated for competitive exam students |
| **Streak Counter** | Gamified daily check-in motivation |
| **100% Offline** | All data stored in browser localStorage — zero server, zero signup |

---

## 🚀 Quick Start

### Option 1 — Open directly
Just open `index.html` in any modern browser. No setup needed.

### Option 2 — GitHub Pages (Recommended)
1. Fork or clone this repo
2. Go to **Settings → Pages**
3. Source: **Deploy from branch → main → / (root)**
4. Your app will be live at `https://yourusername.github.io/mental-wellness-tracker`

### Option 3 — Local server
```bash
# Python
python -m http.server 8000

# Node.js
npx serve .
```
Then open `http://localhost:8000`

---

## 📁 Project Structure

```
mental-wellness-tracker/
├── index.html              # Dashboard / Home
├── css/
│   └── style.css           # All styles (dark theme, responsive)
├── js/
│   └── app.js              # All logic (localStorage, charts, streak)
├── pages/
│   ├── checkin.html        # Daily check-in form
│   ├── journal.html        # Journal with past entries
│   ├── insights.html       # Visual analytics
│   └── resources.html      # Breathing, helplines, tips
└── README.md
```

---

## 🛠️ Tech Stack

- **Pure HTML5, CSS3, Vanilla JavaScript** — zero dependencies
- **localStorage** — all data stored client-side, fully private
- **Google Fonts** (Sora + DM Serif Display) — via CDN
- **No frameworks, no build tools, no npm** — just open and use

---

## 📱 Responsive

Works on mobile, tablet, and desktop. Mobile nav collapses for clean experience.

---

## 🔒 Privacy

All your data stays in **your browser only**. No accounts, no servers, no tracking. To export or clear data, use browser dev tools (`localStorage`).

---

## 🎯 Challenge Context

This project was built for the **PromptWars** hackathon challenge hosted by **Google for Developers**:

> *"Build a solution that helps students monitor and improve their mental well-being during board exams, competitive entrance tests, and result seasons."*

Students preparing for NEET, JEE, CUET, CAT, GATE, UPSC face stress, anxiety, burnout, and self-doubt. MindEase provides daily tracking, pattern recognition, and immediate coping tools.

---

## 💚 Made with care for every student fighting their battle silently.

**Your mental health > your rank. Always.**
