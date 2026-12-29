/* Build: periksa rujukan berkas dan CSP, lalu salin hanya berkas publik ke _site/ */
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';

const AKAR = new URL('..', import.meta.url).pathname;
const KELUAR = join(AKAR, '_site');
const html = readdirSync(AKAR).filter(f => f.endsWith('.html'));
const js = readdirSync(join(AKAR, 'assets/js'), { recursive: true }).filter(f => f.endsWith('.js')).map(f => join('assets/js', f));
const masalah = [];

function periksa(berkas, pola) {
  for (const [, tujuan] of readFileSync(join(AKAR, berkas), 'utf8').matchAll(pola)) {
    const bersih = tujuan.split(/[#?]/)[0];
    if (!bersih || /^([a-z]+:|\/|\$)/i.test(bersih)) continue;
    const dasar = berkas.endsWith('.js') && bersih.startsWith('.') ? dirname(berkas) : '';
    if (!existsSync(join(AKAR, dasar, bersih))) masalah.push(`${berkas}: ${tujuan} tidak ada`);
  }
}

html.forEach(f => periksa(f, /(?:href|src)="([^"]+)"/g));
js.forEach(f => periksa(f, /^import [^'\n]*'([^']+)'/gm));
JSON.parse(readFileSync(join(AKAR, 'konten.json'), 'utf8'));

const csp = new Set(html.filter(f => f !== '404.html').map(f => readFileSync(join(AKAR, f), 'utf8').match(/Content-Security-Policy" content="([^"]+)"/)?.[1]));
if (csp.size !== 1 || csp.has(undefined)) masalah.push('CSP tidak seragam di semua halaman');

if (masalah.length) {
  console.error(masalah.join('\n'));
  process.exit(1);
}
rmSync(KELUAR, { recursive: true, force: true });
mkdirSync(KELUAR);
for (const f of [...html, 'konten.json', 'assets', 'posts']) cpSync(join(AKAR, f), join(KELUAR, f), { recursive: true });
console.log(`Build selesai: ${html.length} halaman, ${js.length} modul`);
