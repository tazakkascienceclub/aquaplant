# Aqua Plant (aquaplant.scientaz.id)

Situs tiga bahasa (Indonesia, Inggris, Arab) untuk artikel penelitian "AquaPlant: Pengembangan Sistem Akuaponik Cerdas IoT Berbiofilter untuk Pemantauan Kualitas Air Otomatis dan Produksi Ikan Mas dan Selada yang Berkelanjutan", KMI Pondok Modern Tazakka. Berisi Beranda, Artikel (13 halaman + PDF), Tim Peneliti (6 video), Institusi, Galeri, Dasbor pemantauan sensor, dan Testimoni.

Situs statis (HTML, CSS, JavaScript) tanpa proses build. Dipublikasikan dengan GitHub Pages (branch `main`, folder root) di domain `aquaplant.scientaz.id` (lihat `CNAME`).

## Dasbor (menu Dashboard)

Halaman `#dashboard` adalah dasbor pemantauan AquaPlant (5 sensor: suhu, pH, TDS, kekeruhan, level air) dengan mode **Dummy** (data contoh) dan **Asli** (data sensor dari Firebase Realtime Database, diperbarui otomatis, dengan status "Sensor offline" dan waktu data terakhir).

- `js/aqdash.js`: kode dasbor. `css/aqdash.css`: gaya. `js/d3.min.js`: pustaka grafik (d3 v7).
- `js/aqdash-config.js`: **satu-satunya file yang perlu diisi.** Isi `FIREBASE.databaseURL` dengan alamat Realtime Database, lalu ubah `DEFAULT_MODE` ke `'asli'` bila sensor sudah mengirim data. Dasbor hanya membaca (aturan database: baca publik, tulis hanya akun perangkat), jadi tidak ada kunci rahasia di repo ini.
- Pengunjung dapat berganti mode lewat tombol Dummy/Asli di dasbor, atau lewat `?mode=asli` sebelum tanda `#` pada alamat.

## Backend (Supabase)

Proyek Supabase: **Website science** (`rxfmwgubbmwlyxeefbdk`). Skema ada di `supabase/aquaplant.sql`. Situs memanggil REST API Supabase langsung dari `js/backend.js` memakai kunci *publishable* (publik, aman di browser). Jangan pernah memasukkan service_role / secret key ke repo ini.

| Tabel | Isi | Aturan akses publik |
|---|---|---|
| `aquaplant_testimoni` | Testimoni pengunjung (teks; nama kosong = Anonim) | Kirim: boleh (status otomatis `menunggu`). Baca: hanya yang `disetujui`. Ubah/hapus: tidak. Maks. 20 kiriman per 10 menit. |

### Moderasi

Supabase -> Table Editor -> `aquaplant_testimoni` -> ubah kolom `status` dari `menunggu` ke `disetujui` (atau `ditolak`).

## Catatan

- Foto panggung untuk halaman Tim belum ada (`STAGE_PHOTO = null` di `js/team.js`), sehingga latar panggung digambar otomatis. Untuk memakai foto, taruh file di `assets/` lalu isi `STAGE_PHOTO` dengan path-nya.
- Testimoni video dari versi lama (penyimpanan artifact Claude) tidak dibawa; testimoni kini berupa teks.

## Mencoba di komputer

Jalankan `python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.
