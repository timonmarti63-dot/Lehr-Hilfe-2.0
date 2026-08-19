import { useEffect, useMemo, useState } from "react";
import Icon from "./Icon.jsx";

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function FlashcardDeck({ cards, knownMap, onKnow, onReset }) {
  const [order, setOrder] = useState(() => shuffle(cards.map((_, i) => i).filter((i) => !knownMap[i])));
  const [pos, setPos] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const knownCount = useMemo(() => cards.reduce((n, _, i) => n + (knownMap[i] ? 1 : 0), 0), [cards, knownMap]);

  useEffect(() => {
    // if the current card just got marked known elsewhere, keep pos in range
    if (pos >= order.length && order.length) setPos(0);
  }, [order, pos]);

  if (!cards.length) {
    return <div className="empty-pane">Für dieses Thema gibt es noch keine Karteikarten.</div>;
  }

  function rebuild() {
    setOrder(shuffle(cards.map((_, i) => i).filter((i) => !knownMap[i])));
    setPos(0);
    setRevealed(false);
  }

  function next(markKnown) {
    const idx = order[pos];
    if (markKnown) {
      onKnow(idx, true);
      const newOrder = order.slice(0, pos).concat(order.slice(pos + 1));
      setOrder(newOrder);
      setPos((p) => (p >= newOrder.length ? 0 : p));
    } else {
      setPos((p) => (p + 1 >= order.length ? 0 : p + 1));
    }
    setRevealed(false);
  }

  const done = order.length === 0;
  const card = !done ? cards[order[pos]] : null;

  return (
    <div>
      <div className="flash-head">
        <span className="flash-title">Karteikarten</span>
        <span className="flash-progress">{knownCount} / {cards.length} gewusst</span>
      </div>
      <div className={"flashcard" + (revealed ? " flipped" : "")}>
        {done ? (
          <>
            <div className="flashcard-label">Runde geschafft</div>
            <div className="flashcard-text">
              {knownCount === cards.length
                ? "Alle Karten dieses Themas sind als „gewusst“ markiert. Mit Zurücksetzen kannst du erneut starten."
                : "Alle offenen Karten dieser Runde wurden gezeigt. Mischen startet eine neue Runde mit den verbleibenden Karten."}
            </div>
          </>
        ) : (
          <>
            <div className="flashcard-label">{revealed ? "Antwort" : `Frage ${pos + 1} / ${order.length}`}</div>
            <div className="flashcard-text">{revealed ? card.a : card.q}</div>
          </>
        )}
      </div>
      <div className="flash-controls">
        {!done && !revealed && (
          <button type="button" className="btn" onClick={() => setRevealed(true)}>
            Antwort zeigen
          </button>
        )}
        {!done && revealed && (
          <>
            <button type="button" className="btn" onClick={() => next(true)}>
              <Icon name="check" size={14} /> Weiss ich
            </button>
            <button type="button" className="btn" onClick={() => next(false)}>
              Nochmal üben
            </button>
          </>
        )}
        <button type="button" className="btn" onClick={rebuild}>
          <Icon name="shuffle" size={14} /> Mischen
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => {
            onReset();
            rebuild();
          }}
        >
          <Icon name="reset" size={14} /> Zurücksetzen
        </button>
      </div>
    </div>
  );
}
