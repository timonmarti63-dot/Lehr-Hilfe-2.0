# Lehr-Hilfe 2.0

Interaktive Lernplattform für die Zusatzlehre Metallbaukonstrukteur/in EFZ — eine komplette
Neuentwicklung von [`2.-lehr-hilfe`](https://github.com/timonmarti63-dot/2.-lehr-hilfe), mit den
gleichen 640 Lektionen als Datenbasis, aber neu strukturiert und mit eigenen interaktiven
Werkzeugen statt reiner Theorie/Karteikarten/Aufgaben-Seiten.

## Struktur: 4 Praxis-Center statt Semesterraster

Die 12 Themenbereiche (TB1–TB12) sind zu 4 thematischen Centern gruppiert, jedes mit einem
eigenen interaktiven Flagship-Werkzeug:

| Center | Themenbereiche | Werkzeug |
|---|---|---|
| **Mathematik- und Statik-Center** | TB3, TB8 | Kräfte-Rechner (Auflager/Querkraft/Moment live berechnet + gezeichnet) |
| **Interaktives Skizzier-Studio** | TB6 | Skizzier-Board (Freihand-Zeichenfläche mit Raster) |
| **Bauphysik- und Werkstoff-Labor** | TB5, TB7, TB9, TB10 | U-Wert-Simulator (Schichtaufbau → U-Wert live) |
| **Kalkulations- und Normen-Dashboard** | TB1, TB2, TB4, TB11, TB12 | Regelwerk-Quiz (Normen/Fristen im Schnelldurchlauf) |

Jedes Thema behält die bewährte Struktur aus fünf Modi: **Theorie & Formeln**, **Karteikarten**,
**Aufgaben**, **Anwendung**, **Prüfung**. Fortschritt und eigene Notizen werden ausschliesslich
lokal im Browser gespeichert (`localStorage`), es gibt keinen Server und kein Konto.

## Tech-Stack

React 19 + Vite, `react-router-dom` für Client-Routing, reines CSS (keine UI-Bibliothek). Kein
Backend — die komplette App ist eine statische Single-Page-Application.

## Entwicklung

```bash
npm install
npm run dev      # Dev-Server mit HMR
npm run build    # Produktions-Build nach dist/
npm run preview  # Produktions-Build lokal testen
npm run lint     # oxlint
```

## Deployment (Vercel)

Framework-Preset „Vite“, Build-Command `npm run build`, Output-Verzeichnis `dist`. Da es sich um
eine Single-Page-App mit Client-Routing handelt, sorgt `vercel.json` dafür, dass alle Routen
(z.B. `/topic/s1-03`) beim direkten Aufrufen/Neuladen korrekt auf `index.html` umgeleitet werden.

## Ausbaustufen der Werkzeuge

Diese erste Version legt für alle 4 Center ein vollständiges Grundgerüst mit echter, aber bewusst
einfacher Interaktivität an:

- **Kräfte-Rechner**: aktuell nur der Grundfall „beidseitig gelenkig gelagerter Balken mit einer
  Einzellast“. Streckenlasten, mehrere Lasten und Kragarme sind mögliche nächste Schritte.
- **Skizzier-Board**: reine Freihandlinie ohne Snapping/Formen-Bibliothek, Zeichnungen werden
  nicht gespeichert.
- **U-Wert-Simulator**: berechnet U-Werte für ebene, mehrschichtige Bauteile (Rsi/Rse nach
  SN EN ISO 13786); der komplexere Uw-Wert für Fenster ist noch nicht abgebildet.
- **Regelwerk-Quiz**: aktuell 14 handverifizierte Fragen aus Normen/Fristen-Inhalten, die bereits
  im Ursprungsprojekt gegen die Original-Kursunterlagen geprüft wurden.
