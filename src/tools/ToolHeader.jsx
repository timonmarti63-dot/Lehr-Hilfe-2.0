import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";

export default function ToolHeader({ center, title, subtitle }) {
  return (
    <div>
      <div className="breadcrumb">
        <Link to="/">Übersicht</Link>
        <span className="sep">/</span>
        <Link to={`/center/${center.id}`}>{center.title}</Link>
      </div>
      <div className="tool-header">
        <span className="center-icon" style={{ "--card-accent": center.accent, "--card-accent-soft": `${center.accent}1a`, background: `${center.accent}1a`, color: center.accent }}>
          <Icon name={center.icon} size={22} />
        </span>
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>
    </div>
  );
}
