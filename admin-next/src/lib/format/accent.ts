/* Bộ màu nhấn theo màu của bé, tự chỉnh đậm nhạt cho đủ tương phản AA. Chép từ A.accentSet (src/js/buddy.js của app):
   đổi cách tính ở app thì đổi cả ở đây để ô xem trước trong admin khớp màu thật. */
type RGB = number[];
const hex = (c: string): RGB | null => {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(c || '').trim());
  if (!m) return null;
  let h = m[1]; if (h.length === 3) h = h.split('').map((x) => x + x).join('');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const toHex = (r: RGB) => '#' + r.map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0')).join('').toUpperCase();
const mix = (a: RGB, b: RGB, t: number) => a.map((x, i) => x + (b[i] - x) * t);
const lum = (r: RGB) => { const c = r.map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a: RGB, b: RGB) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const toward = (c: RGB, to: RGB, bg: RGB, min: number) => { let t = 0, r = c; while (ratio(r, bg) < min && t < 1) { t += 0.04; r = mix(c, to, t); } return r; };

export function accentSet(color: string) {
  const base = hex(color) || [225, 29, 42], W = [255, 255, 255], K = [0, 0, 0], CARD = [30, 33, 40];
  const ac = toward(base, K, W, 4.6), acT = mix(base, W, 0.9), acI = toward(mix(ac, K, 0.12), K, acT, 4.8), dI = toward(mix(base, W, 0.35), W, CARD, 5);
  return { ac: toHex(ac), acD: toHex(mix(ac, K, 0.25)), acT: toHex(acT), acI: toHex(acI), dI: toHex(dI), ratio: Math.round(Math.min(ratio(ac, W), ratio(acI, acT)) * 10) / 10, adjusted: toHex(ac) !== toHex(base) };
}
