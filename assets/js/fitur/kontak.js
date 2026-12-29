import { API, SITUS } from '../konfigurasi.js';
import { q } from '../inti/dom.js';
import { kontakSah } from '../inti/util.js';
import { kirimAdmin } from '../inti/api.js';
import { bukaWa } from './wa.js';
import { interaksi } from './interaksi.js';

const nilai = id => q(id).value.trim();
const lapor = pesan => { q('a-status').textContent = pesan; };

function pengajuan() {
  const nama = nilai('a-nama'), isi = nilai('a-isi');
  if (!nama || !isi) { lapor('Isi nama dan pesan dulu.'); return null; }
  lapor('');
  return `[${q('a-jenis').value}] dari ${nama}\n\n${isi}`;
}

async function kirim() {
  const nama = nilai('a-nama'), kontak = nilai('a-kontak'), isi = nilai('a-isi');
  if (!nama || !kontak || !isi) return lapor('Isi nama, kontak, dan pesan dulu.');
  if (!kontakSah(kontak)) return lapor('Isi nomor WhatsApp atau email yang benar.');
  q('kirim-kotak').disabled = true;
  lapor('Mengirim…');
  const h = await kirimAdmin({ tipe: 'pesan', jenis: q('a-jenis').value, nama, kontak, isi, web: q('jebakan').value });
  lapor(h.ok ? 'Pesan terkirim. Terima kasih.' : h.pesan);
  if (h.ok) q('a-isi').value = '';
  q('kirim-kotak').disabled = false;
}

export function siapkanKontak() {
  if (API) {
    q('kirim-kotak').hidden = false;
    q('kirim-kotak').onclick = kirim;
  }
  q('kirim-wa').onclick = () => { const p = pengajuan(); if (p) lapor(bukaWa(SITUS.whatsapp, p)); };
  q('kirim-email').onclick = () => {
    const p = pengajuan();
    if (!p) return;
    if (!SITUS.email) return lapor('Email belum diisi pemilik situs.');
    location.href = `mailto:${encodeURIComponent(SITUS.email)}?subject=Pengajuan%20dari%20website&body=${encodeURIComponent(p)}`;
  };
  q('komentar-halaman').append(interaksi('halaman') ?? 'Komentar publik belum diaktifkan.');
}
