import { useCallback, useEffect, useRef, useState } from "react";
import ToolHeader from "./ToolHeader.jsx";
import Icon from "../components/Icon.jsx";
import { centerById } from "../data/centers.js";

const center = centerById("skizzier-studio");
const COLORS = ["#171923", "#DC2626", "#2563EB", "#059669", "#EA580C"];
const GRID_SIZE = 20;

function drawGrid(ctx, w, h) {
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "#E7E9EE";
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += GRID_SIZE) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += GRID_SIZE) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(w, y + 0.5);
    ctx.stroke();
  }
}

export default function SkizzierBoard() {
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const undoStack = useRef([]);
  const [color, setColor] = useState(COLORS[0]);
  const [tool, setTool] = useState("pen"); // pen | eraser
  const [width, setWidth] = useState(2.5);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    drawGrid(ctx, rect.width, rect.height);
  }, []);

  useEffect(() => {
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [resize]);

  function getPos(e) {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function pushUndo() {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    undoStack.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    if (undoStack.current.length > 25) undoStack.current.shift();
    void dpr;
  }

  function onPointerDown(e) {
    e.target.setPointerCapture(e.pointerId);
    pushUndo();
    drawing.current = true;
    last.current = getPos(e);
  }

  function onPointerMove(e) {
    if (!drawing.current) return;
    const pos = getPos(e);
    const ctx = canvasRef.current.getContext("2d");
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.strokeStyle = tool === "eraser" ? "#ffffff" : color;
    ctx.lineWidth = tool === "eraser" ? width * 6 : width;
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    last.current = pos;
  }

  function onPointerUp() {
    drawing.current = false;
  }

  function undo() {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const prev = undoStack.current.pop();
    if (prev) ctx.putImageData(prev, 0, 0);
  }

  function clearAll() {
    pushUndo();
    resize();
  }

  return (
    <div className="tool-page">
      <ToolHeader
        center={center}
        title="Skizzier-Board"
        subtitle="Freihand skizzieren wie im Unterricht — mit Raster als Massstab-Hilfe, direkt im Browser."
      />

      <div className="tool-toolbar">
        {COLORS.map((c) => (
          <button
            key={c}
            type="button"
            className={"swatch" + (tool === "pen" && color === c ? " active" : "")}
            style={{ background: c }}
            aria-label={`Farbe ${c}`}
            onClick={() => {
              setColor(c);
              setTool("pen");
            }}
          />
        ))}
        <button type="button" className={"btn" + (tool === "eraser" ? " btn-primary" : "")} onClick={() => setTool("eraser")}>
          Radiergummi
        </button>
        <span className="field-row" style={{ margin: 0, flexDirection: "row", alignItems: "center", gap: 8 }}>
          <label htmlFor="sb-width" style={{ margin: 0 }}>Strichstärke</label>
          <input
            id="sb-width"
            type="range"
            min="1"
            max="8"
            step="0.5"
            value={width}
            onChange={(e) => setWidth(parseFloat(e.target.value))}
          />
        </span>
        <button type="button" className="btn" onClick={undo}>
          <Icon name="reset" size={14} /> Rückgängig
        </button>
        <button type="button" className="btn btn-danger" onClick={clearAll}>
          <Icon name="trash" size={14} /> Löschen
        </button>
      </div>

      <canvas
        ref={canvasRef}
        className="sketch-canvas"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      />

      <div className="note-box" style={{ marginTop: 20 }}>
        <span className="note-label">Hinweis</span>
        <span>
          Dieses Board ist bewusst simpel gehalten (Freihandlinie, kein Snapping/keine Formen) — passend zur Regel aus dem
          Unterricht: „Skizziert wird ohne Zeichnungsbrett, von Hand“. Für massstäbliche Konstruktionsaufgaben bleibt das
          Papier das Hauptwerkzeug; dieses Board eignet sich für schnelle Skizzen und zum Wiederholen von Bauteilformen.
          Zeichnungen werden nicht gespeichert — ein Reload leert das Board.
        </span>
      </div>
    </div>
  );
}
