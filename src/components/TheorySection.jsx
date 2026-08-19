export default function TheorySection({ sec }) {
  switch (sec.type) {
    case "h":
      return <div className="theory-h">{sec.text}</div>;
    case "p":
      return <p className="theory-p">{sec.text}</p>;
    case "code":
      return <div className="formula-box">{sec.text}</div>;
    case "note":
      return (
        <div className={"note-box" + (sec.tone === "warn" ? " warn" : "")}>
          <span className="note-label">{sec.tone === "warn" ? "Achtung" : "Merksatz"}</span>
          <span>{sec.text}</span>
        </div>
      );
    case "list":
      return (
        <ul className="theory-list">
          {sec.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="theory-table-wrap">
          <table className="theory-table">
            <thead>
              <tr>
                {sec.headers.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sec.rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((c, ci) => (
                    <td key={ci}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}

export function TheoryPane({ content }) {
  const sections = content.theorySections;
  return (
    <div>
      {sections && sections.length ? (
        sections.map((sec, i) => <TheorySection key={i} sec={sec} />)
      ) : (
        <p className="theory-p">
          {content.explain || "Für dieses Thema ist noch keine Theorie hinterlegt."}
        </p>
      )}
      {!sections && content.formulas ? <div className="formula-box">{content.formulas}</div> : null}
      {content.method ? (
        <div className="note-box">
          <span className="note-label">Lernmethode</span>
          <span>{content.method}</span>
        </div>
      ) : null}
    </div>
  );
}
