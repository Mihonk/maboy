/* Bagian yang sama di semua halaman: tema, navigasi, footer, dialog */
import { API, SITUS } from '../konfigurasi.js';
import { el, q, tautan, tombol, simpan } from './dom.js';
import { siapkanModal, jalankanRute } from './modal.js';
import { muatData } from './data.js';

const MENU = [['index', '🏠', 'Beranda'], ['karya', '🎨', 'Karya'], ['blog', '📝', 'Blog'], ['toko', '🛒', 'Toko'], ['kontak', '💬', 'Kontak']];

export const waktu = jam => jam >= 5 && jam < 11 ? 'pagi' : jam >= 11 && jam < 15 ? 'siang' : jam >= 15 && jam < 18 ? 'sore' : 'malam';
export const pasangTema = jam => { document.documentElement.dataset.t = waktu(jam); };

export function lencanaKeranjang() {
  const n = Object.values(simpan.get('keranjang', {})).reduce((a, b) => a + b, 0);
  document.querySelectorAll('[data-lencana]').forEach(e => { e.textContent = n || ''; });
}

function menu(aktif) {
  return MENU.map(([hal, ikon, nama]) => {
    const a = el('a', { href: hal + '.html' },
      el('span', { className: 'ikon', ariaHidden: 'true', textContent: ikon }), nama,
      hal === 'toko' && el('span', { className: 'lencana' }));
    a.dataset.halaman = hal;
    if (hal === 'toko') a.lastChild.dataset.lencana = '';
    if (hal === aktif) a.setAttribute('aria-current', 'page');
    return a;
  });
}

function kaki() {
  const kolom = (judul, ...isi) => el('nav', { ariaLabel: judul }, el('h2', { textContent: judul }), ...isi);
  const bukit = el('div', { className: 'bukit' });
  return el('footer', {}, bukit, el('div', { className: 'kaki' },
    el('div', { className: 'merek' }, el('img', { src: 'assets/images/ikon.svg', alt: '', width: 56, height: 56 }),
      el('div', {}, el('strong', { textContent: 'Mihonk The Cat' }), el('p', { textContent: 'Catatan kucing gabut 😸' }))),
    kolom('Jelajah', tautan('Karya', 'karya.html'), tautan('Blog', 'blog.html'), tautan('Santai dulu', 'santai.html')),
    kolom('Terhubung', tautan('Ajak ngobrol', 'kontak.html'), tautan('GitHub', 'https://github.com/' + SITUS.github, { target: '_blank', rel: 'noopener' }), el('a', { id: 'admin', textContent: 'Admin', target: '_blank', rel: 'noopener', hidden: true })),
    el('p', { className: 'hak', textContent: `© ${new Date().getFullYear()} Mihonk` })));
}

// tautan Admin hanya kemudahan tampilan; keamanan ada di backend Admin
function aturAdmin() {
  if (!API) return;
  const perbarui = () => {
    if (location.hash === '#admin') simpan.set('admin', true);
    if (location.hash === '#keluar') simpan.set('admin', false);
    q('admin').hidden = !simpan.get('admin', false);
  };
  q('admin').href = API + '?admin';
  addEventListener('hashchange', perbarui);
  perbarui();
}

function sembunyikan() {
  SITUS.sembunyikan.toLowerCase().split(',').map(x => x.trim()).filter(Boolean).forEach(nama => {
    const hal = { obrolan: 'kontak' }[nama] || nama;
    if (!/^[a-z]+$/.test(hal)) return;
    document.querySelectorAll(`[data-bagian="${hal}"], a[href="${hal}.html"]`).forEach(e => { e.hidden = true; });
  });
}

/* tampil(data) digambar oleh tiap halaman */
export function mulai(halaman, tampil) {
  pasangTema(new Date().getHours());
  const utama = q('utama');
  const merek = tautan('Mihonk', 'index.html', { className: 'logo' });
  document.body.prepend(el('header', { className: 'atas' }, merek, el('nav', { ariaLabel: 'Menu utama' }, ...menu(halaman))));
  document.body.append(el('nav', { className: 'bawah', ariaLabel: 'Menu bawah' }, ...menu(halaman)), kaki());
  siapkanModal();
  aturAdmin();
  lencanaKeranjang();
  addEventListener('storage', lencanaKeranjang);
  if (!tampil) return;

  const info = el('p', { className: 'info', role: 'status', textContent: 'Memuat isi…' });
  utama.prepend(info);
  muatData(data => {
    info.remove();
    tampil(data);
    sembunyikan();
    jalankanRute();
  }, () => {
    info.replaceChildren('Isi gagal dimuat. ', tombol('Coba lagi', () => location.reload()));
  });
}
