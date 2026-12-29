export const q = id => document.getElementById(id);

export function el(tag, props = {}, ...anak) {
  const e = document.createElement(tag);
  if (tag === 'img') { e.referrerPolicy = 'no-referrer'; e.decoding = 'async'; }
  Object.assign(e, props);
  e.append(...anak.filter(Boolean));
  return e;
}

export const tombol = (teks, aksi, kelas = '') => el('button', { type: 'button', textContent: teks, className: kelas, onclick: aksi });
export const tautan = (teks, href, props = {}) => el('a', { textContent: teks, href, ...props });
export const luar = (teks, href) => tautan(teks, href, { className: 'tombol', target: '_blank', rel: 'noopener' });
export const kosong = teks => el('p', { className: 'kosong', textContent: teks });

export const simpan = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* penyimpanan diblokir */ } }
};
