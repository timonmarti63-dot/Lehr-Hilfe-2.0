// The 4 thematic "Centers" that group the 12 Themenbereiche (TB1–TB12) of
// the curriculum into practice-oriented learning zones, each with its own
// flagship interactive tool.
export const CENTERS = [
  {
    id: "mathe-statik",
    title: "Mathematik- und Statik-Center",
    subtitle: "Algebra, Trigonometrie, Massberechnungen, Statik und Festigkeitslehre",
    description: "Die rechenintensivsten Fächer der Ausbildung: von den Grundlagen (Algebra, Trigonometrie) bis zu statischen Systemen, Auflagerkräften und der Festigkeitslehre.",
    tbs: ["TB3", "TB8"],
    accent: "#7C3AED",
    icon: "sigma",
    tool: { id: "kraefte-rechner", label: "Kräfte-Rechner", path: "/tools/kraefte-rechner", tagline: "Auflagerreaktionen, Querkraft- und Momentenverlauf eines Balkens live berechnen." }
  },
  {
    id: "skizzier-studio",
    title: "Interaktives Skizzier-Studio",
    subtitle: "Treppen, Geländer, Fenster, Türen, Fassaden, Vordächer und Stahlbau",
    description: "Skizzieren (TB6) zieht sich mit hohem Stundenanteil durch alle 4 Semester – von Standardbaugruppen bis zu anspruchsvollen Fassaden- und Stahlbaukonstruktionen.",
    tbs: ["TB6"],
    accent: "#EA580C",
    icon: "pencil-ruler",
    tool: { id: "skizzier-board", label: "Skizzier-Board", path: "/tools/skizzier-board", tagline: "Freihand skizzieren, wie im Unterricht – digital, mit Raster und Massstab-Hilfe." }
  },
  {
    id: "bauphysik-werkstoff",
    title: "Bauphysik- und Werkstoff-Labor",
    subtitle: "Wärme, U-Wert, Feuchtigkeit, Akustik, Oberflächen und Werkstoffe",
    description: "Das physikalische Verhalten von Bauteilen und Materialien greifbar gemacht: Wärmedurchgang, Feuchteschutz, Schallschutz und Materialeigenschaften.",
    tbs: ["TB5", "TB7", "TB9", "TB10"],
    accent: "#2563EB",
    icon: "layers",
    tool: { id: "u-wert-rechner", label: "U-Wert-Simulator", path: "/tools/u-wert-rechner", tagline: "Schichtaufbau einer Wand definieren und U-Wert live berechnen." }
  },
  {
    id: "kalkulation-normen",
    title: "Kalkulations- und Normen-Dashboard",
    subtitle: "Sicherheit, Normen, Kalkulation, Arbeitsabläufe und Wartung",
    description: "Die administrativen und planerischen Abläufe des Berufs: Normen und Sicherheitsvorschriften kennen, kalkulieren und Prozesse von der Materiallieferung bis zur Montage im Griff haben.",
    tbs: ["TB1", "TB2", "TB4", "TB11", "TB12"],
    accent: "#059669",
    icon: "clipboard-check",
    tool: { id: "regelwerk-quiz", label: "Regelwerk-Quiz", path: "/tools/regelwerk-quiz", tagline: "Normen, Sicherheitsvorschriften und Fristen im Schnelldurchlauf abfragen." }
  }
];

export function centerForTb(tb) {
  return CENTERS.find((c) => c.tbs.includes(tb)) || null;
}

export function centerById(id) {
  return CENTERS.find((c) => c.id === id) || null;
}
