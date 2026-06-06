// ===== DATA HELPERS =====
function getEntries() {
  return JSON.parse(localStorage.getItem('mindease_entries') || '[]');
}
function saveEntries(entries) {
  localStorage.setItem('mindease_entries', JSON.stringify(entries));
}
function getTodayKey() {
  return new Date().toISOString().split('T')[0];
}
function getTodayEntry() {
  return getEntries().find(e => e.date === getTodayKey()) || null;
}
function saveEntry(entry) {
  const entries = getEntries().filter(e => e.date !== entry.date);
  entries.push(entry);
  saveEntries(entries);
  updateStreak();
}

// ===== STREAK =====
function updateStreak() {
  const entries = getEntries().sort((a,b)=>b.date.localeCompare(a.date));
  let streak = 0;
  const today = getTodayKey();
  const d = new Date();
  for (let i = 0; i < 60; i++) {
    const key = new Date(d.getTime() - i*86400000).toISOString().split('T')[0];
    if (entries.find(e => e.date === key)) streak++;
    else if (i > 0) break;
  }
  localStorage.setItem('mindease_streak', streak);
  return streak;
}
function getStreak() {
  return parseInt(localStorage.getItem('mindease_streak') || '0');
}

// ===== MOOD MAP =====
const MOODS = {
  awful:  { emoji: '😞', color: '#ef4444', label: 'Awful' },
  low:    { emoji: '😕', color: '#fb923c', label: 'Low' },
  okay:   { emoji: '😐', color: '#facc15', label: 'Okay' },
  good:   { emoji: '🙂', color: '#6ee7b7', label: 'Good' },
  great:  { emoji: '😄', color: '#34d399', label: 'Great' }
};
const MOOD_KEYS = ['awful','low','okay','good','great'];

// ===== WEEK STRIP =====
function renderWeekStrip() {
  const strip = document.getElementById('week-strip');
  if (!strip) return;
  const entries = getEntries();
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  strip.innerHTML = '';
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    const entry = entries.find(e => e.date === key);
    const cell = document.createElement('div');
    cell.className = 'day-cell' + (i === 0 ? ' today' : '');
    const dot = document.createElement('div');
    dot.className = 'd-dot' + (entry ? ' filled' : '');
    if (entry && MOODS[entry.mood]) dot.style.background = MOODS[entry.mood].color;
    cell.innerHTML = `<span class="d-name">${days[d.getDay()]}</span>`;
    cell.appendChild(dot);
    strip.appendChild(cell);
  }
}

// ===== DASHBOARD STATS =====
function loadDashboardStats() {
  const streak = getStreak();
  const streakEl = document.getElementById('streak-display');
  if (streakEl) streakEl.textContent = streak + ' day' + (streak !== 1 ? 's' : '');

  const entry = getTodayEntry();
  const emojiEl = document.getElementById('mood-emoji');
  const labelEl = document.getElementById('mood-label');
  const stressEl = document.getElementById('dash-stress');
  const sleepEl = document.getElementById('dash-sleep');
  const energyEl = document.getElementById('dash-energy');

  if (entry) {
    if (emojiEl) emojiEl.textContent = MOODS[entry.mood]?.emoji || '😐';
    if (labelEl) labelEl.textContent = MOODS[entry.mood]?.label || entry.mood;
    if (stressEl) stressEl.textContent = entry.stress + '/10';
    if (sleepEl) sleepEl.textContent = entry.sleep + 'h';
    if (energyEl) energyEl.textContent = entry.energy + '/10';
  }
}

// ===== DAILY QUOTES =====
const QUOTES = [
  { text: "You don't have to be perfect to be worthy.", author: "— A reminder for every student" },
  { text: "Your rank does not define your worth. Your character does.", author: "— MindEase" },
  { text: "Rest is not giving up. Rest is preparing to rise.", author: "— Unknown" },
  { text: "One day at a time. One breath at a time.", author: "— Mindfulness principle" },
  { text: "The brain is a muscle. Recovery is part of training.", author: "— Neuroscience wisdom" },
  { text: "Comparison is the thief of joy. Run your own race.", author: "— Theodore Roosevelt" },
  { text: "Progress, not perfection.", author: "— Every wise mentor" },
  { text: "Be kind to your future self. Sleep. Eat. Breathe.", author: "— MindEase" },
  { text: "Your mental health is your greatest competitive advantage.", author: "— MindEase" },
  { text: "Hard seasons don't last. Hard people do.", author: "— Unknown" }
];
function showDailyQuote() {
  const idx = new Date().getDate() % QUOTES.length;
  const q = QUOTES[idx];
  const qEl = document.getElementById('daily-quote');
  const aEl = document.getElementById('quote-author');
  if (qEl) qEl.textContent = q.text;
  if (aEl) aEl.textContent = q.author;
}

// ===== TOAST =====
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast'; t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ===== CHECKIN PAGE =====
function initCheckin() {
  const entry = getTodayEntry();
  // Pre-fill if already checked in
  if (entry) {
    document.querySelectorAll('.mood-opt').forEach(btn => {
      if (btn.dataset.mood === entry.mood) btn.classList.add('selected');
    });
    const fields = ['energy','sleep','stress','anxiety'];
    fields.forEach(f => {
      const el = document.getElementById(f);
      if (el && entry[f] !== undefined) {
        el.value = entry[f];
        const out = document.getElementById(f+'-val');
        if (out) out.textContent = entry[f];
      }
    });
    if (entry.habits) {
      entry.habits.forEach(h => {
        const btn = document.querySelector(`[data-habit="${h}"]`);
        if (btn) btn.classList.add('done');
      });
    }
    if (entry.note) {
      const ta = document.getElementById('checkin-note');
      if (ta) ta.value = entry.note;
    }
    if (entry.triggers) {
      entry.triggers.forEach(t => {
        const chip = document.querySelector(`[data-trigger="${t}"]`);
        if (chip) chip.classList.add('selected');
      });
    }
  }
}

function selectMood(btn) {
  document.querySelectorAll('.mood-opt').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}
function toggleHabit(btn) { btn.classList.toggle('done'); }
function toggleTrigger(chip) { chip.classList.toggle('selected'); }

function submitCheckin() {
  const moodBtn = document.querySelector('.mood-opt.selected');
  if (!moodBtn) { showToast('Please select your mood first 🙏'); return; }

  const mood = moodBtn.dataset.mood;
  const energy = parseInt(document.getElementById('energy')?.value || 5);
  const sleep = parseFloat(document.getElementById('sleep')?.value || 7);
  const stress = parseInt(document.getElementById('stress')?.value || 5);
  const anxiety = parseInt(document.getElementById('anxiety')?.value || 5);
  const note = document.getElementById('checkin-note')?.value || '';
  const habits = [...document.querySelectorAll('.habit-btn.done')].map(b => b.dataset.habit);
  const triggers = [...document.querySelectorAll('[data-trigger].selected')].map(b => b.dataset.trigger);

  const entry = { date: getTodayKey(), mood, energy, sleep, stress, anxiety, note, habits, triggers, timestamp: Date.now() };
  saveEntry(entry);
  showToast('Check-in saved! Keep going 💚');
  setTimeout(() => { window.location.href = '../index.html'; }, 1500);
}

// ===== JOURNAL PAGE =====
function loadJournal() {
  const entries = getEntries().filter(e => e.journalText).sort((a,b)=>b.date.localeCompare(a.date));
  const list = document.getElementById('journal-list');
  if (!list) return;
  if (!entries.length) {
    list.innerHTML = '<p style="color:var(--text3); text-align:center; padding:40px">No journal entries yet. Start writing today! ✍️</p>';
    return;
  }
  list.innerHTML = entries.map(e => `
    <div class="journal-entry">
      <div class="entry-date">${new Date(e.date).toLocaleDateString('en-IN', {weekday:'long', day:'numeric', month:'long', year:'numeric'})}</div>
      <div class="entry-mood">${MOODS[e.mood]?.emoji || '😐'} ${MOODS[e.mood]?.label || ''}</div>
      <div class="entry-text">${e.journalText.replace(/\n/g,'<br/>')}</div>
    </div>
  `).join('');
}

function saveJournalEntry() {
  const text = document.getElementById('journal-text')?.value?.trim();
  if (!text) { showToast('Write something first ✍️'); return; }
  const moodBtn = document.querySelector('.mood-opt.selected');
  const mood = moodBtn ? moodBtn.dataset.mood : 'okay';
  const today = getTodayKey();
  const entries = getEntries();
  const existing = entries.find(e => e.date === today) || { date: today, mood };
  existing.journalText = text;
  existing.mood = mood;
  saveEntry(existing);
  showToast('Journal saved 📓');
  setTimeout(loadJournal, 800);
}

function addPrompt(text) {
  const ta = document.getElementById('journal-text');
  if (ta) { ta.value += (ta.value ? '\n\n' : '') + text; ta.focus(); }
}

// ===== INSIGHTS PAGE =====
function loadInsights() {
  const entries = getEntries().sort((a,b)=>a.date.localeCompare(b.date));
  const streak = getStreak();
  
  document.getElementById('ins-streak').textContent = streak;
  document.getElementById('ins-total').textContent = entries.length;

  const avg = arr => arr.length ? (arr.reduce((a,b)=>a+b,0)/arr.length).toFixed(1) : '—';
  const stresses = entries.map(e=>e.stress).filter(Boolean);
  const sleeps = entries.map(e=>e.sleep).filter(Boolean);
  document.getElementById('ins-stress').textContent = avg(stresses);
  document.getElementById('ins-sleep').textContent = avg(sleeps);

  // Bar chart — last 7 days mood
  renderMoodChart(entries);
}

function renderMoodChart(entries) {
  const chart = document.getElementById('mood-chart');
  if (!chart) return;
  const moodScore = { awful:1, low:2, okay:3, good:4, great:5 };
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  chart.innerHTML = '';
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate()-i);
    const key = d.toISOString().split('T')[0];
    const entry = entries.find(e=>e.date===key);
    const score = entry ? moodScore[entry.mood] || 3 : 0;
    const pct = score ? (score/5*100) : 0;
    const color = entry ? MOODS[entry.mood]?.color : '#1f2937';
    const group = document.createElement('div');
    group.className = 'bar-group';
    group.innerHTML = `
      <div class="bar" style="height:${pct}%; background:${color};" title="${entry ? MOODS[entry.mood]?.label : 'No data'}"></div>
      <span class="bar-label">${days[d.getDay()]}</span>
    `;
    chart.appendChild(group);
  }
}

// ===== BREATHING EXERCISE =====
let breathInterval = null;
let breathPhase = 'idle';
function startBreathing() {
  const circle = document.getElementById('breath-circle');
  const instr = document.getElementById('breath-instr');
  if (!circle) return;
  if (breathPhase !== 'idle') {
    clearInterval(breathInterval); breathPhase = 'idle';
    circle.className = 'breath-circle'; circle.textContent = 'Start';
    if (instr) instr.textContent = 'Click to begin box breathing';
    return;
  }
  const phases = [
    { name: 'Inhale', dur: 4000, cls: 'inhale' },
    { name: 'Hold', dur: 4000, cls: '' },
    { name: 'Exhale', dur: 4000, cls: 'exhale' },
    { name: 'Hold', dur: 4000, cls: '' }
  ];
  let pi = 0;
  function nextPhase() {
    const p = phases[pi % phases.length];
    circle.className = 'breath-circle ' + p.cls;
    circle.textContent = p.name;
    if (instr) instr.textContent = p.name + '... ' + (p.dur/1000) + ' seconds';
    pi++;
  }
  nextPhase();
  breathPhase = 'running';
  breathInterval = setInterval(nextPhase, 4000);
}
