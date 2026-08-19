import { Link, Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom";
import ModePage from "../components/ModePage.jsx";
import { getTopic } from "../data/index.js";
import { centerForTb } from "../data/centers.js";
import { isSubDone, isTopicDone, useProgress } from "../lib/progress.jsx";

function ChapterChecklist({ topic, ts }) {
  const navigate = useNavigate();
  const done = topic.subtopics.filter((_, i) => isSubDone(ts, i)).length;
  return (
    <div>
      <div className="exam-intro">
        Dieses Thema besteht aus {topic.subtopics.length} Unterthemen. Bestehe die Prüfung jedes Unterthemas, um „{topic.name}“ komplett abzuschliessen.
      </div>
      <div className="chapters">
        {topic.subtopics.map((sub, i) => {
          const d = isSubDone(ts, i);
          return (
            <div
              key={i}
              className={"chapter-row" + (d ? " done" : "")}
              onClick={() => navigate(`/topic/${topic.id}/chapter/${i}`)}
            >
              <span className="chapter-tag">{sub.chapter}</span>
              <span className="chapter-title">{sub.title}</span>
              <span className="chapter-status">{d ? "Bestanden ✓" : "Offen"}</span>
            </div>
          );
        })}
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--c-mathe)", marginTop: -10 }}>
        {done} / {topic.subtopics.length} Unterthemen abgeschlossen
      </div>
    </div>
  );
}

export default function TopicPage() {
  const { topicId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const info = getTopic(topicId);
  const {
    getTopicState,
    setTopicDone,
    setFlashKnown,
    resetFlashKnown,
    setNotes
  } = useProgress();

  if (!info) return <Navigate to="/" replace />;
  const { topic, semester } = info;
  const center = centerForTb(topic.tb);
  const ts = getTopicState(topic.id);
  const hasSubtopics = !!(topic.subtopics && topic.subtopics.length);
  const done = isTopicDone(topic, ts);
  const mode = searchParams.get("mode") || "theorie";

  const accentVars = center ? { "--chip-c": center.accent } : {};

  return (
    <div className="topic-page">
      <div className="breadcrumb">
        <Link to="/">Übersicht</Link>
        {center && (
          <>
            <span className="sep">/</span>
            <Link to={`/center/${center.id}`}>{center.title}</Link>
          </>
        )}
      </div>

      <div className="page-header" style={accentVars}>
        <div className="page-header-top">
          <span className="tb-chip" style={{ "--chip-c": center?.accent }}>
            {topic.tb} {center ? `· ${center.title}` : ""}
          </span>
          <span className={"pill" + (done ? " pill-done" : "")}>{done ? "Abgeschlossen ✓" : "In Bearbeitung"}</span>
        </div>
        <h2 className="page-title">{topic.name}</h2>
        <div className="page-sub">{semester.title} · {topic.lekt} Lektionen</div>
      </div>

      {hasSubtopics && (
        <>
          <div className="sem-group" style={{ marginBottom: 4 }}>
            <h4>Unterthemen ({topic.subtopics.length})</h4>
          </div>
          <div className="chapters">
            {topic.subtopics.map((sub, i) => {
              const d = isSubDone(ts, i);
              return (
                <Link key={i} to={`/topic/${topic.id}/chapter/${i}`} className={"chapter-row" + (d ? " done" : "")}>
                  <span className="chapter-tag">{sub.chapter}</span>
                  <span className="chapter-title">{sub.title}</span>
                  <span className="chapter-status">{d ? "Bestanden ✓" : "Offen"}</span>
                </Link>
              );
            })}
          </div>
        </>
      )}

      <ModePage
        mode={mode}
        onModeChange={(m) => setSearchParams({ mode: m })}
        content={topic}
        governedBySubtopics={hasSubtopics}
        isDone={done}
        onPass={() => {}}
        onManualToggle={(v) => setTopicDone(topic.id, v)}
        flashKnownMap={ts.flashKnown}
        onFlashKnow={(idx, v) => setFlashKnown(topic.id, idx, v)}
        onFlashReset={() => resetFlashKnown(topic.id)}
        notesValue={ts.notes}
        onNotesChange={(v) => setNotes(topic.id, v)}
        chapterChecklist={<ChapterChecklist topic={topic} ts={ts} />}
      />
    </div>
  );
}

export function ChapterPage() {
  const { topicId, chapterIdx } = useParams();
  const idx = parseInt(chapterIdx, 10);
  const [searchParams, setSearchParams] = useSearchParams();
  const info = getTopic(topicId);
  const { getTopicState, setSubDone, setSubNotes } = useProgress();

  if (!info || !info.topic.subtopics || !info.topic.subtopics[idx]) return <Navigate to="/" replace />;
  const { topic } = info;
  const sub = topic.subtopics[idx];
  const center = centerForTb(topic.tb);
  const ts = getTopicState(topic.id);
  const done = isSubDone(ts, idx);
  const mode = searchParams.get("mode") || "theorie";

  return (
    <div className="topic-page">
      <div className="breadcrumb">
        <Link to="/">Übersicht</Link>
        <span className="sep">/</span>
        <Link to={`/topic/${topic.id}`}>{topic.name}</Link>
      </div>

      <div className="page-header" style={center ? { "--chip-c": center.accent } : {}}>
        <div className="page-header-top">
          <span className="tb-chip" style={{ "--chip-c": center?.accent }}>{sub.chapter}</span>
          <span className={"pill" + (done ? " pill-done" : "")}>{done ? "Bestanden ✓" : "Offen"}</span>
        </div>
        <h2 className="page-title">{sub.title}</h2>
        <div className="page-sub">Unterthema aus „{topic.name}“</div>
      </div>

      <ModePage
        mode={mode}
        onModeChange={(m) => setSearchParams({ mode: m })}
        content={sub}
        governedBySubtopics={false}
        isDone={done}
        onPass={() => {}}
        onManualToggle={(v) => setSubDone(topic.id, idx, v)}
        flashKnownMap={{}}
        onFlashKnow={() => {}}
        onFlashReset={() => {}}
        notesValue={ts.subNotes[idx]}
        onNotesChange={(v) => setSubNotes(topic.id, idx, v)}
      />
    </div>
  );
}
