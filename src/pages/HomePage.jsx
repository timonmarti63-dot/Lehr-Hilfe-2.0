import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import { CENTERS } from "../data/centers.js";
import { allTopicsForTbs } from "../data/index.js";
import { useProgress } from "../lib/progress.jsx";
import { aggregate } from "../lib/stats.js";

export default function HomePage() {
  const { getTopicState } = useProgress();

  return (
    <div>
      <div className="hero">
        <div className="eyebrow">Zusatzlehre · Metallbaukonstrukteur/in EFZ</div>
        <h1>Vier Praxis-Center statt Semesterraster</h1>
        <p className="lead">
          Alle 640 Lektionen aus 4 Semestern, neu gruppiert nach dem, was du tatsächlich lernst — Rechnen, Skizzieren,
          Bauphysik oder Kalkulation — jeweils mit einem eigenen interaktiven Werkzeug.
        </p>
      </div>

      <div className="center-grid">
        {CENTERS.map((c) => {
          const items = allTopicsForTbs(c.tbs);
          const { total, done, pct } = aggregate(items, getTopicState);
          return (
            <Link
              key={c.id}
              to={`/center/${c.id}`}
              className="center-card"
              style={{ "--card-accent": c.accent, "--card-accent-soft": `${c.accent}1a` }}
            >
              <span className="center-icon">
                <Icon name={c.icon} size={22} />
              </span>
              <h3>{c.title}</h3>
              <p className="subtitle">{c.subtitle}</p>
              <div className="bar">
                <div className="bar-fill" style={{ width: `${pct}%` }} />
              </div>
              <div className="meta-row">
                <span className="lekt-badge">{done} / {total} Lekt. · {pct}%</span>
                <span className="tool-tag">
                  <Icon name="tool" size={11} style={{ marginRight: 4, verticalAlign: -1 }} />
                  {c.tool.label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
