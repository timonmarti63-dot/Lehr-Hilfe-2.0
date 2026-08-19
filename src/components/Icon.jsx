const PATHS = {
  sigma: "M17 4H7l5 8-5 8h10",
  "pencil-ruler": "M3 21l4-1 11-11-3-3L4 17l-1 4ZM14 5l3 3M6 15l3 3",
  layers: "M12 3 2 9l10 6 10-6-10-6ZM2 15l10 6 10-6M2 12l10 6 10-6",
  "clipboard-check": "M9 3h6a1 1 0 0 1 1 1v1H8V4a1 1 0 0 1 1-1ZM5 6h14v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6ZM9 13l2.2 2.2L15.5 11",
  check: "M4 12.5 9.5 18 20 6",
  chevron: "M9 6l6 6-6 6",
  book: "M4 5.5c2-1 4.8-1 7 0v13c-2.2-1-5-1-7 0V5.5ZM20 5.5c-2-1-4.8-1-7 0v13c2.2-1 5-1 7 0V5.5Z",
  cards: "M4 8.5h13v10H4z M7 5.5h13v10",
  tasks: "M4 6h9M4 12h9M4 18h5 M16 16l2.4 2.4L21 14",
  tool: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z",
  award: "M12 8a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM8.3 13.6 7.2 22 12 19.3 16.8 22l-1.1-8.4",
  reset: "M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6h16Z",
  plus: "M12 5v14M5 12h14",
  trash: "M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7h14Z",
  shuffle: "M3 6h4l7 12h4M3 18h4l3-5.2M17 6h3v3M17 18h3v-3M14 6l3 3M14 6l-2.4 4.1"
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
