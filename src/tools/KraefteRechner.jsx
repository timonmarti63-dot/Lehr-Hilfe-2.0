import { useMemo, useState } from "react";
import ToolHeader from "./ToolHeader.jsx";
import { centerById } from "../data/centers.js";

const center = centerById("mathe-statik");
const W = 560;
const H_BEAM = 60;
const MARGIN = 40;

function BeamDiagram({ L, a, F, RA, RB, Mmax }) {
  const scale = (W - 2 * MARGIN) / L;
  const x = (v) => MARGIN + v * scale;
  const loadX = x(a);

  // Shear diagram points (V positive up-left convention): RA from 0..a, -RB from a..L
  const shearH = 60, shearMid = shearH / 2;
  const shearScale = Math.max(Math.abs(RA), Math.abs(RB)) || 1;
  const vA = (RA / shearScale) * (shearH / 2 - 4);
  const vB = (-RB / shearScale) * (shearH / 2 - 4);

  // Moment diagram (parabola-free, linear segments): peak Mmax at x=a
  const momH = 70;
  const peakY = momH - 6;

  return (
    <svg viewBox={`0 0 ${W} 260`} width="100%" role="img" aria-label="Balken mit Auflagerreaktionen, Querkraft- und Momentenverlauf">
      {/* Beam */}
      <line x1={MARGIN} y1={H_BEAM} x2={W - MARGIN} y2={H_BEAM} stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
      {/* Supports */}
      <polygon points={`${MARGIN},${H_BEAM} ${MARGIN - 10},${H_BEAM + 16} ${MARGIN + 10},${H_BEAM + 16}`} fill="var(--c-mathe)" />
      <polygon points={`${W - MARGIN},${H_BEAM} ${W - MARGIN - 10},${H_BEAM + 16} ${W - MARGIN + 10},${H_BEAM + 16}`} fill="var(--c-mathe)" />
      <text x={MARGIN} y={H_BEAM + 32} textAnchor="middle" fontSize="11" fill="var(--ink-faint)" fontFamily="var(--font-mono)">A</text>
      <text x={W - MARGIN} y={H_BEAM + 32} textAnchor="middle" fontSize="11" fill="var(--ink-faint)" fontFamily="var(--font-mono)">B</text>
      {/* Load arrow */}
      <line x1={loadX} y1={H_BEAM - 34} x2={loadX} y2={H_BEAM - 2} stroke="var(--c-skizzier)" strokeWidth="3" markerEnd="url(#arrow)" />
      <text x={loadX} y={H_BEAM - 40} textAnchor="middle" fontSize="12" fill="var(--c-skizzier)" fontWeight="700" fontFamily="var(--font-mono)">F = {F} kN</text>
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="var(--c-skizzier)" />
        </marker>
      </defs>
      {/* Reaction labels */}
      <text x={MARGIN} y={H_BEAM + 46} textAnchor="middle" fontSize="11" fill="var(--c-mathe)" fontFamily="var(--font-mono)">RA={RA.toFixed(2)}</text>
      <text x={W - MARGIN} y={H_BEAM + 46} textAnchor="middle" fontSize="11" fill="var(--c-mathe)" fontFamily="var(--font-mono)">RB={RB.toFixed(2)}</text>

      {/* Shear diagram */}
      <g transform={`translate(0,${H_BEAM + 60})`}>
        <text x={MARGIN} y={-6} fontSize="10.5" fill="var(--ink-faint)" fontFamily="var(--font-mono)">QUERKRAFT V [kN]</text>
        <line x1={MARGIN} y1={shearMid} x2={W - MARGIN} y2={shearMid} stroke="var(--line)" strokeWidth="1" />
        <path
          d={`M ${MARGIN} ${shearMid} L ${MARGIN} ${shearMid - vA} L ${loadX} ${shearMid - vA} L ${loadX} ${shearMid - vB} L ${W - MARGIN} ${shearMid - vB} L ${W - MARGIN} ${shearMid}`}
          fill="color-mix(in srgb, var(--c-bauphysik) 20%, transparent)"
          stroke="var(--c-bauphysik)"
          strokeWidth="2"
        />
      </g>

      {/* Moment diagram */}
      <g transform={`translate(0,${H_BEAM + 60 + shearH + 34})`}>
        <text x={MARGIN} y={-6} fontSize="10.5" fill="var(--ink-faint)" fontFamily="var(--font-mono)">MOMENT M [kNm]</text>
        <line x1={MARGIN} y1={0} x2={W - MARGIN} y2={0} stroke="var(--line)" strokeWidth="1" />
        <path
          d={`M ${MARGIN} 0 L ${loadX} ${peakY} L ${W - MARGIN} 0 Z`}
          fill="color-mix(in srgb, var(--c-skizzier) 20%, transparent)"
          stroke="var(--c-skizzier)"
          strokeWidth="2"
        />
        <text x={loadX} y={peakY + 16} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--c-skizzier)" fontFamily="var(--font-mono)">
          Mmax={Mmax.toFixed(2)}
        </text>
      </g>
    </svg>
  );
}

export default function KraefteRechner() {
  const [L, setL] = useState("6");
  const [F, setF] = useState("10");
  const [a, setA] = useState("2.5");

  const nL = parseFloat(L.replace(",", "."));
  const nF = parseFloat(F.replace(",", "."));
  const nA = parseFloat(a.replace(",", "."));
  const valid = nL > 0 && nF >= 0 && nA >= 0 && nA <= nL;

  const result = useMemo(() => {
    if (!valid) return null;
    const b = nL - nA;
    const RA = (nF * b) / nL;
    const RB = (nF * nA) / nL;
    const Mmax = (nF * nA * b) / nL;
    return { b, RA, RB, Mmax };
  }, [nL, nF, nA, valid]);

  return (
    <div className="tool-page">
      <ToolHeader
        center={center}
        title="Kräfte-Rechner"
        subtitle="Einfacher Balken auf zwei Stützen mit einer Einzellast — Auflagerreaktionen, Querkraft- und Momentenverlauf live berechnet und gezeichnet."
      />

      <div className="tool-grid">
        <div className="pane">
          <div className="field-row">
            <label htmlFor="kr-L">Balkenlänge L [m]</label>
            <input id="kr-L" type="text" inputMode="decimal" value={L} onChange={(e) => setL(e.target.value)} />
          </div>
          <div className="field-row">
            <label htmlFor="kr-F">Einzellast F [kN]</label>
            <input id="kr-F" type="text" inputMode="decimal" value={F} onChange={(e) => setF(e.target.value)} />
          </div>
          <div className="field-row">
            <label htmlFor="kr-a">Abstand a der Last vom Auflager A [m]</label>
            <input id="kr-a" type="text" inputMode="decimal" value={a} onChange={(e) => setA(e.target.value)} />
          </div>
          {!valid && (
            <div className="empty-pane">Bitte gültige Werte eingeben: L &gt; 0, 0 ≤ a ≤ L, F ≥ 0.</div>
          )}
          {result && (
            <>
              <div className="result-card">
                <div className="label">Auflagerreaktion A</div>
                <div className="value">{result.RA.toFixed(2)} <small>kN</small></div>
              </div>
              <div className="result-card">
                <div className="label">Auflagerreaktion B</div>
                <div className="value">{result.RB.toFixed(2)} <small>kN</small></div>
              </div>
              <div className="result-card">
                <div className="label">Maximales Moment (bei x = a)</div>
                <div className="value">{result.Mmax.toFixed(2)} <small>kNm</small></div>
              </div>
              <div className="formula-box">
                {`b = L − a = ${result.b.toFixed(2)} m
RA = F·b / L = ${nF}·${result.b.toFixed(2)} / ${nL} = ${result.RA.toFixed(2)} kN
RB = F·a / L = ${nF}·${nA} / ${nL} = ${result.RB.toFixed(2)} kN
Mmax = RA·a = F·a·b / L = ${result.Mmax.toFixed(2)} kNm`}
              </div>
            </>
          )}
        </div>

        <div className="pane">{result && <BeamDiagram L={nL} a={nA} F={nF} RA={result.RA} RB={result.RB} Mmax={result.Mmax} />}</div>
      </div>

      <div className="note-box" style={{ marginTop: 20 }}>
        <span className="note-label">Grenzen dieses Tools</span>
        <span>
          Aktuell nur für den Grundfall „beidseitig gelenkig gelagerter Balken mit einer Einzellast“ (Semester 2, Auflager/Querkraft/Moment).
          Streckenlasten, mehrere Lasten und Kragarme folgen in einer späteren Ausbaustufe.
        </span>
      </div>
    </div>
  );
}
