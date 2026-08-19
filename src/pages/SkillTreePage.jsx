import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import { CENTERS } from "../data/centers.js";
import { allTopicsForTbs } from "../data/index.js";
import { isSubDone, isTopicDone, useProgress } from "../lib/progress.jsx";

function nodeStatus(topic, ts) {
  if (isTopicDone(topic, ts)) return "done";
  if (topic.subtopics && topic.subtopics.length) {
    const anyDone = topic.subtopics.some((_, i) => isSubDone(ts, i));
    if (anyDone) return "partial";
  } else if (ts.notes || Object.keys(ts.flashKnown).length) {
    return "partial";
  }
  return "open";
}

function CenterTree({ center, getTopicState }) {
  const items = allTopicsForTbs(center.tbs);
  const bySem = {};
  items.forEach(({ topic, semester }) => {
    (bySem[semester.sem] ||= []).push(topic);
  });
  const semKeys = Object.keys(bySem).sort((a, b) => a - b);

  return (
    <div className="tree-center" style={{ "--card-accent": center.accent }}>
      <div className="tree-center-head">
        <span className="center-icon" style={{ background: `${center.accent}1a`, color: center.accent }}>
          <Icon name={center.icon} size={18} />
        </span>
        <h3>{center.title}</h3>
      </div>
      <div className="tree-row">
        {semKeys.map((sem, ci) => (
          <div key={sem} className="tree-col">
            <div className="tree-col-head">Semester {sem}</div>
            <div className="tree-col-line">
              {bySem[sem].map((topic) => {
                const ts = getTopicState(topic.id);
                const status = nodeStatus(topic, ts);
                return (
                  <Link key={topic.id} to={`/topic/${topic.id}`} className={`tree-node ${status}`} title={topic.name}>
                    <span className="tree-node-dot" />
                    <span className="tree-node-label">{topic.name}</span>
                  </Link>
                );
              })}
            </div>
            {ci < semKeys.length - 1 && <div className="tree-connector">→</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SkillTreePage() {
  const { getTopicState } = useProgress();

  return (
    <div>
      <div className="hero" style={{ paddingTop: 8 }}>
        <div className="eyebrow">Freie Navigation, kein Fortschrittszwang</div>
        <h1>Skill-Tree</h1>
        <p className="lead">
          Der Lernpfad jedes Centers auf einen Blick — nach Semester geordnet. Alle Themen bleiben jederzeit anklickbar,
          auch aus späteren Semestern: praktisch zum Wiederholen vor Prüfungen.
        </p>
        <div className="tree-legend">
          <span><span className="tree-node-dot done" /> Abgeschlossen</span>
          <span><span className="tree-node-dot partial" /> In Bearbeitung</span>
          <span><span className="tree-node-dot open" /> Offen</span>
        </div>
      </div>

      {CENTERS.map((c) => (
        <CenterTree key={c.id} center={c} getTopicState={getTopicState} />
      ))}
    </div>
  );
}
