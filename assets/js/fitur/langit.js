/* Langit interaktif dan sapaan harian */
import { KATA } from '../konten.js';
import { q } from '../inti/dom.js';
import { pasangTema, waktu } from '../inti/kerangka.js';

const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
let langsung = true;

// kalimat berganti tiap hari; sebelum 05.00 masih dihitung malam sebelumnya
function sapaan(t) {
  const n = new Date(), d = new Date(n.getTime() - 5 * 36e5);
  const i = (Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) + 719163) % 7 * 2;
  return `Selamat ${t}! Selamat hari ${HARI[n.getDay()]}. • ${KATA[t][i]} • ${KATA[t][i + 1]}`;
}

function gambar(h) {
  const t = waktu(h), malam = t === 'malam';
  // posisi 0..1 di lintasan: siang 05-18, malam 18-05
  const u = Math.min(1, Math.max(0, malam ? ((h - 18 + 24) % 24) / 11 : (h - 5) / 13));
  const y = (1 - u) ** 2 * 130 + 2 * (1 - u) * u * -70 + u * u * 130;
  pasangTema(h);
  q('orb').setAttribute('transform', `translate(${20 + 280 * u} ${y})`);
  q('hour').value = h;
  const teks = sapaan(t);
  if (q('greet').textContent !== teks) q('greet').textContent = teks;
}

const sekarang = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; };

function ikuti(ya, h = sekarang()) {
  langsung = ya;
  q('live').setAttribute('aria-pressed', String(ya));
  gambar(h);
}

export function siapkanLangit() {
  const sky = q('sky');
  const geser = e => {
    const r = sky.getBoundingClientRect();
    const u = Math.min(1, Math.max(0, ((e.clientX - r.left) / r.width * 320 - 20) / 280));
    const h = document.documentElement.dataset.t === 'malam' ? (18 + u * 10.75) % 24 : 5 + u * 12.75;
    ikuti(false, Math.round(h * 4) / 4 % 24);
  };
  sky.addEventListener('pointerdown', e => { sky.setPointerCapture(e.pointerId); geser(e); });
  sky.addEventListener('pointermove', e => { if (sky.hasPointerCapture(e.pointerId)) geser(e); });
  q('hour').addEventListener('input', e => ikuti(false, +e.target.value));
  q('live').addEventListener('click', () => ikuti(true));
  ikuti(true);
  setInterval(() => { if (langsung) gambar(sekarang()); }, 30000);
}
