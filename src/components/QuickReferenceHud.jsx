import { useState } from "react";
import Icon from "./Icon.jsx";
import { HUD_SECTIONS } from "../data/hudReference.js";

export default function QuickReferenceHud({ open, onClose }) {
  const [query, setQuery] = useState("");
  if (!open) return null;

  const q = query.trim().toLowerCase();
  const sections = q
    ? HUD_SECTIONS.map((s) => ({
        ...s,
        items: s.items.filter((it) => (it.k + " " + it.v).toLowerCase().includes(q))
      })).filter((s) => s.items.length)
    : HUD_SECTIONS;

  return (
    <div className="hud-panel" role="dialog" aria-label="Formel- und Normen-Referenz">
      <div className="hud-head">
        <span className="hud-title">
          <Icon name="book" size={15} /> Quick-Reference
        </span>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Schliessen">
          ✕
        </button>
      </div>
      <input
        className="hud-search"
        type="text"
        placeholder="Formel oder Norm suchen …"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="hud-body">
        {sections.length === 0 && <div className="empty-pane">Keine Treffer.</div>}
        {sections.map((s) => (
          <div key={s.title} className="hud-section">
            <div className="hud-section-title">{s.title}</div>
            {s.items.map((it) => (
              <div key={it.k} className="hud-item">
                <span className="hud-k">{it.k}</span>
                <span className="hud-v">{it.v}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
