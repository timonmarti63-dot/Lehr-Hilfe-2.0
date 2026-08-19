// Regelwerk-Quiz question bank for the Kalkulations- und Normen-Dashboard.
// Every fact here is drawn from content already verified against the
// original course PDFs elsewhere in this curriculum (Garantiefristen,
// Strichstärken/SIA 400, EN 1090, SIA 358 Gefährdungsbilder, Regelwerk-
// Zuordnung) — not invented for the quiz.
export const QUIZ_BANK = [
  {
    q: "Wie lange gilt die Garantiefrist für offene (sichtbare) Mängel nach SIA 118 / OR?",
    options: ["1 Jahr", "2 Jahre", "5 Jahre", "10 Jahre"],
    correct: 1
  },
  {
    q: "Wie lange gilt die Garantiefrist für verdeckte Mängel nach SIA 118 / OR?",
    options: ["2 Jahre", "3 Jahre", "5 Jahre", "10 Jahre"],
    correct: 2
  },
  {
    q: "Wie lange gilt die Garantiefrist für absichtlich verschwiegene Mängel?",
    options: ["2 Jahre", "5 Jahre", "10 Jahre", "20 Jahre"],
    correct: 2
  },
  {
    q: "Welche Norm regelt die Planbearbeitung im Hochbau?",
    options: ["SIA 358", "SIA 400", "SIA 118", "SIA 261"],
    correct: 1
  },
  {
    q: "Welche Ausführungsklasse (EXC) gilt automatisch, wenn für ein Stahlbauteil keine Angabe gemacht wird?",
    options: ["EXC1", "EXC2", "EXC3", "EXC4"],
    correct: 1
  },
  {
    q: "Was regelt EN 1090-1?",
    options: [
      "Technische Regeln für die Ausführung von Stahltragwerken",
      "Technische Regeln für die Ausführung von Aluminiumtragwerken",
      "Das Konformitätsnachweisverfahren für tragende Bauteile",
      "Die Schweisstechnologie-Zertifizierung"
    ],
    correct: 2
  },
  {
    q: "Welche Norm regelt Geländer und Brüstungen in der Schweiz?",
    options: ["SIA 358", "SIA 400", "SIA 261", "SIA 263"],
    correct: 0
  },
  {
    q: "Nenne die drei Gefährdungsbilder gemäss SIA 358.",
    options: [
      "sichtbar, unsichtbar, verdeckt",
      "begehbar, besteigbar, bekletterbar",
      "innen, aussen, seitlich",
      "leicht, mittel, schwer"
    ],
    correct: 1
  },
  {
    q: "Welches Regelwerk ist zusätzlich für ein Geländer in einer Industriehalle massgebend?",
    options: ["SIGAB-Richtlinie", "VKF-Brandschutzrichtlinie", "SUVA-Broschüre Geländer", "DIN 18065"],
    correct: 2
  },
  {
    q: "Welche Richtlinie regelt Ganzglasgeländer?",
    options: ["SIA 400", "SIGAB-Richtlinie „Ganzglasgeländer“", "EN 1090-3", "TK 005"],
    correct: 1
  },
  {
    q: "Welche Strichstärke wird für sichtbare Körperkanten verwendet?",
    options: ["Ø 0,3 mm", "Ø 0,5 mm", "Ø 0,7 mm", "Ø 1,0 mm"],
    correct: 2
  },
  {
    q: "Welche Strichstärke wird für Vermassungslinien und Schraffuren verwendet?",
    options: ["Ø 0,3 mm", "Ø 0,5 mm", "Ø 0,7 mm", "Ø 1,0 mm"],
    correct: 0
  },
  {
    q: "Was bedeutet ein kleiner U-Wert?",
    options: ["Schlechte Wärmedämmung", "Gute Wärmedämmung", "Hohe Tragfähigkeit", "Hoher Schallschutz"],
    correct: 1
  },
  {
    q: "Nach welchen Merkblättern richtet sich die praktische Geländermontage (AM Suisse)?",
    options: ["TK 005 / TK 007", "EN 1090-2 / EN 1090-3", "SIA 118 / SIA 400", "DIN 18065 / SIA 261"],
    correct: 0
  }
];
