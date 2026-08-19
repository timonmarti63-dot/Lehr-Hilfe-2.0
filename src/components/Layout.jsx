import { NavLink, Outlet } from "react-router-dom";
import Icon from "./Icon.jsx";
import { CURRICULUM } from "../data/index.js";
import { useProgress } from "../lib/progress.jsx";
import { aggregate } from "../lib/stats.js";
import { CENTERS } from "../data/centers.js";

const ALL_ITEMS = CURRICULUM.flatMap((sem) => sem.topics.map((topic) => ({ topic })));

export default function Layout() {
  const { getTopicState } = useProgress();
  const { total, done, pct } = aggregate(ALL_ITEMS, getTopicState);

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

          <nav className="topnav">
            {CENTERS.map((c) => (
              <NavLink key={c.id} to={`/center/${c.id}`} className={({ isActive }) => (isActive ? "active" : "")}>
                {c.title.split(" ")[0]}
              </NavLink>
            ))}
          </nav>

          <div className="gauge-chip">
            <span className="gauge-ring" style={{ "--pct": pct }} />
            <span className="gauge-text">
              {pct}%
              <small>{done} / {total} Lekt.</small>
            </span>
          </div>
        </div>
      </header>

      <main className="wrap">
        <Outlet />
      </main>

      <footer className="site-footer">
        Fortschritt &amp; Notizen werden ausschliesslich lokal im Browser gespeichert (localStorage) — kein Server, kein Sync.
      </footer>
    </>
  );
}
