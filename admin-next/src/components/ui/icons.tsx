/* SINH TỰ ĐỘNG từ admin cũ bằng npm run sync (scripts/sync-schema.mjs). Không sửa tay. */
/* Bộ line icon chung (nét 2, màu theo chữ), lấy từ IC trong src/admin/admin.js. */
const PATHS = {
  dash: ["<rect x=\"3\" y=\"3\" width=\"7\" height=\"9\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"5\" rx=\"1.5\"/><rect x=\"14\" y=\"12\" width=\"7\" height=\"9\" rx=\"1.5\"/><rect x=\"3\" y=\"16\" width=\"7\" height=\"5\" rx=\"1.5\"/>", 18],
  course: ["<path d=\"M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z\"/><path d=\"M4 19V5M8 7h7\"/>", 18],
  test: ["<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><path d=\"M9 8h6M9 12h6M9 16h3\"/>", 18],
  vocab: ["<rect x=\"3\" y=\"5\" width=\"13\" height=\"15\" rx=\"2\"/><path d=\"M8 3h11a2 2 0 0 1 2 2v13\"/>", 18],
  module: ["<rect x=\"3\" y=\"3\" width=\"8\" height=\"8\" rx=\"2\"/><rect x=\"13\" y=\"3\" width=\"8\" height=\"8\" rx=\"2\"/><rect x=\"3\" y=\"13\" width=\"8\" height=\"8\" rx=\"2\"/><path d=\"M17 13v8M13 17h8\"/>", 18],
  price: ["<path d=\"M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"1.5\"/>", 18],
  buddy: ["<circle cx=\"12\" cy=\"13\" r=\"8\"/><path d=\"M9 12h.01M15 12h.01M9.5 16a3.5 3.5 0 0 0 5 0M12 5c0-2 1.5-3 3-3\"/>", 18],
  sys: ["<path d=\"M12 3v12M7 10l5 5 5-5\"/><path d=\"M4 17v3h16v-3\"/>", 18],
  search: ["<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M21 21l-4.3-4.3\"/>", 16],
  plus: ["<path d=\"M12 5v14M5 12h14\"/>", 16],
  copy: ["<rect x=\"8\" y=\"8\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2\"/>", 15],
  trash: ["<path d=\"M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3\"/>", 15],
  up: ["<path d=\"M12 19V5M6 11l6-6 6 6\"/>", 15],
  down: ["<path d=\"M12 5v14M6 13l6 6 6-6\"/>", 15],
  edit: ["<path d=\"M4 20h4L19 9l-4-4L4 16z\"/>", 15],
  menu: ["<path d=\"M4 6h16M4 12h16M4 18h16\"/>", 20],
  ext: ["<path d=\"M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5\"/>", 15],
  undo: ["<path d=\"M9 14L4 9l5-5\"/><path d=\"M4 9h10a6 6 0 0 1 0 12h-3\"/>", 15],
  chat: ["<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>", 18],
  chev: ["<path d=\"M9 6l6 6-6 6\"/>", 15],
  flag: ["<path d=\"M5 21V4M5 4h11l-2 4 2 4H5\"/>", 18],
  pace: ["<circle cx=\"12\" cy=\"13\" r=\"8\"/><path d=\"M12 9v4l2.5 2.5M10 2h4\"/>", 18],
  guide: ["<path d=\"M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z\"/><path d=\"M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z\"/>", 18],
  help: ["<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6\"/><path d=\"M12 17.3h.01\"/>", 18],
  reg: ["<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><path d=\"M8 8h8M8 12h8M8 16h5\"/><path d=\"M15 17l1.5 1.5L19 16\"/>", 18],
  check: ["<path d=\"M5 12l5 5L20 7\"/>", 16]
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size }: { name: IconName; size?: number }) {
  const [d, s] = PATHS[name];
  const n = size ?? s;
  return <svg width={n} height={n} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: d }} />;
}
