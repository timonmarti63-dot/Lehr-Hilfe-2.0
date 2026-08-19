import { useState } from "react";
import ExerciseList from "./ExerciseList.jsx";

function PassedBanner({ hasAny, onRetry, onUndo, detail }) {
  return (
    <div>
      <div className="exam-banner">
        Bestanden ✓{detail ? ` — ${detail}` : ""} — dieser Teil ist abgeschlossen.
      </div>
      <div className="exam-pass-actions">
        {hasAny && (
          <button type="button" className="btn" onClick={onRetry}>
            Nochmals üben
          </button>
        )}
        <button
          type="button"
          className="btn btn-undo"
          onClick={() => {
            if (window.confirm("Diesen Teil wirklich wieder als offen markieren? Der Abschluss wird zurückgesetzt, deine Notizen bleiben erhalten.")) {
              onUndo();
            }
          }}
        >
          Fälschlicherweise abgeschlossen? Rückgängig machen
        </button>
      </div>
    </div>
  );
}

function McExamForm({ exam, onPassed }) {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null); // { correct, total, marks: {qi: bool} }

  function submit() {
    const total = exam.length;
    let correct = 0;
    let unanswered = false;
    const marks = {};
    exam.forEach((q, qi) => {
      const picked = answers[qi];
      if (picked == null) {
        unanswered = true;
        return;
      }
      if (picked === q.correct) {
        correct++;
        marks[qi] = "correct";
      } else {
        marks[qi] = "wrong";
      }
    });
    if (unanswered) {
      setResult({ warn: "Bitte beantworte alle Fragen, bevor du auswertest." });
      return;
    }
    const threshold = Math.floor(total / 2) + 1;
    if (correct >= threshold) {
      onPassed(`${correct} / ${total} richtig`);
    } else {
      setResult({ marks, fail: `Noch nicht bestanden — ${correct} / ${total} richtig (nötig: ${threshold}). Richtige/falsche Antworten sind markiert, versuch es nochmal.` });
    }
  }

  return (
    <div>
      <div className="exam-intro">{exam.length} Fragen · bestanden ab mehr als der Hälfte richtig.</div>
      {exam.map((q, qi) => (
        <div key={qi} className={"exam-question" + (result?.marks?.[qi] ? ` ${result.marks[qi]}` : "")}>
          <div className="exam-q-text">{qi + 1}. {q.q}</div>
          <div className="exam-options">
            {q.options.map((opt, oi) => (
              <label key={oi} className="exam-option">
                <input
                  type="radio"
                  name={`exq${qi}`}
                  checked={answers[qi] === oi}
                  onChange={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
      <button type="button" className="btn btn-primary" onClick={submit}>
        Prüfung auswerten
      </button>
      {result?.warn && <div className="exam-result warn">{result.warn}</div>}
      {result?.fail && <div className="exam-result fail">{result.fail}</div>}
    </div>
  );
}

function OpenExamForm({ examOpen, onPassed }) {
  const [score, setScore] = useState("");
  const [result, setResult] = useState(null);

  function submit() {
    const raw = String(score).trim();
    if (raw === "" || isNaN(raw)) {
      setResult({ warn: "Bitte trage deine erreichte Punktzahl ein." });
      return;
    }
    const val = Math.max(0, Math.min(examOpen.totalPoints, Math.round(Number(raw))));
    if (val >= examOpen.passPoints) {
      onPassed(`${val} / ${examOpen.totalPoints} Punkte`);
    } else {
      setResult({ fail: `Noch nicht bestanden — ${val} / ${examOpen.totalPoints} Punkte (nötig: ${examOpen.passPoints}). Sieh dir die Musterlösungen nochmal an und versuch es erneut.` });
    }
  }

  return (
    <div>
      <div className="exam-intro">
        {examOpen.timeMin} Min · {examOpen.totalPoints} Punkte total · bestanden ab {examOpen.passPoints} Punkten
        {" "}({Math.round((examOpen.passPoints / examOpen.totalPoints) * 100)}%).
      </div>
      {examOpen.parts.map((part, pi) => (
        <div key={pi}>
          <div className="exam-part-title">{part.title}</div>
          <ExerciseList
            items={part.questions.map((q) => ({ task: q.q, answer: q.answer, points: q.points }))}
            emptyText=""
          />
        </div>
      ))}
      <div className="score-entry">
        <label htmlFor="examScore">Deine erreichte Punktzahl (0–{examOpen.totalPoints})</label>
        <div className="score-entry-row">
          <input
            id="examScore"
            type="number"
            min="0"
            max={examOpen.totalPoints}
            step="1"
            value={score}
            onChange={(e) => setScore(e.target.value)}
          />
          <button type="button" className="btn btn-primary" onClick={submit}>
            Auswerten
          </button>
        </div>
        <div className="score-entry-hint">
          Selbsteinschätzung anhand der Musterlösungen oben — vergib die Punkte ehrlich, so bringt dir die Prüfung am meisten.
        </div>
      </div>
      {result?.warn && <div className="exam-result warn">{result.warn}</div>}
      {result?.fail && <div className="exam-result fail">{result.fail}</div>}
    </div>
  );
}

// content: topic or subtopic object ({ exam?, examOpen? }).
// isDone / onPass(detail) / onManualToggle(bool) mirror the v1 completion API.
export default function ExamPane({ content, isDone, onPass, onManualToggle }) {
  const [localPassed, setLocalPassed] = useState(null); // { detail } once passed this session
  const hasAny = (content.exam && content.exam.length) || content.examOpen;
  const [formKey, setFormKey] = useState(0);

  const passed = isDone || localPassed;

  function handlePassed(detail) {
    onManualToggle(true);
    onPass();
    setLocalPassed({ detail });
  }

  function handleUndo() {
    onManualToggle(false);
    setLocalPassed(null);
    setFormKey((k) => k + 1);
  }

  if (passed) {
    return (
      <PassedBanner
        hasAny={hasAny}
        detail={localPassed?.detail}
        onRetry={() => {
          setLocalPassed(null);
          setFormKey((k) => k + 1);
        }}
        onUndo={handleUndo}
      />
    );
  }

  if (content.examOpen) return <OpenExamForm key={formKey} examOpen={content.examOpen} onPassed={handlePassed} />;
  if (content.exam && content.exam.length) return <McExamForm key={formKey} exam={content.exam} onPassed={handlePassed} />;

  return (
    <div>
      <div className="empty-pane">Für dieses Thema ist noch keine Prüfung hinterlegt.</div>
      <button
        type="button"
        className="btn"
        style={{ marginTop: 12 }}
        onClick={() => {
          onManualToggle(true);
          onPass();
          setLocalPassed({ detail: null });
        }}
      >
        Als abgeschlossen markieren
      </button>
    </div>
  );
}
