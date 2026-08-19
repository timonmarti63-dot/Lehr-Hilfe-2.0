// Quick-Reference HUD content. Every entry mirrors a formula or norm already
// verified and used elsewhere in the app (KraefteRechner, UWertRechner, the
// curriculum's own theorySections) — nothing new is asserted here.
export const HUD_SECTIONS = [
  {
    title: "Trigonometrie",
    items: [
      { k: "sin α", v: "Gegenkathete / Hypotenuse" },
      { k: "cos α", v: "Ankathete / Hypotenuse" },
      { k: "tan α", v: "Gegenkathete / Ankathete" },
      { k: "Sinussatz", v: "a / sin α = b / sin β = c / sin γ" },
      { k: "Kosinussatz", v: "c² = a² + b² − 2ab·cos γ" }
    ]
  },
  {
    title: "Statik: Balken mit Einzellast",
    items: [
      { k: "Auflager A", v: "RA = F·b / L" },
      { k: "Auflager B", v: "RB = F·a / L" },
      { k: "Max. Moment", v: "Mmax = RA·a = F·a·b / L" }
    ]
  },
  {
    title: "Treppenbau",
    items: [
      { k: "Schrittmassformel", v: "2·S + A = 59–65 cm (Ziel 63 cm)" },
      { k: "Bequemlichkeitsformel", v: "A − S = 12 cm" },
      { k: "Sicherheitsformel", v: "A + S = 46 cm" },
      { k: "Zweckmässige Auftrittsbreite", v: "27–33 cm" }
    ]
  },
  {
    title: "Bauphysik: U-Wert",
    items: [
      { k: "Schichtwiderstand", v: "R = s / λ" },
      { k: "Gesamtwiderstand", v: "RT = Rsi + ΣR + Rse  (Rsi=0,13 · Rse=0,04)" },
      { k: "U-Wert", v: "U = 1 / RT   [W/(m²·K)]" },
      { k: "Wärmestrom", v: "Φ = U · A · ΔT" },
      { k: "Wärmeausdehnung", v: "Δl = l0 · αl · ΔT" }
    ]
  },
  {
    title: "SIA-Normen & Regelwerke",
    items: [
      { k: "SIA 400", v: "Planbearbeitung im Hochbau" },
      { k: "SIA 358", v: "Geländer und Brüstungen" },
      { k: "SIA 118 / OR", v: "Garantiefristen: 2 / 5 / 10 Jahre" },
      { k: "SIA 180", v: "Wärme- und Feuchteschutz (Grenzwert Wand 0,4 W/m²K)" },
      { k: "EN 1090-1/2/3", v: "Konformität · Stahl · Aluminium" }
    ]
  },
  {
    title: "Strichstärken",
    items: [
      { k: "Körperkanten", v: "Ø 0,7 mm" },
      { k: "Unsichtbare Kanten", v: "Ø 0,5 mm" },
      { k: "Vermassung/Schraffur", v: "Ø 0,3 mm" }
    ]
  }
];
