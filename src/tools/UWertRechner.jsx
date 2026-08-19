import { useMemo, useState } from "react";
import ToolHeader from "./ToolHeader.jsx";
import Icon from "../components/Icon.jsx";
import { centerById } from "../data/centers.js";

const center = centerById("bauphysik-werkstoff");
const RSI = 0.13;
const RSE = 0.04;

const PRESETS = [
  { name: "Beton", lambda: 2.1 },
  { name: "Backstein", lambda: 0.5 },
  { name: "Steinwolle", lambda: 0.04 },
  { name: "EPS", lambda: 0.035 },
  { name: "Verputz", lambda: 0.87 },
  { name: "Stahl", lambda: 50 },
  { name: "Aluminium", lambda: 200 }
];

let uid = 0;
function newLayer(name = "", s = "100", lambda = "0.04") {
  uid += 1;
  return { id: uid, name, s, lambda };
}

export default function UWertRechner() {
  const [layers, setLayers] = useState([
    newLayer("Backstein", "150", "0.5"),
    newLayer("Steinwolle", "100", "0.04"),
    newLayer("Verputz", "15", "0.87")
  ]);

  function updateLayer(id, field, value) {
    setLayers((ls) => ls.map((l) => (l.id === id ? { ...l, [field]: value } : l)));
  }
  function removeLayer(id) {
    setLayers((ls) => ls.filter((l) => l.id !== id));
  }
  function addLayer() {
    setLayers((ls) => [...ls, newLayer()]);
  }

  const result = useMemo(() => {
    let R = 0;
    let ok = true;
    const rows = layers.map((l) => {
      const sM = parseFloat(String(l.s).replace(",", ".")) / 1000; // mm -> m
      const lambda = parseFloat(String(l.lambda).replace(",", "."));
      if (!(sM > 0) || !(lambda > 0)) {
        ok = false;
        return { ...l, r: null };
      }
      const r = sM / lambda;
      R += r;
      return { ...l, r };
    });
    if (!layers.length) ok = false;
    const RT = ok ? RSI + R + RSE : null;
    const U = ok && RT ? 1 / RT : null;
    return { rows, R, RT, U, ok };
  }, [layers]);

  return (
    <div className="tool-page">
      <ToolHeader
        center={center}
        title="U-Wert-Simulator"
        subtitle="Schichtaufbau einer Wand definieren (Dicke + Wärmeleitfähigkeit λ pro Schicht) und den Wärmedurchgangskoeffizienten U live berechnen."
      />

      <div className="tool-grid">
        <div className="pane">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 90px 90px 32px", gap: 8, marginBottom: 8, fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--ink-faint)", textTransform: "uppercase", letterSpacing: ".06em" }}>
            <span>Schicht</span>
            <span>s [mm]</span>
            <span>λ [W/mK]</span>
            <span />
          </div>
          {layers.map((l) => (
            <div key={l.id} className="layer-row">
              <input
                type="text"
                placeholder="Baustoff"
                value={l.name}
                onChange={(e) => updateLayer(l.id, "name", e.target.value)}
                list="uwert-presets"
              />
              <input
                type="text"
                inputMode="decimal"
                value={l.s}
                onChange={(e) => updateLayer(l.id, "s", e.target.value)}
              />
              <input
                type="text"
                inputMode="decimal"
                value={l.lambda}
                onChange={(e) => updateLayer(l.id, "lambda", e.target.value)}
              />
              <button type="button" className="icon-btn" onClick={() => removeLayer(l.id)} aria-label="Schicht entfernen">
                <Icon name="trash" size={14} />
              </button>
            </div>
          ))}
          <datalist id="uwert-presets">
            {PRESETS.map((p) => (
              <option key={p.name} value={p.name} />
            ))}
          </datalist>
          <button type="button" className="btn" onClick={addLayer}>
            <Icon name="plus" size={14} /> Schicht hinzufügen
          </button>

          <div className="note-box" style={{ marginTop: 16 }}>
            <span className="note-label">Richtwerte λ</span>
            <span>{PRESETS.map((p) => `${p.name}: ${p.lambda}`).join(" · ")} [W/mK]</span>
          </div>
        </div>

        <div className="pane">
          {result.ok ? (
            <>
              <div className="result-card">
                <div className="label">U-Wert</div>
                <div className="value">{result.U.toFixed(3)} <small>W/(m²·K)</small></div>
              </div>
              <div className="result-card">
                <div className="label">Gesamtwiderstand RT</div>
                <div className="value">{result.RT.toFixed(3)} <small>m²K/W</small></div>
              </div>
              <div className="formula-box">
                {result.rows.map((r) => `R(${r.name || "Schicht"}) = ${(parseFloat(String(r.s).replace(",", ".")) / 1000).toFixed(3)}m / ${r.lambda} = ${r.r.toFixed(3)} m²K/W`).join("\n")}
                {`\n\nΣR = ${result.R.toFixed(3)} m²K/W
RT = Rsi + ΣR + Rse = ${RSI} + ${result.R.toFixed(3)} + ${RSE} = ${result.RT.toFixed(3)} m²K/W
U = 1 / RT = ${result.U.toFixed(3)} W/(m²K)`}
              </div>
              <div className="theory-table-wrap">
                <table className="theory-table">
                  <thead>
                    <tr><th>Grenzwert</th><th>SIA 180</th><th>MINERGIE</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Vertikale Wand</td><td>0,4 W/m²K</td><td>0,15 W/m²K</td></tr>
                  </tbody>
                </table>
              </div>
              <p style={{ fontSize: 12.5, color: result.U <= 0.4 ? "var(--success)" : "var(--danger)", fontWeight: 600 }}>
                {result.U <= 0.15
                  ? "Erfüllt SIA 180 und MINERGIE."
                  : result.U <= 0.4
                  ? "Erfüllt SIA 180, aber nicht den MINERGIE-Grenzwert."
                  : "Erfüllt weder SIA 180 noch MINERGIE — mehr Dämmung nötig."}
              </p>
            </>
          ) : (
            <div className="empty-pane">Mindestens eine Schicht mit gültiger Dicke (&gt; 0 mm) und λ (&gt; 0 W/mK) angeben.</div>
          )}
        </div>
      </div>
    </div>
  );
}
