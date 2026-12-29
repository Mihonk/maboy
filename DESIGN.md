# DESIGN.md — Mihonk The Cat

## 1. Tujuan
- Memamerkan karya (proyek, galeri, video), tulisan, dan jasa.
- Nyaman di HP lebih dulu, lalu melebar ke tablet dan desktop.
- Tetap punya karakter: kucing, langit, dan bukit yang mengikuti waktu.

## 2. Prinsip
1. Karya lebih penting daripada hiasan. Hiburan ada di halaman Santai.
2. Satu layar, satu tujuan. Satu tombol utama per kelompok.
3. Keadaan selalu terlihat: memuat, kosong, gagal, berhasil.
4. Tanpa framework dan tanpa dependensi.

## 3. Warna
Tema mengikuti jam: pagi 05–11, siang 11–15, sore 15–18, malam 18–05. "Dasar" dipakai siang hari.
Token ada di `assets/css/dasar.css`. Target: teks minimal 4,5:1 dan garis minimal 3:1.

| Tema | Latar | Kartu | Teks | Aksen | Teks/kartu | Redup/kartu | #111/aksen | Garis/kartu |
|---|---|---|---|---|---|---|---|---|
| Dasar | #e3f4ff | #fffdf5 | #1c2433 | #4db6ff | 15.3:1 | 7.5:1 | 8.5:1 | 18.5:1 |
| Pagi | #d6f1ff | #fff8dc | #3b2f0b | #ffc93c | 12.3:1 | 6.9:1 | 12.3:1 | 17.7:1 |
| Sore | #ffd9c2 | #fff1e8 | #4a1f16 | #ff8a65 | 12.7:1 | 8.1:1 | 8.2:1 | 17.1:1 |
| Malam | #17163a | #2a2859 | #f5f2ff | #bb86fc | 12.3:1 | 8.3:1 | 7.1:1 | 4.8:1 |

Footer selalu gelap (`#17163a`, teks `#f5f2ff`, judul `#ffd23f`).

## 4. Tipografi
| Peran | Font | Ukuran | Tebal |
|---|---|---|---|
| H1 | Fredoka | 28–40px | 700 |
| H2 | Fredoka | 22–28px | 600 |
| H3 | Fredoka | 19px | 600 |
| Teks antarmuka | Nunito | 16px, tinggi baris 1,65 | 400 |
| Tombol | Nunito | 14px | 700 |
| Artikel | Georgia | 15–24px (bisa diatur), tinggi baris 1,8 | 400 |

Hierarki artikel: paragraf pembuka miring, H2 bergaris aksen, **tebal**, *miring*, `==sorotan==`, kutipan berlatar.

## 5. Jarak, bentuk, dan gerak
- Skala jarak: 8, 16, 24, 40px.
- Sudut: 12px (tombol, input), 16px (kartu, panel).
- Garis 2px, bayangan datar 3–4px tanpa blur.
- Transisi 0,12–0,3 detik. Semua gerak dimatikan bila `prefers-reduced-motion`.

## 6. Tata letak
- Lebar isi maksimal 1112px.
- Grid kartu: `repeat(auto-fill, minmax(min(100%, 300px), 1fr))`.
- Di bawah 760px: menu bawah 5 tombol. Di atasnya: menu atas.
- Mulai 900px: Toko (daftar + keranjang menempel) dan Kontak menjadi dua kolom.
- Detail karya: dialog layar penuh di HP, jendela 760px di layar lebar.

## 7. Halaman
| Berkas | Isi |
|---|---|
| index | Profil, statistik, proyek dan tulisan terbaru |
| karya | Tab Proyek, Galeri, Video |
| blog | Pencarian, tag, artikel, penulis, komentar |
| toko | Produk dan keranjang |
| kontak | Formulir pesan dan buku tamu |
| santai | Langit, jam, kalender, game |
| cek | Uji perangkat (tidak diindeks) |

## 8. Komponen
- **Kartu:** sampul 4:3, info, judul, ringkasan, baris aksi (aksi utama, reaksi, Bagikan).
- **Tombol:** tinggi minimal 44px, tertekan turun 3px. `.utama` memakai warna aksen.
- **Dialog:** bilah alat, garis progres baca, isi bergulir. Tombol Kembali menutup.
- **Komentar:** 5 reaksi, daftar, formulir, verifikasi anti-bot, pesan status.

## 9. Aksesibilitas
- Fokus keyboard terlihat (garis 3px).
- Tombol ikon punya `aria-label`, menu aktif ditandai `aria-current`.
- Pesan status memakai `role="status"`.

## 10. Gaya bahasa
Santai, singkat, menyapa "Anda". Pesan galat menyebut apa yang harus dilakukan.

## 11. Arsitektur
```
halaman/*.js → inti/kerangka (tema, menu, footer, dialog)
             → inti/data (cache → Spreadsheet, atau konten.json)
             → inti/util.normalisasi (validasi semua data masuk)
             → fitur/* (menggambar)
```
Aturan: logika murni (`util`, `markdown`, `game-logika`) tanpa DOM agar bisa diuji. Teks dari luar dipasang dengan `textContent`, kecuali hasil `markdown()` yang sudah di-escape.

## 12. Model keamanan
| Ancaman | Penangkal |
|---|---|
| Skrip sisipan | Escape, `urlAman`, Content Security Policy |
| Demo mengakses situs | `iframe sandbox` |
| Bot komentar dan reaksi | Turnstile diperiksa di server, sebelum kuota dipakai |
| Banjir kiriman manusia | Batas per perangkat, per menit, per hari |
| Isi tidak pantas | Komentar tersembunyi sampai disetujui |
| Item palsu | Dicocokkan dengan daftar karya |
| Rumus Spreadsheet | Awalan apostrof |

Sisa risiko: orang yang sengaja mengirim manual tetap bisa lolos (moderasi menahannya), token perangkat bisa diganti, dan kiriman sampah dalam jumlah besar bisa menghabiskan kuota harian Apps Script. `frame-ancestors` tidak bisa diatur lewat meta di GitHub Pages. Backend Admin belum diaudit.
