/* Bio mengetik, angka ringkas, dan karya terbaru */
import { SITUS } from '../konfigurasi.js';
import { BIO } from '../konten.js';
import { el, q, simpan } from '../inti/dom.js';
import { kartuProyek } from './karya.js';
import { kartuArtikel } from './blog.js';
import { isiGrid } from './kartu.js';

export function cadanganFoto() {
  const foto = document.querySelector('.hero img');
  const ganti = () => { foto.src = 'assets/images/ikon.svg'; };
  if (foto.complete && !foto.naturalWidth) ganti();
  else foto.addEventListener('error', ganti, { once: true });
}

export function ketikBio() {
  const total = BIO.reduce((n, b) => n * b.length, 1);
  let urut = simpan.get('bio-urut', Math.floor(Math.random() * total));
  const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function kalimat() {
    // 3571 tidak punya faktor bersama dengan jumlah kombinasi, jadi semua terpakai sekali per putaran
    let i = (urut * 3571) % total;
    simpan.set('bio-urut', ++urut);
    return BIO.map(b => { const k = b[i % b.length]; i = Math.floor(i / b.length); return k; }).join(' ');
  }
  (function ketik() {
    const teks = kalimat();
    q('typed-sr').textContent = teks;
    if (diam) { q('typed').textContent = teks; return; }
    let n = 0, arah = 1;
    (function jalan() {
      n += arah;
      q('typed').textContent = teks.slice(0, n);
      if (n >= teks.length) { arah = -1; setTimeout(jalan, 2800); }
      else if (n <= 0) ketik();
      else setTimeout(jalan, arah > 0 ? 45 : 20);
    })();
  })();
}

const angkaRepo = el('b', { textContent: '…' });

export function muatRepo() {
  fetch(`https://api.github.com/users/${encodeURIComponent(SITUS.github)}`)
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(d => { angkaRepo.textContent = d.public_repos; })
    .catch(() => { angkaRepo.textContent = '-'; });
}

export function tampilBeranda(data) {
  const angka = (nama, b) => el('div', { className: 'angka' }, b, el('span', { textContent: nama }));
  q('statistik').replaceChildren(
    angka('Proyek', el('b', { textContent: data.proyek.length })),
    angka('Artikel', el('b', { textContent: data.artikel.length })),
    angka('Repo GitHub', angkaRepo));
  isiGrid(q('proyek-baru'), data.proyek.slice(0, 3).map(kartuProyek), 'Belum ada proyek.');
  isiGrid(q('artikel-baru'), data.artikel.slice(0, 3).map(kartuArtikel), 'Belum ada artikel.');
}
