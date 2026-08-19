import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import { centerById } from "../data/centers.js";
import { allTopicsForTbs } from "../data/index.js";
import { isTopicDone, useProgress } from "../lib/progress.jsx";
import { aggregate } from "../lib/stats.js";

const TB_COLOR_VARS = {
  TB1: "var(--ink-faint)", TB2: "var(--c-skizzier)", TB3: "var(--c-mathe)", TB4: "var(--ink-faint)",
  TB5: "var(--c-bauphysik)", TB6: "var(--c-skizzier)", TB7: "var(--danger)", TB8: "var(--c-mathe)",
  TB9: "var(--c-bauphysik)", TB10: "var(--c-kalkulation)", TB11: "var(--c-kalkulation)", TB12: "var(--ink-faint)"
};

export default function CenterPage() {
  const { centerId } = useParams();
  const navigate = useNavigate();
  const center = centerById(centerId);
  const { getTopicState } = useProgress();

  if (!center) return <Navigate to="/" replace />;

  const items = allTopicsForTbs(center.tbs);
  const { total, done, pct } = aggregate(items, getTopicState);

  const bySemester = {};
  items.forEach(({ topic, semester }) => {
    (bySemester[semester.sem] ||= { title: semester.title, items: [] }).items.push(topic);
  });

  const accentVars = { "--card-accent": center.accent, "--card-accent-soft": `${center.accent}1a`, "--chip-c": center.accent };

  return (
    <div>
      <div className="breadcrumb">
        <Link to="/">Übersicht</Link>
        <span className="sep">/</span>
        {center.title}
      </div>

      <div className="hero" style={{ paddingTop: 8 }}>
        <div className="eyebrow" style={{ color: center.accent }}>
          {center.tbs.join(" · ")}
        </div>
        <h1>{center.title}</h1>
        <p className="lead">{center.description}</p>
        <div className="bar" style={{ maxWidth: 420, ...accentVars }}>
          <div className="bar-fill" style={{ width: `${pct}%` }} />
        </div>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-faint)", marginTop: 8 }}>
          {done} / {total} Lekt. erledigt · {pct}%
        </p>
      </div>

      <div className="tool-cta" style={accentVars}>
        <div>
          <h3>
            <Icon name="tool" size={16} style={{ marginRight: 6, verticalAlign: -2, color: center.accent }} />
            {center.tool.label}
          </h3>
          <p>{center.tool.tagline}</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => navigate(center.tool.path)}>
          Werkzeug öffnen
        </button>
      </div>

      {Object.keys(bySemester)
        .sort((a, b) => a - b)
        .map((sem) => (
          <div key={sem} className="sem-group">
            <h4>{bySemester[sem].title}</h4>
            <div className="topic-list">
              {bySemester[sem].items.map((topic) => {
                const ts = getTopicState(topic.id);
                const d = isTopicDone(topic, ts);
                const subLabel =
                  topic.subtopics && topic.subtopics.length
                    ? `${topic.subtopics.filter((_, i) => ts.subDone[i]).length}/${topic.subtopics.length} Unterthemen`
                    : null;
                return (
                  <Link key={topic.id} to={`/topic/${topic.id}`} className={"topic-row" + (d ? " done" : "")}>
                    <span className="row-status">{d ? <Icon name="check" size={13} /> : null}</span>
                    <span className="topic-row-main">
                      <span className="topic-row-name">{topic.name}</span>
                      <span className="topic-row-meta">
                        <span className="tb-chip" style={{ "--chip-c": TB_COLOR_VARS[topic.tb] }}>{topic.tb}</span>
                        <span className="lekt">{topic.lekt} Lekt.</span>
                        {subLabel && <span className="lekt">{subLabel}</span>}
                      </span>
                    </span>
                    <Icon name="chevron" size={16} className="chev" />
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
    </div>
  );
}
