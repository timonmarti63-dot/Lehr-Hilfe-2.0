const KEY = "lehrhilfe2-activity-v1";

function toDateStr(d) {
  return d.toISOString().slice(0, 10);
}

export function loadActivityDates() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

// Marks today as an active day (idempotent). Call once per app load.
export function recordActivityToday() {
  const dates = new Set(loadActivityDates());
  const today = toDateStr(new Date());
  if (!dates.has(today)) {
    dates.add(today);
    try {
      localStorage.setItem(KEY, JSON.stringify([...dates]));
    } catch {
      /* ignore */
    }
  }
  return [...dates];
}

// Consecutive days ending today (0 if today has no recorded activity).
export function computeStreak(dates) {
  const set = new Set(dates);
  let streak = 0;
  const cursor = new Date();
  while (set.has(toDateStr(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

// Last 7 calendar days (oldest first) as { date, active } for a heatmap strip.
export function last7Days(dates) {
  const set = new Set(dates);
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const str = toDateStr(d);
    days.push({ date: str, active: set.has(str), label: d.toLocaleDateString("de-CH", { weekday: "short" }) });
  }
  return days;
}
