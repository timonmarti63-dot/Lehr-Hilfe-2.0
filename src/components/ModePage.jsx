import Icon from "./Icon.jsx";
import { TheoryPane } from "./TheorySection.jsx";
import FlashcardDeck from "./FlashcardDeck.jsx";
import ExerciseList from "./ExerciseList.jsx";
import ExamPane from "./ExamPane.jsx";
import Notes from "./Notes.jsx";

const MODES = [
  { key: "theorie", label: "Theorie & Formeln", icon: "book" },
  { key: "karten", label: "Karteikarten", icon: "cards" },
  { key: "aufgaben", label: "Aufgaben", icon: "tasks" },
  { key: "anwendung", label: "Anwendung", icon: "tool" },
  { key: "pruefung", label: "Prüfung", icon: "award" }
];

function GovernedNotice({ label }) {
  return (
    <div className="empty-pane">
      {label} sind pro Unterthema organisiert. Wähle unten ein Unterthema aus, um dort Theorie, Karteikarten, Aufgaben, Anwendung und Prüfung zu sehen.
    </div>
  );
}

export default function ModePage({
  mode,
  onModeChange,
  content,
  governedBySubtopics,
  isDone,
  onPass,
  onManualToggle,
  flashKnownMap,
  onFlashKnow,
  onFlashReset,
  notesValue,
  onNotesChange,
  chapterChecklist
}) {
  return (
    <div>
      <div className="tabbar" role="tablist">
        {MODES.map((m) => (
          <button
            key={m.key}
            type="button"
            className={"tab" + (mode === m.key ? " active" : "")}
            onClick={() => onModeChange(m.key)}
          >
            <Icon name={m.icon} size={15} />
            <span>{m.label}</span>
          </button>
        ))}
      </div>
      <div className="pane">
        {mode === "theorie" && <TheoryPane content={content} />}
        {mode === "karten" && (
          <FlashcardDeck
            cards={content.flashcards || []}
            knownMap={flashKnownMap}
            onKnow={onFlashKnow}
            onReset={onFlashReset}
          />
        )}
        {mode === "aufgaben" &&
          (governedBySubtopics ? (
            <GovernedNotice label="Aufgaben" />
          ) : (
            <ExerciseList items={content.exercises} emptyText="Für dieses Thema sind noch keine Übungsaufgaben hinterlegt." />
          ))}
        {mode === "anwendung" &&
          (governedBySubtopics ? (
            <GovernedNotice label="Anwendungen" />
          ) : (
            <ExerciseList items={content.applications} app emptyText="Für dieses Thema sind noch keine Praxis-Anwendungen hinterlegt." />
          ))}
        {mode === "pruefung" &&
          (governedBySubtopics ? (
            chapterChecklist
          ) : (
            <ExamPane content={content} isDone={isDone} onPass={onPass} onManualToggle={onManualToggle} />
          ))}
      </div>
      <Notes value={notesValue} onChange={onNotesChange} />
    </div>
  );
}
