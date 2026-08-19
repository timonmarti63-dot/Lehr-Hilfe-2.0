const PATHS = {
  sigma: "M17 4H7l5 8-5 8h10",
  "pencil-ruler": "M3 21l4-1 11-11-3-3L4 17l-1 4ZM14 5l3 3M6 15l3 3",
  layers: "M12 3 2 9l10 6 10-6-10-6ZM2 15l10 6 10-6M2 12l10 6 10-6",
  "clipboard-check": "M9 3h6a1 1 0 0 1 1 1v1H8V4a1 1 0 0 1 1-1ZM5 6h14v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6ZM9 13l2.2 2.2L15.5 11",
  check: "M4 12.5 9.5 18 20 6",
  chevron: "M9 6l6 6-6 6",
  book: "M4 5.5c2-1 4.8-1 7 0v13c-2.2-1-5-1-7 0V5.5ZM20 5.5c-2-1-4.8-1-7 0v13c2.2-1 5-1 7 0V5.5Z",
  cards: "M4 8.5h13v10H4Z M7 5.5h13v10H7Z",
  tasks: "M4 6h9M4 12h9M4 18h5 M16 16l2.4 2.4L21 14",
  tool: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z",
  award: "M5.8 8a6.2 6.2 0 1 0 12.4 0a6.2 6.2 0 1 0 -12.4 0 M8.3 13.6 7.2 22 12 19.3 16.8 22l-1.1-8.4",
  reset: "M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6h16Z",
  plus: "M12 5v14M5 12h14",
  trash: "M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7h14Z",
  shuffle: "M3 6h4l7 12h4M3 18h4l3-5.2M17 6h3v3M17 18h3v-3M14 6l3 3M14 6l-2.4 4.1",
  monitor: "M3 4h18v12H3Z M8 20h8 M12 16v4",
  sun: "M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  moon: "M20 12.5A8 8 0 1 1 11.5 4a6.5 6.5 0 0 0 8.5 8.5Z",
  focus: "M4 8V5a1 1 0 0 1 1-1h3M4 16v3a1 1 0 0 0 1 1h3M20 8V5a1 1 0 0 0-1-1h-3M20 16v3a1 1 0 0 1-1 1h-3"
};

export default function Icon({ name, size = 16, ...props }) {
  const d = PATHS[name];
  if (!d) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d={d} />
    </svg>
  );
}
