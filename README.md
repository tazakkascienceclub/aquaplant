# Aqua Plant (aquaplant.scientaz.id)

Situs tiga bahasa (Indonesia, Inggris, Arab) untuk artikel penelitian "AquaPlant: Pengembangan Sistem Akuaponik Cerdas IoT Berbiofilter untuk Pemantauan Kualitas Air Otomatis dan Produksi Ikan Mas dan Selada yang Berkelanjutan", KMI Pondok Modern Tazakka. Berisi Beranda, Artikel (13 halaman + PDF), Tim Peneliti (6 video), Institusi, Galeri, Dasbor grafik, dan Testimoni.

Situs statis (HTML, CSS, JavaScript) tanpa proses build. Dipublikasikan dengan GitHub Pages (branch `main`, folder root) di domain `aquaplant.scientaz.id` (lihat `CNAME`).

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
