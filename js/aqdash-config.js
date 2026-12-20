/* =====================================================================
   KONFIGURASI: ISI BAGIAN INI SAJA. Bagian lain tidak perlu diubah.
   ===================================================================== */
window.AQUAPLANT_CONFIG = {
  // Mode awal: 'dummy' (data contoh) atau 'asli' (data sensor dari Firebase).
  // Pengunjung bisa mengganti lewat tombol di bagian atas halaman.
  // Bisa juga lewat alamat: alamat#dashboard dengan ?mode=asli di depan #
  DEFAULT_MODE: 'dummy',

  FIREBASE: {
    // Alamat Realtime Database. Firebase Console > Build > Realtime Database,
    // salin alamat di bagian atas tab "Data", contoh:
    //   https://aquaplant-1234-default-rtdb.asia-southeast1.firebasedatabase.app
    // Dasbor hanya membaca, dan aturan database mengizinkan baca publik,
    // jadi tidak perlu apiKey di sini. apiKey, email, dan sandi hanya dipakai
    // oleh ESP32 (lihat esp32_aquaplant.ino).
    databaseURL: 'https://NAMA-PROYEK-default-rtdb.asia-southeast1.firebasedatabase.app'
  },

  // Nama node utama di database (sama dengan ROOT_PATH di kode ESP32).
  ROOT_PATH: 'aquaplant',

  // Sensor dianggap offline bila tidak ada data baru selama sekian detik.
  // Isi sekitar 3 kali selang kirim ESP32 (ESP32 contoh mengirim tiap 60 detik).
  OFFLINE_AFTER_S: 180,

  // Jumlah pembacaan riwayat yang dimuat (1 pembacaan per menit = 1440 per hari).
  HISTORY_POINTS: 1440,
  // Seberapa sering riwayat disegarkan dari database (detik).
  HISTORY_RESYNC_S: 300,
  // Bila browser tidak mendukung EventSource, data terbaru ditanyakan tiap sekian detik.
  POLL_FALLBACK_S: 10,

  // Zona waktu untuk tampilan jam. Kosongkan ('') untuk memakai zona waktu perangkat.
  TIMEZONE: 'Asia/Jakarta',

  // Mode Dummy: data contoh berganti tiap sekian detik.
  DUMMY_INTERVAL_S: 5
};
