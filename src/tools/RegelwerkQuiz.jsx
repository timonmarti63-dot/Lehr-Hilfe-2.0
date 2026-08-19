import { useMemo, useState } from "react";
import ToolHeader from "./ToolHeader.jsx";
import { centerById } from "../data/centers.js";
import { QUIZ_BANK } from "../data/quizBank.js";

const center = centerById("kalkulation-normen");

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function RegelwerkQuiz() {
  const [order, setOrder] = useState(() => shuffle(QUIZ_BANK.map((_, i) => i)));
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);

  const finished = pos >= order.length;
  const q = !finished ? QUIZ_BANK[order[pos]] : null;

  const pct = useMemo(() => (order.length ? Math.round((score / order.length) * 100) : 0), [score, order.length]);

  function pick(oi) {
    if (picked != null) return;
    setPicked(oi);
    if (oi === q.correct) setScore((s) => s + 1);
  }

  function next() {
    setPicked(null);
    setPos((p) => p + 1);
  }

  function restart() {
    setOrder(shuffle(QUIZ_BANK.map((_, i) => i)));
    setPos(0);
    setPicked(null);
    setScore(0);
  }

  return (
    <div className="tool-page">
      <ToolHeader
        center={center}
        title="Regelwerk-Quiz"
        subtitle="Normen, Sicherheitsvorschriften und Fristen im Schnelldurchlauf abfragen — sofortiges Feedback statt Karteikarten wenden."
      />

      {finished ? (
        <div className="quiz-card quiz-score">
          <div className="big">{pct}%</div>
          <p>{score} von {order.length} Fragen richtig beantwortet.</p>
          <button type="button" className="btn btn-primary" onClick={restart}>
            Neu starten (neu gemischt)
          </button>
        </div>
      ) : (
        <>
          <div className="quiz-progress">Frage {pos + 1} / {order.length} · {score} richtig bisher</div>
          <div className="quiz-card">
            <div className="quiz-question">{q.q}</div>
            <div className="quiz-options">
              {q.options.map((opt, oi) => {
                let cls = "quiz-option";
                if (picked != null) {
                  if (oi === q.correct) cls += " correct";
                  else if (oi === picked) cls += " wrong";
                }
                return (
                  <button key={oi} type="button" className={cls} onClick={() => pick(oi)}>
                    {opt}
                  </button>
                );
              })}
            </div>
            {picked != null && (
              <button type="button" className="btn btn-primary" onClick={next}>
                {pos + 1 < order.length ? "Nächste Frage" : "Ergebnis anzeigen"}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
