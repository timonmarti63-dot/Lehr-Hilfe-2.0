import { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import Icon from "./Icon.jsx";
import QuickReferenceHud from "./QuickReferenceHud.jsx";
import ActivitySidebar from "./ActivitySidebar.jsx";
import { CURRICULUM } from "../data/index.js";
import { useProgress } from "../lib/progress.jsx";
import { aggregate } from "../lib/stats.js";
import { CENTERS } from "../data/centers.js";
import { useFocusMode, useTheme } from "../lib/uiPrefs.js";
import { recordActivityToday } from "../lib/activity.js";

const ALL_ITEMS = CURRICULUM.flatMap((sem) => sem.topics.map((topic) => ({ topic })));

const THEME_ICON = { system: "monitor", light: "sun", dark: "moon" };
const THEME_LABEL = { system: "System", light: "Hell", dark: "Dunkel" };

export default function Layout() {
  const { getTopicState } = useProgress();
  const { total, done, pct } = aggregate(ALL_ITEMS, getTopicState);
  const { theme, cycleTheme } = useTheme();
  const { focus, toggleFocus } = useFocusMode();
  const [hudOpen, setHudOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    recordActivityToday();
  }, []);

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <NavLink to="/" className="brand">
            <span className="brand-mark">
              <Icon name="pencil-ruler" size={17} />
            </span>
            <span className="brand-name">
              Lehr-Hilfe 2.0
              <small>Metallbaukonstrukteur/in EFZ</small>
            </span>
          </NavLink>

          <nav className="topnav focus-hide">
            {CENTERS.map((c) => (
              <NavLink key={c.id} to={`/center/${c.id}`} className={({ isActive }) => (isActive ? "active" : "")}>
                {c.title.split(" ")[0]}
              </NavLink>
            ))}
            <NavLink to="/skill-tree" className={({ isActive }) => (isActive ? "active" : "")}>
              Skill-Tree
            </NavLink>
          </nav>

          <div className="topbar-actions">
            <button type="button" className="icon-btn focus-hide" onClick={cycleTheme} title={`Theme: ${THEME_LABEL[theme]}`}>
              <Icon name={THEME_ICON[theme]} size={15} />
            </button>
            <button
              type="button"
              className={"icon-btn" + (focus ? " active-toggle" : "")}
              onClick={toggleFocus}
              title={focus ? "Fokus-Modus verlassen" : "Fokus-Modus"}
            >
              <Icon name="focus" size={15} />
            </button>
            <button type="button" className="icon-btn focus-hide" onClick={() => setSidebarOpen(true)} title="Aktivität">
              <Icon name="award" size={15} />
            </button>
            <button type="button" className="btn hud-toggle-btn focus-hide" onClick={() => setHudOpen(true)}>
              <Icon name="book" size={14} /> HUD
            </button>

            <div className="gauge-chip focus-hide">
              <span className="gauge-ring" style={{ "--pct": pct }} />
              <span className="gauge-text">
                {pct}%
                <small>{done} / {total} Lekt.</small>
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="wrap">
        <Outlet />
      </main>

      <footer className="site-footer focus-hide">
        Fortschritt &amp; Notizen werden ausschliesslich lokal im Browser gespeichert (localStorage) — kein Server, kein Sync.
      </footer>

      <QuickReferenceHud open={hudOpen} onClose={() => setHudOpen(false)} />
      <ActivitySidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {(hudOpen || sidebarOpen) && <div className="scrim" onClick={() => { setHudOpen(false); setSidebarOpen(false); }} />}
    </>
  );
}
