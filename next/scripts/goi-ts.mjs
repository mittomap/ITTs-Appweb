/* Đóng gói một file .ts của lib/ để lệnh chạy ngoài Next dùng chung đúng công thức với máy chủ */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFileSync, writeFileSync } from 'node:fs';
import { build, buildSync } from 'esbuild';
import { GOC } from './env.mjs';

export async function moTs(noi, ten) {
  goiKhung();
  const f = path.join(GOC, '.goi', ten + '.mjs');
  await build({ stdin: { contents: noi, resolveDir: path.join(GOC, 'lib'), loader: 'ts' }, bundle: true, platform: 'node', format: 'esm', outfile: f, external: ['pg'], logLevel: 'error' });
  return import(pathToFileURL(f).href);
}
/* .goi/khung-bai.mjs: hàm dựng khung bài, thẻ đề, đổi chữ buổi, lấy từ ../scripts để hai bản dùng chung một nguồn */
export function goiKhung() {
  const f = path.join(GOC, '.goi/khung-bai.mjs');
  buildSync({ stdin: { contents: "import k from './khung-bai.js'; import c from './chu-bai.js'; export const { khung, the, MO } = k; export const { doi } = c;", resolveDir: path.resolve(GOC, '../scripts'), loader: 'js' }, bundle: true, platform: 'node', format: 'esm', outfile: f, logLevel: 'error' });
  writeFileSync(path.join(GOC, '.goi/khung-bai.d.mts'), 'export const khung: (ss: any[], chinh: boolean) => any[];\nexport const the: (t: any) => any;\nexport const MO: string;\nexport const doi: (s: string) => string;\n');
  /* .goi/afi-luat.mjs: luật tài trợ thành viên, nguyên văn file của Google Sheet (scripts/apps-script/afi-luat.gs) */
  writeFileSync(path.join(GOC, '.goi/afi-luat.mjs'), readFileSync(path.resolve(GOC, '../scripts/apps-script/afi-luat.gs'), 'utf8') + '\nexport default afiLuat;\n');
  writeFileSync(path.join(GOC, '.goi/afi-luat.d.mts'), 'declare const afiLuat: (H: { sha: (s: string) => string; rnd: () => number[] }) => any;\nexport default afiLuat;\n');
}
