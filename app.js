'use strict';

// --- Training Splits ---

const SPLITS = {
  ppl: {
    name: 'Push / Pull / Legs',
    // 0=Sun,1=Mon,...,6=Sat
    days: {
      0: { type: 'rest', name: 'Rest Day', muscles: [], exercises: [], tip: 'Active recovery: stretch, foam roll, or a light walk.', cardio: 'Optional: 20–30 min easy walk or yoga.' },
      1: { type: 'push', name: 'Push Day', muscles: ['Chest', 'Shoulders', 'Triceps'], exercises: ['Bench Press', 'Overhead Press', 'Lateral Raises', 'Tricep Dips', 'Cable Flyes'], tip: 'Lead with compound lifts (bench, OHP) and finish with isolation.' },
      2: { type: 'pull', name: 'Pull Day', muscles: ['Back', 'Biceps', 'Rear Delts'], exercises: ['Deadlifts', 'Pull-ups', 'Barbell Rows', 'Face Pulls', 'Bicep Curls'], tip: 'Drive elbows back on rows — focus on mind-muscle connection.' },
      3: { type: 'legs', name: 'Leg Day', muscles: ['Quads', 'Hamstrings', 'Glutes', 'Calves'], exercises: ['Squats', 'Romanian Deadlifts', 'Leg Press', 'Lunges', 'Calf Raises'], tip: 'Legs are the biggest muscle group — training them burns the most calories.' },
      4: { type: 'push', name: 'Push Day', muscles: ['Chest', 'Shoulders', 'Triceps'], exercises: ['Incline Bench Press', 'Arnold Press', 'Cable Crossovers', 'Skull Crushers', 'Front Raises'], tip: 'Vary grip and angles from Monday for full muscle development.' },
      5: { type: 'pull', name: 'Pull Day', muscles: ['Back', 'Biceps', 'Rear Delts'], exercises: ['T-Bar Rows', 'Lat Pulldowns', 'Seated Cable Rows', 'Hammer Curls', 'Shrugs'], tip: 'Compound movements first, isolation last.' },
      6: { type: 'legs_cardio', name: 'Legs + HIIT', muscles: ['Quads', 'Hamstrings', 'Glutes', 'Calves'], exercises: ['Front Squats', 'Leg Curls', 'Hip Thrusts', 'Box Jumps', 'Jump Rope'], tip: 'Combine strength and cardio for maximum fat burning.', cardio: '20 min HIIT after lifting: 30 s sprint / 30 s rest × 10 rounds.' },
    },
  },
  upper_lower: {
    name: 'Upper / Lower',
    days: {
      0: { type: 'rest', name: 'Rest Day', muscles: [], exercises: [], tip: 'Active recovery: light stretching or a walk.', cardio: 'Optional: 20 min easy cardio.' },
      1: { type: 'upper', name: 'Upper Body', muscles: ['Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps'], exercises: ['Bench Press', 'Barbell Rows', 'Overhead Press', 'Pull-ups', 'Bicep Curls'], tip: 'Balance pushing and pulling volume for shoulder health.' },
      2: { type: 'lower', name: 'Lower Body', muscles: ['Quads', 'Hamstrings', 'Glutes', 'Calves'], exercises: ['Squats', 'Romanian Deadlifts', 'Leg Press', 'Hip Thrusts', 'Calf Raises'], tip: 'Heavy compound lower work drives full-body fat burning.' },
      3: { type: 'rest', name: 'Active Recovery', muscles: [], exercises: [], tip: 'Light cardio or mobility work.', cardio: '20–30 min steady-state cardio to aid recovery.' },
      4: { type: 'upper', name: 'Upper Body', muscles: ['Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps'], exercises: ['Incline Press', 'Lat Pulldowns', 'Lateral Raises', 'Cable Rows', 'Skull Crushers'], tip: 'Use slightly different exercises than Monday to hit all angles.' },
      5: { type: 'lower', name: 'Lower Body', muscles: ['Quads', 'Hamstrings', 'Glutes', 'Calves'], exercises: ['Deadlifts', 'Front Squats', 'Lunges', 'Leg Curls', 'Calf Raises'], tip: 'Add HIIT at the end for extra fat burn.', cardio: '15 min HIIT: 20 s all-out / 40 s rest × 8 rounds.' },
      6: { type: 'rest', name: 'Rest Day', muscles: [], exercises: [], tip: 'Full rest for maximum muscle repair.', cardio: 'Optional: yoga or 30 min easy walk.' },
    },
  },
  full_body: {
    name: 'Full Body',
    days: {
      0: { type: 'rest', name: 'Rest Day', muscles: [], exercises: [], tip: 'Rest and recover.', cardio: 'Optional: 30 min easy walk.' },
      1: { type: 'full_body', name: 'Full Body A', muscles: ['Chest', 'Back', 'Quads', 'Hamstrings', 'Shoulders'], exercises: ['Bench Press', 'Barbell Rows', 'Squats', 'Romanian Deadlifts', 'Overhead Press'], tip: 'Full body sessions keep metabolism elevated for 24–48 h — great for fat loss.' },
      2: { type: 'rest', name: 'Rest Day', muscles: [], exercises: [], tip: 'Let your muscles recover — growth happens at rest.', cardio: '20–30 min low-intensity cardio to burn extra calories without taxing muscles.' },
      3: { type: 'full_body', name: 'Full Body B', muscles: ['Back', 'Chest', 'Glutes', 'Quads', 'Arms'], exercises: ['Deadlifts', 'Incline Press', 'Hip Thrusts', 'Leg Press', 'Pull-ups'], tip: 'Vary the exercises to hit each muscle from a different angle.' },
      4: { type: 'rest', name: 'Rest Day', muscles: [], exercises: [], tip: 'Active recovery works well here.', cardio: '20 min steady-state cardio: cycling, rowing, or brisk walk.' },
      5: { type: 'full_body', name: 'Full Body C', muscles: ['Shoulders', 'Back', 'Quads', 'Chest', 'Core'], exercises: ['Arnold Press', 'Lat Pulldowns', 'Bulgarian Split Squats', 'Cable Flyes', 'Plank Variations'], tip: 'Finish with HIIT for maximum weekly calorie burn.', cardio: '20 min HIIT: 30 s sprint / 30 s rest × 10 rounds.' },
      6: { type: 'rest', name: 'Rest Day', muscles: [], exercises: [], tip: 'Full rest. Prioritise sleep and nutrition.', cardio: 'Optional: 30 min easy walk.' },
    },
  },
};

const TYPE_ICONS = {
  push: '💪', pull: '🏋️', legs: '🦵', legs_cardio: '🔥',
  rest: '😴', full_body: '⚡', upper: '💪', lower: '🦵',
};

const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// --- State ---
let state = {
  visits: [],       // [{ date: 'YYYY-MM-DD', type, name, muscles }]
  weeklyGoal: 3,
  split: 'ppl',
};

function loadState() {
  try {
    const saved = localStorage.getItem('gymtrack_state');
    if (saved) Object.assign(state, JSON.parse(saved));
  } catch (_) {}
}

function saveState() {
  localStorage.setItem('gymtrack_state', JSON.stringify(state));
}

// --- Date helpers ---
function today() {
  return new Date().toISOString().slice(0, 10);
}

function startOfWeek(date) {
  const d = new Date(date);
  d.setDate(d.getDate() - d.getDay()); // back to Sunday
  return d.toISOString().slice(0, 10);
}

function visitsThisWeek() {
  const sow = startOfWeek(today());
  return state.visits.filter(v => v.date >= sow);
}

function checkedInToday() {
  return state.visits.some(v => v.date === today());
}

function computeStreak() {
  // Count consecutive weeks (ending this week) where goal was met
  if (state.visits.length === 0) return 0;
  let streak = 0;
  const now = new Date();
  let weekStart = new Date(now);
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());

  for (let i = 0; i < 52; i++) {
    const ws = weekStart.toISOString().slice(0, 10);
    const we = new Date(weekStart);
    we.setDate(we.getDate() + 6);
    const wed = we.toISOString().slice(0, 10);
    const count = state.visits.filter(v => v.date >= ws && v.date <= wed).length;
    if (count >= state.weeklyGoal) {
      streak++;
    } else if (i > 0) {
      break; // gap — stop counting
    }
    weekStart.setDate(weekStart.getDate() - 7);
  }
  return streak;
}

// --- Render ---
function getTodayWorkout() {
  const split = SPLITS[state.split];
  const dow = new Date().getDay();
  return split.days[dow];
}

function renderToday() {
  const workout = getTodayWorkout();
  const card = document.getElementById('workout-card');

  card.className = `workout-card type-${workout.type}`;

  document.getElementById('workout-type-badge').textContent = workout.name;
  document.getElementById('workout-name').textContent = workout.name;
  document.getElementById('workout-tip').textContent = workout.tip;

  const muscleEl = document.getElementById('muscle-groups');
  muscleEl.innerHTML = workout.muscles
    .map(m => `<span class="muscle-tag">${m}</span>`)
    .join('');

  const exEl = document.getElementById('exercise-list');
  exEl.innerHTML = workout.exercises
    .map(e => `<li>${e}</li>`)
    .join('');

  const cardioSection = document.getElementById('cardio-section');
  if (workout.cardio) {
    cardioSection.style.display = 'block';
    document.getElementById('cardio-text').textContent = workout.cardio;
  } else {
    cardioSection.style.display = 'none';
  }

  const btn = document.getElementById('checkin-btn');
  const banner = document.getElementById('already-checked-in');
  const sub = document.getElementById('checkin-sub');

  if (checkedInToday()) {
    btn.disabled = true;
    banner.style.display = 'flex';
    sub.textContent = 'See you tomorrow!';
  } else {
    btn.disabled = false;
    banner.style.display = 'none';
    sub.textContent = 'Log today\'s gym visit';
  }

  renderWeeklyGoalBar();
}

function renderWeeklyGoalBar() {
  const week = visitsThisWeek();
  const count = week.length;
  const goal = state.weeklyGoal;
  const pct = Math.min(100, Math.round((count / goal) * 100));

  document.getElementById('goal-fraction').textContent = `${count} / ${goal}`;
  document.getElementById('goal-bar-fill').style.width = `${pct}%`;

  const daysEl = document.getElementById('goal-days');
  const todayStr = today();
  const sow = startOfWeek(todayStr);

  daysEl.innerHTML = DAYS_SHORT.map((name, i) => {
    const d = new Date(sow);
    d.setDate(d.getDate() + i);
    const ds = d.toISOString().slice(0, 10);
    const visited = state.visits.some(v => v.date === ds);
    const isToday = ds === todayStr;
    return `
      <div class="goal-day">
        <div class="goal-day-dot ${visited ? 'visited' : ''} ${isToday ? 'today' : ''}">
          ${visited ? '✓' : name[0]}
        </div>
        <span>${name}</span>
      </div>`;
  }).join('');
}

function renderStreak() {
  document.getElementById('streak-count').textContent = computeStreak();
}

function renderWeekTab() {
  const week = visitsThisWeek();
  document.getElementById('week-visits').textContent = week.length;
  document.getElementById('week-goal-display').textContent = state.weeklyGoal;
  document.getElementById('total-visits').textContent = state.visits.length;

  const split = SPLITS[state.split];
  const todayStr = today();
  const sow = startOfWeek(todayStr);

  const gridEl = document.getElementById('week-grid');
  gridEl.innerHTML = DAYS_SHORT.map((name, i) => {
    const d = new Date(sow);
    d.setDate(d.getDate() + i);
    const ds = d.toISOString().slice(0, 10);
    const workout = split.days[i];
    const visited = state.visits.some(v => v.date === ds);
    const isToday = ds === todayStr;

    let statusClass = 'upcoming';
    let statusText = workout.type === 'rest' ? 'Rest' : 'Planned';
    if (visited) { statusClass = 'done'; statusText = 'Done'; }
    else if (isToday) { statusClass = 'today-label'; statusText = 'Today'; }

    return `
      <div class="week-day-row">
        <span class="week-day-name">${name}</span>
        <span class="week-day-workout">${workout.name}</span>
        <span class="week-day-status ${statusClass}">${statusText}</span>
      </div>`;
  }).join('');

  // Goal buttons
  document.querySelectorAll('.goal-btn').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.goal) === state.weeklyGoal);
  });

  // Split buttons
  document.querySelectorAll('.split-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.split === state.split);
  });
}

function renderHistory() {
  const sorted = [...state.visits].sort((a, b) => b.date.localeCompare(a.date));
  const listEl = document.getElementById('history-list');
  const emptyEl = document.getElementById('history-empty');

  if (sorted.length === 0) {
    listEl.innerHTML = '';
    emptyEl.style.display = 'block';
    return;
  }

  emptyEl.style.display = 'none';
  listEl.innerHTML = sorted.map(v => {
    const icon = TYPE_ICONS[v.type] || '💪';
    const dateObj = new Date(v.date + 'T12:00:00');
    const label = dateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    return `
      <div class="history-item">
        <div class="history-icon ${v.type}">${icon}</div>
        <div class="history-info">
          <div class="history-name">${v.name}</div>
          <div class="history-date">${label}</div>
          <div class="history-muscles">${(v.muscles || []).join(', ') || 'Rest / Recovery'}</div>
        </div>
      </div>`;
  }).join('');
}

function renderAll() {
  renderToday();
  renderStreak();
  renderWeekTab();
  renderHistory();

  const now = new Date();
  document.getElementById('current-date').textContent = now.toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });
}

// --- Events ---
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

document.getElementById('checkin-btn').addEventListener('click', () => {
  if (checkedInToday()) return;
  const workout = getTodayWorkout();
  state.visits.push({
    date: today(),
    type: workout.type,
    name: workout.name,
    muscles: workout.muscles,
  });
  saveState();
  renderAll();
});

document.querySelectorAll('.goal-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.weeklyGoal = parseInt(btn.dataset.goal);
    saveState();
    renderAll();
  });
});

document.querySelectorAll('.split-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.split = btn.dataset.split;
    saveState();
    renderAll();
  });
});

// --- Init ---
loadState();
renderAll();
