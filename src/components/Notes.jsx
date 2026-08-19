import { useEffect, useRef, useState } from "react";

export default function Notes({ value, onChange }) {
  const [text, setText] = useState(value || "");
  const [showSaved, setShowSaved] = useState(false);
  const timer = useRef(null);
  const hideTimer = useRef(null);

  useEffect(() => setText(value || ""), [value]);

  function handleChange(e) {
    const v = e.target.value;
    setText(v);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      onChange(v);
      setShowSaved(true);
      clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(() => setShowSaved(false), 1400);
    }, 400);
  }

  return (
    <div className="notes-section">
      <div className="notes-label">
        <span>Eigene Notizen &amp; Unterrichtsstoff</span>
        <span className={"savehint" + (showSaved ? " show" : "")}>gespeichert</span>
      </div>
      <textarea
        className="notes"
        placeholder="Füge hier eigenen Unterrichtsstoff, Merksätze, Links oder Beispiele ein …"
        value={text}
        onChange={handleChange}
      />
    </div>
  );
}
