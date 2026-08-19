import { useState } from "react";

function ExerciseItem({ ex, num, app }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={"exercise-item" + (app ? " app" : "")}>
      <div className="exercise-task">
        {ex.points != null ? (
          <span className="point-badge">{ex.points} {ex.points === 1 ? "Punkt" : "Punkte"}</span>
        ) : (
          <span className="exercise-num">{num}.</span>
        )}
        {ex.task}
      </div>
      <button type="button" className="btn" onClick={() => setOpen((o) => !o)}>
        {open ? "Lösung verstecken" : "Lösung anzeigen"}
      </button>
      {open && <div className="exercise-solution">{ex.answer}</div>}
    </div>
  );
}

export default function ExerciseList({ items, app = false, emptyText }) {
  if (!items || !items.length) {
    return <div className="empty-pane">{emptyText}</div>;
  }
  let counter = 0;
  return (
    <div className="exercise-list">
      {items.map((ex, i) => {
        counter++;
        const showGroup = ex.group && (i === 0 || items[i - 1].group !== ex.group);
        return (
          <div key={i}>
            {showGroup && <div className="exercise-group">{ex.group}</div>}
            <ExerciseItem ex={ex} num={counter} app={app} />
          </div>
        );
      })}
    </div>
  );
}
