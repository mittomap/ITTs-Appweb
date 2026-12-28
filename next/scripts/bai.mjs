/* Bài học, đề: file ↔ PostgreSQL (bảng ở bang/002_bai_tap.sql). Cần URL_DATABASE.
   npm run bai -- nap [--sau-lay]    đưa bài trong ../src/js/data vào database. Mục mới thì thêm, mục nguồn vừa đổi thì cập nhật, mục đã sửa trong admin hoặc đang có nháp thì giữ nguyên và ghi dấu.
                                     --sau-lay: file vừa lấy từ database bằng lệnh lay rồi được công cụ OLMS sửa, chỉ nhận đúng những mục công cụ vừa đổi
   npm run bai -- so                 đối chiếu từng mục giữa file và database (thoát 1 nếu lệch)
   npm run bai -- lay                viết lại các file bài trong ../src/js/data từ database (dùng khi mã nguồn không còn giữ bài: công cụ OLMS, bộ kiểm, bản tĩnh)
   npm run bai -- xuat <file.json>   sao lưu mọi bài, đề ra một file
   npm run bai -- khoi-phuc <file>   nạp file sao lưu vào database TRỐNG
   npm run bai -- go                 kiểm điều kiện để bỏ các file bài khỏi mã nguồn, liệt kê; bỏ thật thì thêm --that --database=<tên lệnh này in ra> */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { GOC, urlDb } from './env.mjs';
import { moTs } from './goi-ts.mjs';

const R = path.resolve(GOC, '..'), D = 'src/js/data/', LA = /\/data\/(?:sessions-|practice|mock)[\w-]*\.js$/, MOC = path.join(GOC, '.goi/bai-lay.json');
const [viec, ...doi_] = process.argv.slice(2), co = (k) => doi_.includes(k), dung = (m) => { console.error('✗ ' + m); process.exit(1); };
if (!urlDb()) dung('Chưa đặt URL_DATABASE');
process.env.URL_DATABASE = urlDb();
const T = await moTs("export * from './may-chu/don-vi'; export { docMuc, napNguon, boKhoKhoiBlob } from './may-chu/kho'; export { db, pool } from './db';", 'bai-kho');

/* Đọc bài như app đọc: chạy các file dữ liệu theo thứ tự trong dev.html */
function docFile() {
  const F = [...readFileSync(path.join(R, 'dev.html'), 'utf8').matchAll(/src="(src\/js\/data\/[^"?]+)/g)].map((m) => m[1]), w = { App: { COURSE_SESSIONS: {} }, addEventListener() {} }; w.window = w; vm.createContext(w);
  const thieu = F.filter((f) => LA.test(f) && !existsSync(path.join(R, f))), nguon = {}; if (thieu.length) dung(`Mã nguồn không còn ${thieu.length} file bài (vd ${thieu[0]}). Cần file thì chạy: npm run bai -- lay`);
  const A = w.App, chup = () => [...(A.PRACTICE || []).map((t) => 'de:' + t.id), ...(A.MOCKS || []).map((t) => 'thi:' + t.id)];
  for (const f of F) { const truoc = new Set(chup()); vm.runInContext(readFileSync(path.join(R, f), 'utf8'), w, { filename: f }); chup().forEach((u) => { if (!truoc.has(u)) nguon[u] = f; }); }
  const K = JSON.parse(JSON.stringify(Object.fromEntries(T.KHOA_KHO.map((k) => [k, A[k]]))));
  return { M: T.tach(K), file: (u) => { const [l, a] = u.split(':'); return nguon[u] || (l === 'bai' ? `${D}sessions-${a}.js` : ''); }, F };
}
const docDb = () => T.docMuc(T.db);
function soSanh(A, B) { const L = []; new Set([...Object.keys(A), ...Object.keys(B)]).forEach((u) => { if (!(u in A)) L.push(['chỉ có trong database', u]); else if (!(u in B)) L.push(['chỉ có trong file', u]); else if (JSON.stringify(A[u]) !== JSON.stringify(B[u])) L.push(['khác nhau', u]); }); return L; }
const dem = (M) => { const n = (d) => Object.keys(M).filter((u) => u.startsWith(d)).length; let phan = 0, cau = 0; Object.keys(M).forEach((u) => { if (u.startsWith('bai:')) { phan += M[u].parts.length; M[u].parts.forEach((p) => { cau += p.pages.length; }); } else if (/^(de|thi):/.test(u)) cau += T.tachDe(M[u]).cau.length; }); return `${n('khoa:')} khóa, ${n('bai:')} bài học, ${phan} phần, ${n('de:')} đề luyện, ${n('thi:')} đề thi thử, ${cau} câu và trang học`; };
const inL = (L, n = 20) => { L.slice(0, n).forEach((x) => console.log('  -', [].concat(x).join(': '))); if (L.length > n) console.log(`  … và ${L.length - n} mục nữa`); };
/* Nội dung đã xuất bản kèm trong mã nguồn (content-data.js): thành bản đầu tiên của phần ngoài kho bài */
const blob = () => { const w = { window: {} }; vm.runInNewContext(readFileSync(path.join(R, 'content-data.js'), 'utf8'), w); return JSON.stringify(T.boKhoKhoiBlob(w.window.ITTS_CONTENT || {})); };
const J = (x) => JSON.stringify(x).replace(/[\u2028\u2029]/g, (c) => '\\u' + c.charCodeAt(0).toString(16));

try {
  if (viec === 'nap') {
    /* --neu-co: lúc triển khai. Bản thử của Vercel (Preview) không ghi vào database, mã nguồn đã bỏ bài thì thôi */
    if (co('--neu-co') && process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') { console.log('Bản thử: bỏ qua nạp bài.'); process.exit(0); }
    if (co('--neu-co') && !existsSync(path.join(R, D, 'sessions-vstep-b1.js'))) { console.log('Mã nguồn không còn giữ bài, bài nằm trong database.'); process.exit(0); }
    const { M, file } = docFile(), moc = co('--sau-lay') ? JSON.parse(readFileSync(MOC, 'utf8')) : undefined, r = await T.napNguon(M, { file, blob: blob(), moc });
    console.log(r.dau ? `Đã đưa vào database: ${dem(M)}.` : `Cập nhật ${r.doi.length} mục, ${r.giong} mục giống sẵn, giữ ${r.giu.length} mục đã sửa trong admin.`); if (!r.dau) inL(r.doi); if (r.giu.length) { console.log('Nguồn có bản mới nhưng đang giữ bản sửa trong admin:'); inL(r.giu); }
  } else if (viec === 'so') {
    const { M } = docFile(), B = await docDb(), L = soSanh(M, B); console.log('File    :', dem(M)); console.log('Database:', dem(B));
    if (L.length) { console.log(`✗ ${L.length} mục lệch:`); inL(L, 40); process.exitCode = 1; } else console.log(`✓ Khớp từng ký tự cả ${Object.keys(M).length} mục.`);
  } else if (viec === 'xuat') {
    const f = doi_.find((x) => !x.startsWith('-')); if (!f) dung('Thiếu tên file'); const M = await docDb(); writeFileSync(f, JSON.stringify({ app: 'the-tutors-bai', at: new Date().toISOString(), muc: M })); console.log(`Đã ghi ${f}: ${dem(M)}.`);
  } else if (viec === 'khoi-phuc') {
    const f = doi_.find((x) => !x.startsWith('-')), v = JSON.parse(readFileSync(f, 'utf8')); if (v.app !== 'the-tutors-bai') dung('Không phải file sao lưu bài'); if (Object.keys(await docDb()).some((u) => !u.startsWith('tt:'))) dung('Database đang có bài. Lệnh này chỉ dùng cho database trống.');
    const r = await T.napNguon(v.muc, { file: () => '', blob: blob() }); console.log(`Đã khôi phục ${r.doi.length} mục: ${dem(v.muc)}.`);
  } else if (viec === 'lay') {
    const M = await docDb(), K = T.ghep(M), SRC = Object.fromEntries((await T.db.query('select item_key u, source_file file from content_sources')).rows.map((x) => [x.u, x.file])), F = [...readFileSync(path.join(R, 'dev.html'), 'utf8').matchAll(/src="(src\/js\/data\/[^"?]+)/g)].map((m) => m[1]).filter((f) => LA.test(f)), G = Object.fromEntries(F.map((f) => [f, []]));
    const dau = (x) => `/* ${x} Lấy từ database bằng lệnh npm run bai -- lay, không sửa tay. */\n(function (A) {\n`, cuoi = '})(window.App);\n', cid = (f) => (f.match(/sessions-([\w-]+)\.js/) || [])[1];
    /* đề giữ đúng file cũ để thứ tự trong app không đổi; đề tạo trong admin nằm ở file cuối cùng loại */
    [['PRACTICE', 'de', /practice/], ['MOCKS', 'thi', /mock/]].forEach(([k, l, re]) => { const L = F.filter((f) => re.test(f)); let nay = 0; K[k].forEach((t) => { const i = L.indexOf(SRC[l + ':' + t.id]); if (i > nay) nay = i; G[L[nay]].push(t); }); });
    F.forEach((f) => { const c = cid(f); let s = dau('Nội dung bài.');
      if (c) { const L = c === T.CHINH ? K.VSTEP_SESSIONS : K.COURSE_SESSIONS[c] || []; s += (c === T.CHINH ? '  A.VSTEP_SESSIONS = [' : `  A.COURSE_SESSIONS = A.COURSE_SESSIONS || {};\n  A.COURSE_SESSIONS['${c}'] = [`) + `\n${L.map((x) => '    ' + J(x)).join(',\n')}\n  ];\n`; delete K.COURSE_SESSIONS[c]; }
      else { const k = /mock/.test(f) ? 'MOCKS' : 'PRACTICE'; s += `  A.${k} = A.${k} || [];\n` + (G[f].length ? `  A.${k}.push(\n${G[f].map((x) => '    ' + J(x)).join(',\n')}\n  );\n` : ''); }
      writeFileSync(path.join(R, f), s + cuoi); });
    const them = Object.keys(K.COURSE_SESSIONS).filter((c) => K.COURSE_SESSIONS[c].length); if (them.length) console.log('Khóa tạo trong admin, không có file riêng:', them.join(', '));
    /* Mốc là file ngay sau khi viết. Khóa, lộ trình không viết lại (vẫn ở courses.js, roadmap.js) nên mốc là bản trong mã nguồn: công cụ không đụng thì chỗ sửa trong admin còn nguyên */
    const S = docFile().M; writeFileSync(MOC, JSON.stringify(Object.fromEntries(Object.keys(S).map((u) => [u, T.bam(S[u])])))); console.log(`Đã viết ${F.length} file: ${dem(M)}.`);
  } else if (viec === 'go') {
    const url = new URL(urlDb()), DB = url.hostname + url.pathname;
    const { M, F } = docFile(), B = await docDb(), L = soSanh(M, B).filter((x) => x[0] !== 'chỉ có trong database'), SRC = Object.fromEntries((await T.db.query('select item_key u, content_hash bam from content_sources')).rows.map((x) => [x.u, x.bam]));
    const chuaVao = L.filter((x) => SRC[x[1]] !== T.bam(M[x[1]])), ds = F.filter((f) => LA.test(f)), dist = execFileSync('git', ['ls-files', 'dist'], { cwd: R, encoding: 'utf8' }).split('\n').filter((f) => f && f !== 'dist/trang-tinh.json'); /* dist/ là bản dựng của trang GitHub, bên trong có nguyên nội dung bài; Next chỉ cần danh sách trang tĩnh */
    if (chuaVao.length) { inL(chuaVao); dung(`${chuaVao.length} mục trong mã nguồn chưa vào database. Chạy: npm run bai -- nap`); } /* mục đã nhập rồi được sửa, xóa trong admin thì không tính là thiếu */
    const co = new Set((await T.db.query('select distinct name ten from content_packs')).rows.map((x) => x.ten)), thieu = ['khung', 'de', ...new Set(Object.keys(B).filter((u) => u.startsWith('bai:')).map((u) => u.slice(0, u.lastIndexOf(':'))))].filter((x) => !co.has(x)); if (thieu.length) dung('Database chưa có gói cho học viên: ' + thieu.join(', '));
    console.log(`Mọi bài trong mã nguồn đã có trong database (${dem(B)}). Mục đã sửa trong admin sau khi chuyển: ${L.length}.`);
    console.log(`Sẽ bỏ ${ds.length} file:`); inL(ds, 60); console.log(`và ${dist.length} file dựng sẵn trong dist/ (trang GitHub Pages sẽ hết bài từ lần đẩy này, chỉ chạy khi app đã chuyển hẳn sang bản Next).`);
    if (!co('--that')) { console.log(`Chưa bỏ gì. Database đang kiểm: ${DB}. Đúng là database app đang chạy thật thì chạy: npm run bai -- go --that --database=${DB}`); }
    else if (!doi_.includes('--database=' + DB)) dung(`Cần xác nhận đúng database đang chạy thật: thêm --database=${DB}`);
    else {
      const luu = path.resolve(R, '..', `sao-luu-bai-${Date.now()}.json`); /* ngoài repo, không lỡ commit */ writeFileSync(luu, JSON.stringify({ app: 'the-tutors-bai', at: new Date().toISOString(), muc: B }));
      const doc = JSON.parse(readFileSync(luu, 'utf8')).muc; if (soSanh(B, doc).length) dung('File sao lưu không đọc lại được nguyên vẹn');
      execFileSync('git', ['rm', '-q', '--cached', '--ignore-unmatch', ...ds, ...dist], { cwd: R }); [...ds, ...dist].forEach((f) => rmSync(path.join(R, f), { force: true }));
      const GI = path.join(R, '.gitignore'), g = existsSync(GI) ? readFileSync(GI, 'utf8') : ''; if (!g.includes(D + 'sessions-*')) writeFileSync(GI, g.replace(/\n*$/, '\n') + `# Bài học, đề nằm trong PostgreSQL. Cần file để chạy công cụ thì: cd next && npm run bai -- lay\n${D}sessions-*.js\n${D}practice*.js\n${D}mock*.js\ndist/*\n!dist/trang-tinh.json\n`);
      console.log(`Đã bỏ. Bản sao lưu: ${luu} (chép ra chỗ an toàn). Xem lại bằng git status rồi commit.`);
    }
  } else dung('Lệnh: nap | so | lay | xuat <file> | khoi-phuc <file> | go');
} catch (e) { console.error('✗', e.message); process.exitCode = 1; } finally { await T.pool().end().catch(() => {}); }
