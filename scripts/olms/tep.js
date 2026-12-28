/* Ảnh, file nghe, video của bài lấy từ OLMS: tải về, nén, cho app dùng bản đã nén (anh yêu cầu 28/12/2026).
     node scripts/olms/tep.js [thư mục dữ liệu thô]      tải và nén tệp mới, đổi địa chỉ trong src/js/data/ sang assets/olms/, dọn tệp không còn dùng
     XEM=1: chỉ đếm. LUONG=6: số tệp làm cùng lúc.
   Ảnh: WebP, cạnh dài tối đa 480 px (ảnh từ vựng) hoặc 1120 px (ảnh trong bài, ảnh bìa). File nghe: MP3 mono, 48 kbps (dài hơn 30 giây thì 32 kbps, lời nói vẫn rõ, GitHub Pages chỉ cho cả trang 1 GB). Video: MP4 cao tối đa 720.
   Tệp nào tải hay nén không được thì bài vẫn dùng địa chỉ OLMS, lượt sau thử lại. OLMS chỉ đọc: chỉ GET tệp công khai, không gửi tài khoản.
   Sổ tệp: tep.json { "tên tệp trên OLMS": cỡ gốc }. Tên tệp trong app = băm (tên + cỡ gốc), nên OLMS thay tệp cùng tên (cỡ khác) thì ra tệp mới, trình duyệt không giữ bản cũ.
   Các công cụ khác vẫn so bài bằng địa chỉ OLMS: đọc lên thì goc(), ghi xuống thì xuong(). Cần ffmpeg. */
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto'), { execFile } = require('child_process');
const root = path.join(__dirname, '../..'), SO = path.join(__dirname, 'tep.json'), HOST = 'https://olms.ieltsthetutors.edu.vn/api/media/file/', DAT = 'assets/olms/', DATA = path.join(root, 'src/js/data');
const so = fs.existsSync(SO) ? JSON.parse(fs.readFileSync(SO, 'utf8')) : {};
const loai = (t) => (/\.(mp3|wav|m4a|ogg|aac|webm)$/i.test(t) ? 'mp3' : /\.(mp4|mov)$/i.test(t) ? 'mp4' : /\.(png|jpe?g|jfif|webp|avif|gif)$/i.test(t) || !/\.\w{2,5}$/.test(t) ? 'webp' : '');
const dich = (t) => { const h = crypto.createHash('sha1').update(t + '|' + so[t]).digest('hex'); return DAT + h.slice(0, 2) + '/' + h.slice(2, 14) + '.' + loai(t); };
const RE = new RegExp('"' + HOST.replace(/[.]/g, '\\.') + '((?:[^"\\\\]|\\\\.)+)"', 'g');
/* Văn bản JSON hay mã nguồn: địa chỉ OLMS thành địa chỉ trong app, tệp nào chưa nén thì để nguyên */
const xuong = (s) => s.replace(RE, (m, t) => { const k = JSON.parse('"' + t + '"'); return so[k] ? '"' + dich(k) + '"' : m; });
/* Dữ liệu đọc từ app: trả về địa chỉ OLMS để so với bản mới tải */
const goc = (o) => { const N = {}; Object.keys(so).forEach((k) => { N[dich(k)] = HOST + k; });
  const di = (x) => { if (typeof x === 'string') return x.startsWith(DAT) && N[x] ? N[x] : x; if (x && typeof x === 'object') Object.keys(x).forEach((k) => { const v = di(x[k]); if (v !== x[k]) x[k] = v; }); return x; };
  return di(o); };
module.exports = { goc, xuong };
if (require.main !== module) return;

const chay = (cmd, a) => new Promise((ok, no) => execFile(cmd, a, { timeout: 180000, maxBuffer: 1e8, encoding: 'utf8' }, (e, o, er) => (e ? no(new Error(String(er || e.message).trim().split('\n').pop().slice(0, 160))) : ok(o))));
const FF = ['-hide_banner', '-loglevel', 'error', '-y', '-i'];
const nen = { webp: (i, o, c) => chay('ffmpeg', [...FF, i, '-frames:v', '1', '-vf', `scale='if(gte(iw,ih),min(${c},iw),-1)':'if(gte(iw,ih),-1,min(${c},ih))':flags=lanczos`, '-map_metadata', '-1', '-c:v', 'libwebp', '-quality', '76', '-compression_level', '5', o]),
  mp3: async (i, o) => { const s = +(await chay('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', i])) || 0;
    return chay('ffmpeg', [...FF, i, '-vn', '-map_metadata', '-1', '-ac', '1', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', s > 30 ? '32k' : '48k', o]); },
  mp4: (i, o) => chay('ffmpeg', [...FF, i, '-map_metadata', '-1', '-vf', "scale=-2:'min(720,ih)'", '-c:v', 'libx264', '-crf', '27', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '80k', '-movflags', '+faststart', o]) };
(async () => {
  const tho = process.argv[2], files = fs.readdirSync(DATA).filter((f) => f.endsWith('.js')), can = {}, coMoi = {};
  /* Cỡ tệp hiện có trên OLMS (nếu vừa tải dữ liệu thô): khác sổ thì tệp đã bị thay */
  if (tho) ['media', 'kho/m'].forEach((d) => { const p = path.join(tho, d); if (fs.existsSync(p)) fs.readdirSync(p).filter((f) => f.endsWith('.json')).forEach((f) => { try { JSON.parse(fs.readFileSync(path.join(p, f), 'utf8')).docs.forEach((m) => { if (m.url && m.filesize) coMoi[encodeURI(decodeURI(m.url)).split('/file/')[1]] = m.filesize; }); } catch (e) { /* trang hỏng: bỏ qua */ } }); });
  const ve = Object.fromEntries(Object.keys(so).map((k) => [dich(k), k]));
  const oLms = (s) => s.replace(/"(assets\/olms\/[^"]+)"/g, (m, p) => (ve[p] ? JSON.stringify(HOST + ve[p]) : m));
  const txt = Object.fromEntries(files.map((f) => [f, oLms(fs.readFileSync(path.join(DATA, f), 'utf8'))]));
  files.forEach((f) => { for (const [, t] of txt[f].matchAll(RE)) { const k = JSON.parse('"' + t + '"'); can[k] = Math.max(can[k] || 0, f === 'vtopics.js' ? 480 : 1120); } });
  Object.keys(so).forEach((k) => { if (!can[k] || (coMoi[k] && coMoi[k] !== so[k]) || !fs.existsSync(path.join(root, dich(k)))) delete so[k]; });
  /* Ảnh bìa chủ đề dùng cỡ lớn hơn ảnh của từng từ */
  for (const [, t] of (txt['vtopics.js'] || '').matchAll(/"img":"https:\/\/olms[^"]*\/file\/([^"]+)"/g)) can[JSON.parse('"' + t + '"')] = 800;
  const L = Object.keys(can).filter((k) => !so[k] && loai(k)), lo = []; let i = 0, vao = 0, ra = 0, xong = 0;
  console.log(`Tệp đang dùng: ${Object.keys(can).length}, cần tải: ${L.length}`); if (process.env.XEM) return;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tep-'));
  const ghi = () => { const T = {}; Object.keys(so).sort().forEach((k) => { T[k] = so[k]; }); fs.writeFileSync(SO, JSON.stringify(T, null, 0).replace(/,"/g, ',\n"') + '\n'); };
  const tho1 = async (n) => { while (i < L.length) { const k = L[i++], a = path.join(tmp, n + '.vao'), e = loai(k), b = path.join(tmp, n + '.' + e);
    try {
      await chay(path.join(__dirname, 'goi.sh'), ['tep', k, a]);
      const c = fs.statSync(a).size; await nen[e](a, b, can[k]); let s = fs.statSync(b).size; if (!s) throw new Error('nén ra tệp trống');
      /* Bản gốc đã gọn hơn bản nén, cùng định dạng: dùng bản gốc */
      const f = c <= s && k.toLowerCase().endsWith('.' + e) ? a : b; s = Math.min(s, f === a ? c : s);
      so[k] = c; const o = path.join(root, dich(k)); fs.mkdirSync(path.dirname(o), { recursive: true }); fs.copyFileSync(f, o); vao += c; ra += s;
    } catch (er) { delete so[k]; lo.push(k + ': ' + er.message); }
    if (++xong % 500 === 0) { ghi(); console.log(`${xong}/${L.length}  ${(vao / 1e6).toFixed(0)} MB còn ${(ra / 1e6).toFixed(0)} MB`); } } };
  await Promise.all(Array.from({ length: +process.env.LUONG || 6 }, (_, n) => tho1(n))); fs.rmSync(tmp, { recursive: true, force: true });
  ghi(); let doi = 0;
  /* Đọc lại file ngay trước khi ghi: trong lúc tải có thể đã có người sửa chỗ khác */
  files.forEach((f) => { const p = path.join(DATA, f), c = fs.readFileSync(p, 'utf8'), s = xuong(oLms(c)); if (s !== c) { fs.writeFileSync(p, s); doi++; } });
  /* Dọn tệp không còn bài nào dùng */
  /* tệp bài còn nhắc tới mà sổ không có (sổ bị sửa tay): giữ lại, không xóa */
  const giu = new Set(Object.keys(so).map(dich)); files.forEach((f) => [...fs.readFileSync(path.join(DATA, f), 'utf8').matchAll(/"(assets\/olms\/[^"]+)"/g)].forEach((m) => giu.add(m[1])));
  const D = path.join(root, DAT); let bo = 0;
  if (fs.existsSync(D)) fs.readdirSync(D).forEach((d) => fs.readdirSync(path.join(D, d)).forEach((f) => { if (!giu.has(DAT + d + '/' + f)) { fs.unlinkSync(path.join(D, d, f)); bo++; } }));
  console.log(`Đã nén ${L.length - lo.length} tệp: ${(vao / 1e6).toFixed(1)} MB còn ${(ra / 1e6).toFixed(1)} MB. Dọn ${bo} tệp cũ.` + (lo.length ? `\nChưa tải được ${lo.length} tệp, tạm dùng địa chỉ OLMS:\n- ` + lo.slice(0, 20).join('\n- ') : ''));
  console.log('SO_DOI=' + doi);
})();
