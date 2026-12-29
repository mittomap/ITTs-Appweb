/* Vẽ một khung hình của video bé giảng bài (chạy trong trình duyệt không giao diện, dung.js mở). ve(t) chỉ phụ thuộc thời điểm t, nên vẽ khung nào trước cũng được.
   Hình bé lấy thẳng từ app (window.BE = { body, part, face } do dung.js đọc ở src/js/buddy.js); ở đây chỉ thêm tay, chân, miệng cử động, chớp mắt. */
/* eslint-env browser */
(function () {
  const W = 1280, H = 720, c = document.createElement('canvas'), g = c.getContext('2d'), INK = '#1F2430';
  c.width = W; c.height = H; document.body.appendChild(c);
  const D = window.DU, F = "Lexend, 'Noto Color Emoji', sans-serif", TAU = Math.PI * 2;
  const kep = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), em = (x) => { x = kep(x); return x * x * (3 - 2 * x); };
  const nay = (x) => { x = kep(x); return x >= 1 ? 1 : 1 - Math.pow(1 - x, 3) * Math.cos(x * 7); }; /* bật ra rồi nảy nhẹ */
  const ngau = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

  /* ---------- Vẽ hình SVG của bé ---------- */
  const luu = {}, goi = (s) => luu[s] || (luu[s] = [...new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">' + s + '</svg>', 'image/svg+xml').documentElement.children]);
  function hinh(e, k) {
    const a = (n) => e.getAttribute(n) || (k && k.getAttribute(n)) || '', n = (x) => +a(x) || 0;
    if (e.tagName === 'g') return [...e.children].forEach((x) => hinh(x, e));
    let p; if (e.tagName === 'path') p = new Path2D(a('d')); else { p = new Path2D(); if (e.tagName === 'circle') p.arc(n('cx'), n('cy'), n('r'), 0, TAU); if (e.tagName === 'ellipse') p.ellipse(n('cx'), n('cy'), n('rx'), n('ry'), 0, 0, TAU); if (e.tagName === 'rect') p.roundRect(n('x'), n('y'), n('width'), n('height'), n('rx')); }
    g.save(); if (a('opacity')) g.globalAlpha *= +a('opacity');
    if (a('fill') !== 'none') { g.fillStyle = a('fill') || '#000'; g.fill(p); }
    if (a('stroke')) { g.strokeStyle = a('stroke'); g.lineWidth = +a('stroke-width') || 1; g.lineCap = a('stroke-linecap') || 'butt'; g.lineJoin = 'round'; g.stroke(p); } g.restore();
  }
  const ve1 = (s) => goi(s).forEach((e) => hinh(e));
  const MIENG = ['bigSmile', 'smile', 'tongue', 'smirk', 'oMouth', 'flat', 'frown', 'wobbly', 'bawl'], MO = ['eyesOpen', 'eyesUp'];
  const MAU = { cam: ['#FF8A3D', '#E8712A'], dao: ['#FFB199', '#EE8D74'], dau: ['#E5384A', '#C22739'] };
  const CAMXUC = { '': ['eyesOpen', 'smile', 'cheeks'], chao: 'hi', vui: ['eyesArc', 'smile', 'cheeks'], nghi: 'think', nghiDau: ['eyesUp', 'browUp', 'cheeks', 'smile'], mung: 'combo', buon: ['eyesOpen', 'mayLo', 'frown'], ngac: ['eyesOpen', 'browUp', 'oMouth'], tuTin: 'win' };

  /* b = { be, x, y (chân), s (cỡ), mo (độ mở miệng 0..1), tron (môi tròn 0..1), mat: [dx, dy], xuc, tay: [x, y] chỗ đang chỉ | null, vay, t, noi } */
  function be(b) {
    const t = b.t, so = { cam: 1, dao: 2, dau: 3 }[b.be], M = MAU[b.be], tho = Math.sin(t * 2.1 + so) * 0.012, nhun = b.noi ? Math.abs(Math.sin(t * 5.2 + so)) * 5 + b.mo * 4 : Math.sin(t * 2.1 + so) * 1.5;
    const nhay = b.nhay || 0, k = b.s / 56, sx = 1 - tho - b.mo * 0.012 + nhay * 0.03, sy = 1 + tho + b.mo * 0.02 - nhay * 0.03, nghieng = (b.nghieng || 0) + Math.sin(t * 1.3 + so) * 0.018 + (b.noi ? Math.sin(t * 2.6 + so) * 0.02 : 0);
    const cao = nhun + Math.abs(nhay) * 34;
    g.save(); g.translate(b.x, b.y);
    g.fillStyle = 'rgba(60,40,20,.13)'; g.beginPath(); g.ellipse(0, 6, b.s * (0.36 - cao * 0.0012), b.s * 0.05, 0, 0, TAU); g.fill();
    /* chân */
    g.strokeStyle = M[1]; g.lineCap = 'round'; g.lineWidth = b.s * 0.055;
    [-1, 1].forEach((d) => { g.beginPath(); g.moveTo(d * b.s * 0.14, -b.s * 0.16 - cao); g.lineTo(d * b.s * 0.15, -b.s * 0.02 - Math.abs(nhay) * 26); g.stroke(); g.beginPath(); g.moveTo(d * b.s * 0.15, -b.s * 0.02 - Math.abs(nhay) * 26); g.lineTo(d * b.s * 0.2, -b.s * 0.02 - Math.abs(nhay) * 26); g.stroke(); });
    g.translate(0, -b.s * 0.12 - cao); g.rotate(nghieng);
    const vai = (d) => [d * b.s * 0.36, -b.s * 0.36];
    /* một cánh tay: cong nhẹ, bàn tay tròn */
    const tay = (d, x, y, dam) => { const [vx, vy] = vai(d), mx = (vx + x) / 2 + d * b.s * 0.05, my = (vy + y) / 2 + b.s * 0.08; g.strokeStyle = M[1]; g.lineWidth = b.s * 0.062; g.beginPath(); g.moveTo(vx, vy); g.quadraticCurveTo(mx, my, x, y); g.stroke(); g.fillStyle = dam ? M[1] : M[0]; g.beginPath(); g.arc(x, y, b.s * 0.052, 0, TAU); g.fill(); };
    const buong = (d) => { const v = b.noi ? Math.sin(t * 3.4 + d * 1.3 + so) * 0.5 + 0.5 : 0.12; return [d * b.s * (0.46 + v * 0.05), -b.s * (0.17 + v * 0.24)]; };
    const than = () => { g.save(); g.scale(k * sx, k * sy); g.translate(-28, -54); ve1(BE.body[b.be]); mat(b); g.restore(); };
    let T = buong(-1), P = buong(1), gay = null;
    if (b.vay) { const v = Math.sin(t * 11) * 0.12; P = [b.s * (0.5 + v), -b.s * 0.82]; }
    if (b.hoan) { T = [-b.s * 0.44, -b.s * (0.86 + Math.sin(t * 12) * 0.04)]; P = [b.s * 0.44, -b.s * (0.86 - Math.sin(t * 12) * 0.04)]; }
    if (b.nghiCam) P = [b.s * 0.07, -b.s * 0.175];
    if (b.tay && b.tay[2] > 0) {
      const m = em(b.tay[2]), dx = b.tay[0] - b.x, dy = b.tay[1] - (b.y - b.s * 0.12 - cao), [vx, vy] = vai(-1), L = Math.hypot(dx - vx, dy - vy) || 1, r = b.s * 0.27, hx = vx + (dx - vx) / L * r, hy = vy + (dy - vy) / L * r;
      T = [T[0] + (hx - T[0]) * m, T[1] + (hy - T[1]) * m]; const dai = Math.min(L - r - 14, b.s * 0.95) * m; gay = [T[0], T[1], T[0] + (dx - vx) / L * dai, T[1] + (dy - vy) / L * dai];
    }
    if (!b.nghiCam) tay(1, P[0], P[1]); than(); if (b.nghiCam) tay(1, P[0], P[1], 1);
    if (gay) { g.strokeStyle = '#8A5A2B'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(gay[0], gay[1]); g.lineTo(gay[2], gay[3]); g.stroke(); g.fillStyle = '#FFD43B'; g.beginPath(); g.arc(gay[2], gay[3], 8, 0, TAU); g.fill(); }
    tay(-1, T[0], T[1]);
    g.restore();
  }
  function mat(b) {
    const X = CAMXUC[b.be === 'dau' && b.xuc === 'nghi' ? 'nghiDau' : b.xuc] || CAMXUC[''], L = typeof X === 'string' ? BE.face[b.be][X] : X, P = BE.part, so = { cam: 0.3, dao: 1.1, dau: 1.9 }[b.be];
    const ky = 3.1 + so * 0.4, nh = Math.floor((b.t + so) / ky), u = (b.t + so) % ky, chop = u < 0.13 || (ngau(nh) > 0.7 && u > 0.26 && u < 0.38);
    L.forEach((x) => {
      if (MIENG.includes(x)) return;
      if (MO.includes(x) && !chop) { const [dx, dy] = b.mat || [0, 0], ny = x === 'eyesUp' ? -1.5 : 0; [19, 37].forEach((ex) => { g.fillStyle = INK; g.beginPath(); g.ellipse(ex + dx * 1.7, 27 + ny + dy * 1.4, 3.2, 3.5, 0, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(ex + 1 + dx * 2.1, 25.8 + ny + dy * 1.6, 1.1, 0, TAU); g.fill(); }); return; }
      if (MO.includes(x)) return ve1(P.eyesArc);
      if (x === 'mayLo') { g.strokeStyle = INK; g.lineWidth = 2.2; g.lineCap = 'round'; g.beginPath(); g.moveTo(14.5, 22.6); g.lineTo(21, 20.4); g.moveTo(41.5, 22.6); g.lineTo(35, 20.4); g.stroke(); return; }
      ve1(P[x]);
    });
    const M = L.find((x) => MIENG.includes(x)) || 'smile';
    if (!b.noi || b.mo < 0.07) return ve1(P[b.noi && ['bigSmile', 'tongue', 'bawl', 'oMouth'].includes(M) ? 'smile' : M]);
    /* Miệng đang nói: rộng hay tròn theo nguyên âm, mở theo độ to của tiếng */
    const w = 6.6 - b.tron * 2.9, h = 1.2 + b.mo * (4.6 + b.tron * 1.2), y = 37.4;
    g.save(); g.beginPath(); g.moveTo(28 - w, y - h * 0.35); g.quadraticCurveTo(28, y - h * (0.55 + b.tron * 0.75), 28 + w, y - h * 0.35); g.quadraticCurveTo(28 + w * 0.92, y + h * 1.25, 28, y + h * 1.3); g.quadraticCurveTo(28 - w * 0.92, y + h * 1.25, 28 - w, y - h * 0.35); g.closePath();
    g.fillStyle = INK; g.fill(); g.clip(); g.fillStyle = '#FF6B6B'; g.beginPath(); g.ellipse(28, y + h * 1.25, w * 0.72, h * 0.62, 0, 0, TAU); g.fill(); g.fillStyle = '#fff'; if (b.tron < 0.5 && b.mo > 0.35) g.fillRect(28 - w * 0.6, y - h * 0.62, w * 1.2, 1.25); g.restore();
  }

  /* ---------- Chữ có màu theo từ loại ---------- */
  /* n danh từ, v động từ, a tính từ, r trạng từ, k ý cần nhớ; s = chỗ sai (đỏ, gạch ngang), d = chỗ đúng (xanh lá). Đỏ và xanh lá chỉ dùng cho sai và đúng. */
  const MC = { n: ['#DCEBFF', '#1D4ED8'], v: ['#D3F1F3', '#0B6570'], a: ['#FFE7CC', '#9A4400'], r: ['#FBE2F0', '#9C1F69'], k: ['#EFE7FF', '#5B21B6'], s: ['#FFE1DE', '#B3261E'], d: ['#DDF5E1', '#17692C'], '': ['', INK] };
  const tach = (s) => { const o = []; s.split(/(\{\w:[^}]*\})/).forEach((x) => { if (!x) return; const m = x.match(/^\{(\w):([^}]*)\}$/); const c = o[o.length - 1], q = !m && c && c.k && x.match(/^[.,;:?!]+/); if (q) { c.x += q[0]; x = x.slice(q[0].length); } /* dấu câu nằm luôn trong ô màu, không hở */ if (x) o.push(m ? { k: m[1], x: m[2] } : { k: '', x }); }); return o; };
  const font = (z, w = 600) => (g.font = `${w} ${z}px ${F}`);
  const rong = (T, z) => { font(z); return T.reduce((s, x) => s + g.measureText(x.x).width + (x.k ? z * 0.56 : 0), 0); };
  /* Vẽ một dòng, hien 0..1 = phần đã viết ra; sang [a, b, p] = đoạn chữ đang được đọc tới */
  function dong(T, x, y, z, hien, sang) {
    const R = rong(T, z); g.save(); g.beginPath(); g.rect(x - 12, y - z, (R + 24) * em(hien), z * 1.9); g.clip(); let cx = x, n = 0;
    T.forEach((q) => { font(z); const w = g.measureText(q.x).width, p = q.k ? z * 0.28 : 0; if (q.k) { g.fillStyle = MC[q.k][0]; rr(cx, y - z * 0.98, w + 2 * p, z * 1.42, z * 0.3); g.fill(); }
      if (sang) { const a = Math.max(sang[0], n), b = Math.min(sang[1], n + q.x.length); if (b > a) { const x0 = g.measureText(q.x.slice(0, a - n)).width, x1 = g.measureText(q.x.slice(0, b - n)).width; g.fillStyle = 'rgba(255,196,0,.95)'; const doi = kep((sang[2] * (sang[1] - sang[0]) - (a - sang[0])) / Math.max(1, b - a)); rr(cx + p + x0, y + z * 0.2, (x1 - x0) * doi, z * 0.13, z * 0.06); g.fill(); } }
      g.fillStyle = MC[q.k][1]; g.textBaseline = 'alphabetic'; g.fillText(q.x, cx + p, y); if (q.k === 's') { g.strokeStyle = MC.s[1]; g.lineWidth = Math.max(3, z * 0.07); g.beginPath(); g.moveTo(cx + p * 0.5, y - z * 0.27); g.lineTo(cx + 1.5 * p + w, y - z * 0.27); g.stroke(); } cx += w + 2 * p; n += q.x.length; });
    g.restore(); return R;
  }
  /* Chia một dòng thành nhiều hàng khi dài quá R: [{ T, off }], off = vị trí chữ đầu hàng trong cả dòng */
  function chia(T, z, R) {
    const o = []; let h = { T: [], off: 0 }, n = 0; const gon = () => { const c = h.T[h.T.length - 1]; if (c) c.x = c.x.replace(/ +$/, ''); if (h.T.some((q) => q.x)) o.push(h); };
    T.forEach((q) => (q.k && rong([q], z) <= R ? [q.x] : q.x.split(/(?<= )(?! )/)).forEach((w, i) => { const c = h.T[h.T.length - 1], thu = i && c ? [...h.T.slice(0, -1), { k: q.k, x: c.x + w.trimEnd() }] : [...h.T, { k: q.k, x: w.trimEnd() }]; if (h.T.length && w.trim() && /[\p{L}\d_=→+]/u.test(w) && rong(thu, z) > R) { const mt = c.k ? null : c.x.match(/→ *$/), dt = mt && c.x.trim() !== '→' || mt && h.T.length > 1 ? mt[0] : ''; /* mũi tên đi cùng chữ sau nó */ if (dt) c.x = c.x.slice(0, -dt.length); gon(); h = { T: dt ? [{ k: '', x: dt }, { k: q.k, x: w }] : [{ k: q.k, x: w }], off: n - dt.length }; } else if (i && c) c.x += w; else h.T.push({ k: q.k, x: w }); n += w.length; }));
    gon(); return o;
  }
  const xuong = (s, z, R, w = 500) => { font(z, w); const o = []; let l = ''; s.split(' ').forEach((x) => { const n = l ? l + ' ' + x : x; if (g.measureText(n).width > R && l) { o.push(l); l = x; } else l = n; }); if (l) o.push(l); return o; };

  /* Như xuong nhưng các hàng dài gần bằng nhau, không để một chữ lẻ ở hàng cuối */
  const can = (s, z, R, w) => { const n = xuong(s, z, R, w).length; let r = R; while (r > 120 && xuong(s, z, r - 8, w).length === n && (font(z, w), xuong(s, z, r - 8, w).every((l) => g.measureText(l).width <= r - 8))) r -= 8; return xuong(s, z, r, w); };

  /* ---------- Phông nền ---------- */
  const BX = 44, BY = 40, BW = 836, BH = 500; /* bảng */
  const NEN = {};
  const giu = (ten, f) => { if (!NEN[ten]) { const o = document.createElement('canvas'); o.width = W; o.height = H; const cu = g; o.g = o.getContext('2d'); window.__g = o.g; f(o.g); NEN[ten] = o; void cu; } g.drawImage(NEN[ten], 0, 0); };
  const hcn = (q, x, y, w, h, r, m) => { q.fillStyle = m; q.beginPath(); q.roundRect(x, y, w, h, r); q.fill(); };
  function lop() {
    const M = { cam: ['#FFF3E6', '#FFE2C7', '#F7C99B'], dao: ['#FFF1F3', '#FFDDE4', '#F5B9C6'], dau: ['#FFF1EF', '#FFDAD5', '#F2B3AC'] }[D.gv];
    giu('lop', (q) => {
      hcn(q, 0, 0, W, H, 0, M[0]); for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) { q.fillStyle = M[1]; q.globalAlpha = 0.55; q.beginPath(); q.arc(i * 160 + (j % 2) * 80, j * 130 + 30, 5, 0, TAU); q.fill(); } q.globalAlpha = 1;
      hcn(q, 0, 618, W, 102, 0, M[2]); hcn(q, 0, 612, W, 9, 0, '#FFFFFF');
      /* cửa sổ, chậu cây bên phải */
      hcn(q, 990, 52, 200, 150, 18, '#fff'); hcn(q, 1000, 62, 180, 130, 12, '#CFEBFF'); q.fillStyle = '#fff'; [[1045, 118, 20], [1068, 108, 26], [1094, 120, 18]].forEach(([x, y, r]) => { q.beginPath(); q.arc(x, y, r, 0, TAU); q.fill(); }); hcn(q, 1086, 62, 8, 130, 0, '#fff'); hcn(q, 978, 198, 224, 14, 7, '#fff');
      hcn(q, 1196, 560, 56, 62, 10, '#C96F3B'); q.strokeStyle = '#2F9E44'; q.lineWidth = 9; q.lineCap = 'round'; [[-26, -60], [0, -84], [26, -58]].forEach(([dx, dy]) => { q.beginPath(); q.moveTo(1224, 560); q.quadraticCurveTo(1224 + dx * 0.2, 530, 1224 + dx, 560 + dy); q.stroke(); });
      /* bảng */
      q.shadowColor = 'rgba(90,60,30,.22)'; q.shadowBlur = 26; q.shadowOffsetY = 10; hcn(q, BX - 14, BY - 14, BW + 28, BH + 28, 26, '#B97C48'); q.shadowColor = 'transparent'; hcn(q, BX, BY, BW, BH, 16, '#FFFEFB'); hcn(q, BX + 250, BY + BH + 8, 320, 12, 6, '#8F5B30'); hcn(q, BX + 300, BY + BH + 1, 54, 9, 4, '#D94848'); hcn(q, BX + 366, BY + BH + 1, 54, 9, 4, '#2B6CB0');
    });
  }
  const CANH = {
    'văn phòng': (q) => { hcn(q, 0, 0, W, H, 0, '#E8F1FB'); hcn(q, 0, 560, W, 160, 0, '#C9D8EA'); hcn(q, 0, 554, W, 8, 0, '#fff'); [90, 860].forEach((x) => { hcn(q, x, 70, 320, 200, 16, '#fff'); hcn(q, x + 12, 82, 296, 176, 10, '#BFE3FF'); [[40, 90], [96, 130], [150, 70], [214, 110]].forEach(([a, h], i) => hcn(q, x + 12 + a, 258 - h, 46, h, 4, i % 2 ? '#9CC7EC' : '#8AB8E2')); hcn(q, x + 156, 82, 8, 176, 0, '#fff'); });
      hcn(q, 470, 470, 340, 22, 8, '#A9744A'); hcn(q, 492, 490, 16, 118, 4, '#8F5F3A'); hcn(q, 772, 490, 16, 118, 4, '#8F5F3A'); hcn(q, 560, 372, 130, 88, 10, '#3B4557'); hcn(q, 568, 380, 114, 72, 6, '#8FD0FF'); hcn(q, 612, 458, 26, 14, 2, '#3B4557'); hcn(q, 712, 446, 26, 26, 6, '#fff'); hcn(q, 500, 452, 48, 8, 2, '#fff'); hcn(q, 504, 444, 44, 8, 2, '#FFD8A8'); hcn(q, 496, 436, 48, 8, 2, '#fff'); },
    'quầy': (q) => { hcn(q, 0, 0, W, H, 0, '#FFF4E3'); hcn(q, 0, 560, W, 160, 0, '#E9CFA9'); hcn(q, 0, 554, W, 8, 0, '#fff'); [80, 250].forEach((y, r) => { hcn(q, 380, y + 96, 520, 14, 6, '#B97C48'); for (let i = 0; i < 8; i++) hcn(q, 396 + i * 62, y + 96 - (44 + ((i * 7 + r * 3) % 4) * 10), 44, 44 + ((i * 7 + r * 3) % 4) * 10, 6, ['#FF9F68', '#7CC6A4', '#8AB8E2', '#F2C14E'][(i + r) % 4]); }); hcn(q, 440, 452, 400, 26, 10, '#A9744A'); hcn(q, 460, 476, 360, 138, 6, '#C98F5E'); hcn(q, 590, 398, 100, 56, 8, '#3B4557'); hcn(q, 598, 406, 84, 34, 4, '#BFF0D0'); },
    'nhà ga': (q) => { hcn(q, 0, 0, W, H, 0, '#EAF3EF'); hcn(q, 0, 560, W, 160, 0, '#B9C9C2'); hcn(q, 0, 560, W, 12, 0, '#F2C14E'); hcn(q, 360, 60, 560, 150, 16, '#24303F'); q.font = "600 30px Lexend"; [['08:15', 'Hue', '3'], ['08:40', 'Da Nang', '?'], ['09:05', 'Ha Noi', '1']].forEach((r, i) => { q.fillStyle = '#FFD43B'; q.fillText(r[0], 396, 106 + i * 42); q.fillStyle = '#fff'; q.fillText(r[1], 540, 106 + i * 42); q.fillText(r[2], 860, 106 + i * 42); }); hcn(q, 0, 300, W, 214, 0, '#5C7FA3'); for (let i = 0; i < 8; i++) hcn(q, 40 + i * 160, 336, 110, 84, 14, '#D7ECFF'); hcn(q, 0, 452, W, 12, 0, '#fff'); }
  };

  /* Tranh trong A.art, vẽ sẵn một lần */
  const TR = {}; window.san = Promise.all(Object.keys(D.tranh || {}).map((k) => new Promise((r) => { const i = new Image(); i.onload = () => { TR[k] = i; r(); }; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(D.tranh[k]); })));

  /* ---------- Tra dòng thời gian ---------- */
  const cuoi = (L, t) => { let r = null; for (const x of L) { if (x.t <= t + 1e-6) r = x; else break; } return r; };
  const ENV = (who, t) => { const i = Math.floor(t * D.fps + 1e-6); return D.mo[i] || 0; }, TRON = (t) => D.tron[Math.floor(t * D.fps + 1e-6)] || 0;
  const chuan = (s) => s.toLowerCase().replace(/[^\p{L}\d]/gu, '');
  /* Chữ tiếng Anh đang đọc nằm ở dòng nào trên bảng: { i, a, b } theo vị trí ký tự của dòng */
  function khop(B, x) {
    const can = chuan(x); if (can.length < 1) return null;
    for (let i = B.lines.length - 1; i >= 0; i--) { const s = B.lines[i].T.map((q) => q.x).join(''); let n = '', V = []; for (let j = 0; j < s.length; j++) if (chuan(s[j])) { n += chuan(s[j]); V.push(j); }
      let k = -1; for (;;) { k = n.indexOf(can, k + 1); if (k < 0) break; const j0 = V[k], j1 = V[k + can.length - 1]; if ((j0 === 0 || !chuan(s[j0 - 1])) && (j1 === s.length - 1 || !chuan(s[j1 + 1]))) return { i, a: j0, b: j1 + 1 }; } }
    return null;
  }
  D.board.forEach((B) => B.lines.forEach((l) => { l.T = tach(l.x); }));

  function phaohoa(t, t0, mau) { const u = t - t0; if (u < 0 || u > 1.9) return; for (let i = 0; i < 46; i++) { const a = ngau(i) * TAU, v = 260 + ngau(i + 50) * 420, x = 1040 + Math.cos(a) * v * u * 0.7, y = 330 + Math.sin(a) * v * u * 0.6 - 190 * u + 430 * u * u; g.save(); g.globalAlpha = kep(1.9 - u); g.translate(x, y); g.rotate(u * 7 * (ngau(i + 9) - 0.5) + a); g.fillStyle = mau[i % mau.length]; g.fillRect(-7, -4, 14, 8); g.restore(); } }

  window.ve = (t) => {
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, W, H);
    const S = cuoi(D.seg, t), C = cuoi(D.canh, t), N = D.say.find((s) => t >= s.t && t < s.t1), sau = D.say.find((s) => s.t > t); let Nc = cuoi(D.say, t); if (!Nc || Nc.t < S.t) Nc = sau || Nc; /* đầu đoạn mới: lấy nét mặt của câu sắp nói */
    if (C && C.x !== 'lớp') doi(t, S, C, N, Nc); else day(t, S, C, N, Nc);
    /* màn chuyển cảnh: vệt màu quét ngang */
    D.canh.forEach((x, i) => { if (!i || D.seg.some((s) => Math.abs(s.t - x.t) < 0.02 && x.x === 'lớp' && D.canh[i - 1].x === 'lớp')) return; const u = (t - x.t + 0.3) / 0.6; if (u > 0 && u < 1) { const m = { cam: '#FF8A3D', dao: '#FFB199', dau: '#E5384A' }[D.gv]; g.fillStyle = m; g.beginPath(); const a = u < 0.5 ? -200 : (u - 0.5) * 2 * (W + 400) - 200, b = u < 0.5 ? u * 2 * (W + 400) - 200 : W + 200; g.moveTo(a - 90, 0); g.lineTo(b + 90, 0); g.lineTo(b - 90, H); g.lineTo(a + 90 - 180, H); g.fill(); } });
    return true;
  };

  /* Xếp bảng một lần: chữ to nhất còn vừa (68 xuống 44, điện thoại vẫn đọc được), dòng dài thì xuống hàng, chừa chỗ cho hình */
  function xep(B) {
    const hv = B.hinh.reduce((n, x) => Math.max(n, x.x.split(/\s+/).length), 0), z0 = 46, day1 = BY + BH - 22;
    const thu = (goc, dun, tu, den, boHinh, tw = 400) => {
      const X = { z0, goc, tr: 0 }; X.tieu = xuong(B.title, z0, BW - 84 - (goc ? hv * 82 + 10 : 0), 700); X.y0 = BY + 68 + (X.tieu.length - 1) * 54 + 24; const y = X.y0 + 18;
      if (B.tranh && !dun) { X.tw = tw; X.th = tw * 320 / 452; X.tr = tw + 28; X.tx = BX + 36; X.ty = y + 18; }
      if (B.tranh && !B.lines.length) { X.th = Math.min(350, day1 - y); X.tw = X.th * 452 / 320; X.tx = BX + (BW - X.tw) / 2; X.ty = y; X.z = tu; X.d = []; return X; } /* chỉ có tranh: vẽ to giữa bảng */
      for (let z = tu; z >= den; z -= 2) {
        const Rg = BW - 86 - X.tr, H = B.lines.map((l) => chia(l.T, z, Rg - (l.dau ? 66 : 0)));
        /* Cạnh tranh: không chẻ đôi ô màu, không tràn mép; tranh càng to thì chữ càng phải gọn */
        if (X.tr && H.some((h, i) => h.length > (tw > 460 ? 1 : 2) || h.some((r) => rong(r.T, z) > Rg - (B.lines[i].dau ? 66 : 0)) || h.reduce((n, r) => n + r.T.filter((q) => q.k).length, 0) > B.lines[i].T.filter((q) => q.k).length)) continue;
        const cao = H.reduce((n, h) => n + h.length * z * 1.45, 0) + Math.max(0, H.length - 1) * z * 0.36, chua = hv && !goc && !boHinh ? 146 : 0; let con = day1 - y - cao - chua, dau = y;
        if (B.tranh && dun) { if (con < 190) continue; X.th = Math.min(300, con - 14); X.tw = X.th * 452 / 320; X.tx = BX + (BW - X.tw) / 2; X.ty = y; dau = X.ty + X.th + 4; con = 0; }
        if (con < 0) continue; if (B.tranh && dun) X.h1 = 1; let c = dau + (hv && !goc ? 0 : Math.min(30, con * 0.3)); X.z = z; X.d = H.map((h) => { const Y = h.map((_, j) => c + z * (1.12 + j * 1.45)); c += h.length * z * 1.45 + z * 0.36; return { h, y: Y }; });
        if (hv && !goc) { const tren = c - (H.length ? 0 : z * 0.2), tr = day1 - tren; X.zh = Math.min(170, tr * 0.74, (BW - 90) / (hv * 1.45)); X.yh = tren + tr / 2; } return X;
      } return null;
    };
    const X = (B.tranh && (thu(false, false, 64, 52, 0, 490) || thu(false, false, 64, 52, 0, 450) || thu(false, false, 64, 52) || thu(false, true, 52, 48) || thu(false, false, 50, 46))) || (!B.tranh && ((hv && thu(false, false, 68, 48)) || thu(!!hv, false, 68, 48) || thu(false, false, 60, 46, 1))); if (!X) throw new Error('Bảng "' + B.title + '" nhiều chữ quá, tách bớt sang bảng khác'); return X;
  }

  /* ---------- Trang đề thi ---------- */
  /* Chữ y như bản in: xếp chữ theo từ, mỗi từ nhớ vị trí trong khối để tô màu và gạch theo lời đọc */
  const DX = 36, DY = 22, DW = 1208, DH = 540;
  function xepKhoi(k, z, R) {
    const o = [], f = (w) => { g.font = `${k.nghieng ? 'italic ' : ''}${w} ${z}px ${F}`; }; let x = 0, h = 0;
    const dat = (s, off, w) => { let i = 0; s.split(/(?<= )/).forEach((q) => { f(w); const a = g.measureText(q.trimEnd()).width, b = g.measureText(q).width; if (x + a > R && x) { x = 0; h++; } o.push({ s: q, off: off < 0 ? -1 : off + i, x, h, w, a, b }); x += b; i += q.length; }); };
    if (k.b) dat(k.b + ' ', -1, 700); dat(k.x, 0, 500); return { o, n: h + 1 };
  }
  function veKhoi(k, K, x, y, z, to, doc) {
    const V = to.map((c) => [k.x.indexOf(c), c.length]).filter((v) => v[0] >= 0), mau = k.nghieng ? '#6B4E7A' : INK, hg = z * 1.42;
    /* nền các cụm được tô: nối liền theo từng hàng */
    V.forEach(([a, n]) => { for (let h = 0; h < K.n; h++) { let l = 1e9, r = -1; K.o.forEach((q) => { if (q.h !== h || q.off < 0) return; const i = Math.max(a, q.off), j = Math.min(a + n, q.off + q.s.trimEnd().length); if (j <= i) return; g.font = `${k.nghieng ? 'italic ' : ''}${q.w} ${z}px ${F}`; l = Math.min(l, q.x + g.measureText(q.s.slice(0, i - q.off)).width); r = Math.max(r, q.x + g.measureText(q.s.slice(0, j - q.off)).width); }); if (r > 0) { g.fillStyle = '#E3D6FF'; rr(x + l - z * 0.12, y + h * hg - z * 0.92, r - l + z * 0.24, z * 1.24, z * 0.22); g.fill(); } } });
    if (doc) K.o.forEach((q) => { if (q.off < 0) return; const p = doc[0] + doc[1] * doc[2], i = Math.max(doc[0], q.off), j = Math.min(p, q.off + q.s.length); if (j <= i) return; g.fillStyle = 'rgba(255,184,0,.95)'; const l = q.b * (i - q.off) / q.s.length, r = Math.min(q.x + q.b * (j - q.off) / q.s.length, q.x + q.b); rr(x + q.x + l, y + q.h * hg + z * 0.18, r - q.x - l, z * 0.12, z * 0.05); g.fill(); });
    g.fillStyle = mau; g.textBaseline = 'alphabetic'; K.o.forEach((q) => { g.font = `${k.nghieng ? 'italic ' : ''}${q.w} ${z}px ${F}`; g.fillText(q.s, x + q.x, y + q.h * hg); });
  }
  function trangDe(t, B, N) {
    const E = B.de, s = cuoi(B.buoc, t) || B.buoc[0], tr = B.buoc[B.buoc.indexOf(s) - 1], en = N && N.chunks.find((x) => x.lang === 'en' && t >= x.t && t < x.t1);
    const doc = (k) => { if (!en) return null; const ch = (a) => { let n = '', V = []; for (let i = 0; i < a.length; i++) if (chuan(a[i])) { n += chuan(a[i]); V.push(i); } return [n, V]; }, [n, V] = ch(k.x), [c] = ch(en.text), i = c ? n.indexOf(c) : -1; return i < 0 ? null : [V[i], V[i + c.length - 1] + 1 - V[i], kep((t - en.t) / Math.max(0.25, en.t1 - en.t - 0.1))]; };
    const giay = (m) => { g.save(); g.shadowColor = 'rgba(90,60,30,.22)'; g.shadowBlur = 24; g.shadowOffsetY = 8; rr(DX, DY, DW, DH, 18); g.fillStyle = m; g.fill(); g.restore(); };
    giay('#FFFFFF'); g.save(); rr(DX, DY, DW, DH, 18); g.clip(); g.globalAlpha = em((t - B.t) / 0.3);
    /* cả trang */
    if (!B.P) { let z = 32; for (; z > 20; z--) { const R = DW - 96, K = E.khoi.map((k) => xepKhoi(k, z, R)); let y = DY + 74; const Y = K.map((k, i) => { y += z * (E.khoi[i].tren ? 2.6 : i ? 1.1 : 1.5); const c = y; y += (k.n - 1) * z * 1.42 + z * 0.75; return c; }); B.P = { z, K, Y }; if (y < DY + DH - 4) break; } }
    const P = B.P, soi = s.soi.length, u = em((t - s.t) / 0.45), cu = tr ? tr.soi.length : 0;
    g.fillStyle = '#24523A'; g.font = `700 46px ${F}`; g.textBaseline = 'alphabetic'; g.fillText(E.title, DX + 48, DY + 68);
    E.khoi.forEach((k, i) => { const y = P.Y[i]; if (s.chi.includes(i + 1)) { g.save(); g.globalAlpha *= tr && tr.chi.includes(i + 1) ? 1 : u; g.fillStyle = '#FFF0C9'; const a = y - P.z * (k.tren ? 2.5 : 1.12); rr(DX + 32, a, DW - 64, y + (P.K[i].n - 1) * P.z * 1.42 + P.z * 0.45 - a, 12); g.fill(); g.restore(); } if (k.tren) { g.fillStyle = INK; g.font = `700 ${P.z}px ${F}`; g.fillText(k.tren, DX + 48, y - P.z * 1.45); } veKhoi(k, P.K[i], DX + 48, y, P.z, soi ? [] : s.to, soi ? null : doc(k)); });
    g.restore();
    /* phóng to một, hai khối: tờ giấy lớn trượt lên từ đúng chỗ khối đó */
    if (soi || cu) {
      const Q = soi ? s : tr, key = Q.soi.join(), L = Q.soi.map((n) => E.khoi[n - 1]), G = (B.G = B.G || {}); if (!G[key]) for (let z = 58; z >= 34; z -= 2) { const K = L.map((k) => xepKhoi(k, z, DW - 110)), cao = K.reduce((n, k) => n + k.n * z * 1.42, 0) + (L.length - 1) * z * 0.5; G[key] = { z, K, cao }; if (cao < DH - 60) break; }
      const X = G[key], doiKhoi = soi && (!cu || tr.soi.join() !== key), v = soi ? (doiKhoi ? u : 1) : 1 - u; g.save(); g.globalAlpha = v; const y0 = P.Y[Q.soi[0] - 1], k = 0.6 + 0.4 * v; g.translate(DX + DW / 2, y0 + (DY + DH / 2 - y0) * v); g.scale(k, k); g.translate(-DX - DW / 2, -DY - DH / 2); giay('#FFFEFB'); let y = DY + (DH - X.cao) / 2 + X.z * 1.0; L.forEach((b, i) => { veKhoi(b, X.K[i], DX + 55, y, X.z, Q.to, doc(b)); y += X.K[i].n * X.z * 1.42 + X.z * 0.5; }); g.restore();
    }
  }

  /* Cảnh lớp: bảng và giảng viên */
  function day(t, S, C, N, Nc) {
    let B = cuoi(D.board, t); const deN = B && B.de && B.t >= S.t - 0.001; if (deN) { g.fillStyle = { cam: '#FFE9D3', dao: '#FFE3E8', dau: '#FFE0DB' }[D.gv]; g.fillRect(0, 0, W, H); trangDe(t, B, N); } else lop(); if (B && B.t < S.t - 0.001) { const cha = S.kind ? D.seg[D.seg.map((x) => !x.kind && x.t < S.t).lastIndexOf(true)] : null, sau = cha && D.seg[D.seg.indexOf(cha) + 1]; B = cha ? cuoi(D.board, sau.t - 0.04) : null; } const t0 = S.t, u = t - t0, chi = { x: 0, y: 0, m: 0 };
    if (B && !B.de) {
      const vao = kep((t - B.t) / 0.3), X = B.X || (B.X = xep(B)), en = N && N.chunks.find((x) => x.lang === 'en' && t >= x.t && t < x.t1), kh = en && khop(B, en.text); g.save(); rr(BX, BY, BW, BH, 16); g.clip();
      g.globalAlpha = em(vao); g.fillStyle = INK; X.tieu.forEach((l, i) => { font(X.z0, 700); g.fillText(l, BX + 42 - (1 - em(vao)) * 26, BY + 68 + i * 54); }); g.globalAlpha = 1;
      g.strokeStyle = { cam: '#FF8A3D', dao: '#F08A9B', dau: '#E5384A' }[D.gv]; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(BX + 44, X.y0); g.lineTo(BX + 44 + 120 * em((t - B.t - 0.1) / 0.4), X.y0); if (t > B.t + 0.1) g.stroke();
      if (B.tranh && t > B.tt) { const q = nay((t - B.tt) / 0.5); g.save(); g.translate(X.tx + X.tw / 2, X.ty + X.th / 2); g.scale(q, q); rr(-X.tw / 2, -X.th / 2, X.tw, X.th, 18); g.clip(); g.drawImage(TR[B.tranh], -X.tw / 2, -X.th / 2, X.tw, X.th); g.restore(); }
      const z = X.z;
      B.lines.forEach((l, i) => { if (t < l.t) return; const d0 = X.d[i], dau = l.dau ? 66 : 0, lx = BX + 46 + dau + X.tr;
        if (l.dau) { const q = nay((t - l.t - 0.35) / 0.45); if (t > l.t + 0.35) { g.save(); g.translate(BX + 70 + X.tr, d0.y[0] - z * 0.33); g.scale(q, q); g.fillStyle = l.dau === 'v' ? '#22A447' : '#E03131'; g.beginPath(); g.arc(0, 0, 24, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); if (l.dau === 'v') { g.moveTo(-10, 1); g.lineTo(-2, 9); g.lineTo(11, -8); } else { g.moveTo(-8, -8); g.lineTo(8, 8); g.moveTo(8, -8); g.lineTo(-8, 8); } g.stroke(); g.restore(); } }
        const p = kh && kh.i === i ? kep((t - en.t) / Math.max(0.25, en.t1 - en.t - 0.1)) : null; let cx = lx, cy = d0.y[0];
        d0.h.forEach((h, j) => { const dai = h.T.reduce((n, q) => n + q.x.length, 0), sg = p === null ? null : [kh.a - h.off, kh.b - h.off, p], ly = d0.y[j], R = dong(h.T, lx, ly, z, kep((t - l.t - j * 0.3) / 0.5), sg); if (p === null) { if (!j) cx = lx + R * 0.5; } else { const c = kh.a + (kh.b - kh.a) * p - h.off; if (c >= 0 || !j) { cx = lx + R * kep(c / Math.max(1, dai)); cy = ly; } } });
        if (p !== null || (t - l.t < 2.4 && N)) { chi.x = cx; chi.y = Math.max(cy, d0.y[d0.y.length - 1]) + z * 0.64; /* dưới hàng cuối của dòng, không cắt ngang chữ */ chi.m = p !== null ? kep((t - en.t + 0.15) / 0.25) * kep((en.t1 + 0.35 - t) / 0.2) : kep((t - l.t) / 0.3) * kep((2.4 - (t - l.t)) / 0.35); } });
      /* hình minh họa: phần bảng còn trống, bảng đầy thì lên góc phải tiêu đề */
      const hv = cuoi(B.hinh, t); if (hv) { const L = hv.x.split(/\s+/), z1 = X.goc ? 66 : X.zh; if (z1 > 70 || X.goc) L.forEach((x, i) => { const q = nay((t - hv.t - i * 0.16) / 0.55); if (t < hv.t + i * 0.16) return; g.save(); if (X.goc) g.translate(BX + BW - 60 - (L.length - 1 - i) * 82, BY + 54 + Math.sin(t * 2 + i) * 3); else g.translate(BX + BW / 2 + (i - (L.length - 1) / 2) * (z1 * 1.45), X.yh + Math.sin(t * 2 + i) * 5); g.rotate(Math.sin(t * 1.6 + i * 2) * 0.05); g.scale(q, q); font(z1, 400); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText(x, 0, 0); g.restore(); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; }); }
      g.restore();
    }
    const noi = !!N, xuc = Nc ? Nc.xuc : 'chao', mo = noi ? ENV(N.who, t) : 0, nhay = S.kind === 'ok' && u < 1.1 ? Math.abs(Math.sin(u / 1.1 * TAU)) : 0;
    be({ be: D.gv, x: deN ? 1150 : 1068, y: deN ? 706 : 628, s: deN ? 158 : 292, t, noi, mo, tron: TRON(t), xuc: noi || t - Nc.t1 < 1.2 ? xuc : xuc === 'buon' ? '' : xuc, mat: chi.m > 0.3 ? [-1, kep((chi.y - 380) / 260, -1, 1)] : [Math.sin(t * 0.7) * 0.25, 0], tay: chi.m > 0 ? [chi.x + 6, chi.y, chi.m] : null, vay: noi && xuc === 'chao' && t - Nc.t < 2.2, hoan: S.kind === 'ok' && u < 1.6, nghiCam: xuc === 'nghi' && chi.m <= 0, nghieng: S.kind === 'no' && u < 1.3 ? Math.sin(u / 1.3 * Math.PI) * 0.1 : xuc === 'nghi' ? 0.05 : 0, nhay });
    if (S.kind === 'ok') phaohoa(t, t0, ['#FF8A3D', '#FFD43B', '#22A447', '#4DABF7', '#E64980']);
    /* nhãn câu trả lời của học viên */
    if (S.tag) { const q = nay(u / 0.5), z = 43, L = can(S.tag, z, 290, 700); font(z, 700); const w = Math.max(...L.map((l) => g.measureText(l).width)) + 92, h = L.length * 52 + 22, x = Math.min(1074, W - 16 - w / 2), y = 300 - h; g.save(); g.translate(x, y + h / 2); g.scale(q, q); g.translate(-w / 2, -h / 2); g.shadowColor = 'rgba(80,50,20,.18)'; g.shadowBlur = 14; g.shadowOffsetY = 4; rr(0, 0, w, h, 32); g.fillStyle = '#fff'; g.fill(); g.shadowColor = 'transparent'; g.translate(40, h / 2); g.fillStyle = S.kind === 'ok' ? '#22A447' : '#E03131'; g.beginPath(); g.arc(0, 0, 20, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); if (S.kind === 'ok') { g.moveTo(-8, 1); g.lineTo(-2, 7); g.lineTo(9, -7); } else { g.moveTo(-7, -7); g.lineTo(7, 7); g.moveTo(7, -7); g.lineTo(-7, 7); } g.stroke(); g.fillStyle = INK; font(z, 700); L.forEach((l, i) => g.fillText(l, 34, (i - (L.length - 1) / 2) * 52 + 15)); g.restore(); }
    phude(t, N, deN);
  }
  /* Lời đang nói, tiếng Anh in đậm */
  function phude(t, N, deN) {
    if (!N) return; const P = N.pd.find((x) => t >= x.t && t < x.t1) || N.pd[N.pd.length - 1]; if (deN && /^\[\[[^\]]*\]\]$/.test(P.x)) return; /* đang đọc nguyên văn trên trang đề: đã có vạch vàng chạy theo chữ, không in lại */
    if (!P.h) { let en = 0; const tu = []; P.x.split(/(\[\[|\]\])/).forEach((x) => { if (x === '[[') en = 1; else if (x === ']]') en = 0; else x.split(/(?<= )/).forEach((w) => w && tu.push({ en, x: w })); });
      const xep2 = (z, R) => { const H = [[]]; let w = 0; tu.forEach((q) => { font(z, q.en ? 700 : 500); const a = g.measureText(q.x).width, b = g.measureText(q.x.trimEnd()).width; if (w + b > R && w) { H.push([]); w = 0; } H[H.length - 1].push({ en: q.en, x: q.x, w: a, l: w }); w += a; }); return H; }; let z = 50; while (z > 38 && xep2(z, 850).length > 2) z--; P.z = z; P.h = xep2(z, 850); if (P.h.length === 2) for (let R = 840; R > 300; R -= 20) { const H = xep2(z, R); if (H.length > 2) break; P.h = H; } } /* hai hàng dài gần bằng nhau, không để một chữ rơi xuống */
    const z = P.z, W1 = Math.max(...P.h.map((r) => r[r.length - 1].l + r[r.length - 1].w)), hg = z * 1.2, h = P.h.length * hg + 16, x0 = BX + BW / 2, y0 = Math.min(646 - h / 2, 712 - h); g.save(); rr(x0 - W1 / 2 - 24, y0, W1 + 48, h, 26); g.fillStyle = 'rgba(31,36,48,.88)'; g.fill(); g.textBaseline = 'alphabetic';
    P.h.forEach((r, i) => { const c = r[r.length - 1], w = c.l + c.w; r.forEach((q) => { font(z, q.en ? 700 : 500); g.fillStyle = q.en ? '#FFD98A' : '#fff'; g.fillText(q.x, x0 - w / 2 + q.l, y0 + 8 + (i + 0.5) * hg + z * 0.35); }); }); g.restore();
  }

  /* Cảnh tình huống: hai bé nói chuyện */
  function doi(t, S, C, N, Nc) {
    const u = t - C.t, zoom = 1 + kep(u / 14) * 0.05; g.save(); g.translate(W / 2, H * 0.6); g.scale(zoom, zoom); g.translate(-W / 2, -H * 0.6); giu(C.x, CANH[C.x] || CANH['văn phòng']);
    const L = C.ai, chỗ = L.length > 2 ? [230, 640, 1050] : [292, 988];
    L.forEach((w, i) => { const noi = !!N && N.who === w, dang = Nc && Nc.t >= C.t ? Nc : null, x = chỗ[i], kia = N && !noi ? L.indexOf(N.who) : -1, vao = em((u - i * 0.12) / 0.5), dx = (i ? 1 : -1) * (1 - vao) * 420;
      const X = noi ? N.xuc : (D.say.filter((s) => s.who === w && s.t <= t && s.t >= C.t).pop() || {}).xuc || ''; g.save(); if (kia >= 0) g.globalAlpha = 1;
      be({ be: w, x: x + dx, y: 636, s: 262, t, noi, mo: noi ? ENV(w, t) : 0, tron: TRON(t), xuc: X, mat: [kia >= 0 ? Math.sign(chỗ[kia] - x) : i === 0 ? 0.6 : -0.6, 0], nghieng: !noi && dang && t - dang.t < 0.6 ? 0.03 : 0, hoan: noi && X === 'mung' && t - N.t < 1.4 }); g.restore(); });
    g.restore();
    if (N) { const i = L.indexOf(N.who), x = chỗ[i], q = nay((t - N.t) / 0.35), z = 48, kin = N.dich === '?', en = N.chunks.map((c1) => c1.text).join(' '), abc = kin && /^A\. /.test(en), D1 = kin ? [] : xuong(en, z, 640, 700), D2 = N.dich && !kin ? xuong(N.dich, 43, 640, 500) : []; let w = Math.max(...D1.map((l) => { font(z, 700); return g.measureText(l).width; }), ...D2.map((l) => { font(43, 500); return g.measureText(l).width; }), abc ? 300 : 210) + 64; const h = kin ? 118 : D1.length * 58 + D2.length * 52 + 36, bx = kep(x - w / 2, 60, W - w - 60), by = Math.max(26, 326 - h);
      g.save(); g.translate(x, by + h + 20); g.scale(q, q); g.translate(-x, -by - h - 20); g.shadowColor = 'rgba(40,50,70,.2)'; g.shadowBlur = 18; g.shadowOffsetY = 6; rr(bx, by, w, h, 28); g.fillStyle = '#fff'; g.fill(); g.beginPath(); g.moveTo(x - 18, by + h - 2); g.lineTo(x + 18, by + h - 2); g.lineTo(x, by + h + 24); g.fill(); g.shadowColor = 'transparent';
      const p = (t - N.t) / Math.max(0.3, N.t1 - N.t) * en.length; let n = 0;
      /* Bài nghe: không in lời ra. Ba lựa chọn thì sáng dần A, B, C; một câu thì hiện sóng âm */
      if (abc) ['A', 'B', 'C'].forEach((k, j) => { const a = en.indexOf(k + '. '), b = j < 2 ? en.indexOf('ABC'[j + 1] + '. ') : en.length, dang = p >= a && p < b, cx = bx + w / 2 + (j - 1) * 112, r = dang ? 44 + Math.sin(t * 9) * 2 : 38; g.fillStyle = dang ? '#5B21B6' : p >= b ? '#D9CCF7' : '#EEF0F4'; g.beginPath(); g.arc(cx, by + h / 2, r, 0, TAU); g.fill(); font(42, 700); g.textAlign = 'center'; g.fillStyle = dang ? '#fff' : p >= b ? '#5B21B6' : '#6B7280'; g.fillText(k, cx, by + h / 2 + 15); g.textAlign = 'left'; });
      else if (kin) for (let j = 0; j < 9; j++) { const m = ENV(N.who, t - Math.abs(j - 4) * 0.04), a = 12 + m * (62 - Math.abs(j - 4) * 7) * (0.6 + 0.4 * Math.sin(t * 13 + j * 1.9)); g.fillStyle = '#5B21B6'; rr(bx + w / 2 + (j - 4) * 24 - 6, by + h / 2 - a / 2, 12, a, 6); g.fill(); }
      D1.forEach((l, j) => { const yy = by + 62 + j * 58; font(z, 700); g.fillStyle = '#8A93A3'; g.fillText(l, bx + 32, yy); const k = kep(p + 1.5 - n, 0, l.length); if (k > 0) { g.save(); g.beginPath(); g.rect(bx + 20, yy - 48, 12 + g.measureText(l.slice(0, Math.ceil(k))).width, 64); g.clip(); g.fillStyle = INK; g.fillText(l, bx + 32, yy); g.restore(); } n += l.length + 1; }); D2.forEach((l, j) => { font(43, 500); g.fillStyle = '#4B5463'; g.fillText(l, bx + 32, by + 58 + D1.length * 58 + j * 52); }); g.restore(); }
  }
  window.anh = (t, q) => { window.ve(t); return c.toDataURL('image/jpeg', q || 0.93); };
})();
