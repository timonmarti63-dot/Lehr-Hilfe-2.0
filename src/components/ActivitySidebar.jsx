import { useEffect, useState } from "react";
import Icon from "./Icon.jsx";
import { computeStreak, last7Days, loadActivityDates } from "../lib/activity.js";
import { CURRICULUM } from "../data/index.js";
import { useProgress } from "../lib/progress.jsx";
import { aggregate } from "../lib/stats.js";

const ALL_ITEMS = CURRICULUM.flatMap((sem) => sem.topics.map((topic) => ({ topic })));

export default function ActivitySidebar({ open, onClose }) {
  const { getTopicState } = useProgress();
  const [dates, setDates] = useState([]);

  useEffect(() => {
    if (open) setDates(loadActivityDates());
  }, [open]);

  if (!open) return null;

  const streak = computeStreak(dates);
  const days = last7Days(dates);
  const { total, done, pct } = aggregate(ALL_ITEMS, getTopicState);

  return (
    <aside className="activity-panel" aria-label="Aktivitäts-Tracker">
      <div className="hud-head">
        <span className="hud-title">
          <Icon name="award" size={15} /> Aktivität
        </span>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Schliessen">
          ✕
        </button>
      </div>

      <div className="streak-card">
        <div className="streak-flame">🔥</div>
        <div>
          <div className="streak-num">{streak} {streak === 1 ? "Tag" : "Tage"}</div>
          <div className="streak-label">Lern-Streak</div>
        </div>
      </div>

      <div className="heatmap-row">
        {days.map((d) => (
          <div key={d.date} className={"heatmap-cell" + (d.active ? " active" : "")} title={d.date}>
            {d.label}
          </div>
        ))}
      </div>

      <div className="result-card" style={{ marginTop: 16 }}>
        <div className="label">Gesamtfortschritt</div>
        <div className="value">{pct}% <small>{done} / {total} Lekt.</small></div>
        <div className="bar" style={{ marginTop: 10 }}>
          <div className="bar-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <p style={{ fontSize: 12, color: "var(--ink-faint)", marginTop: 16 }}>
        Ein Tag zählt als aktiv, sobald du die Plattform öffnest. Der Streak zählt aufeinanderfolgende Tage bis heute.
      </p>
    </aside>
  );
}
