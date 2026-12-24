/* Đóng gói một file .ts của lib/ để lệnh chạy ngoài Next dùng chung đúng công thức với máy chủ */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { GOC } from './env.mjs';

export async function moTs(noi, ten) {
  const f = path.join(GOC, '.goi', ten + '.mjs');
  await build({ stdin: { contents: noi, resolveDir: path.join(GOC, 'lib'), loader: 'ts' }, bundle: true, platform: 'node', format: 'esm', outfile: f, external: ['pg'], logLevel: 'error' });
  return import(pathToFileURL(f).href);
}
