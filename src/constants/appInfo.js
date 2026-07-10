// ============================================================
// CONSTANTS: Informasi Aplikasi
// Dipakai di halaman About, Settings, dan Profile — satu sumber
// data supaya tidak ada nilai versi/nama yang berbeda di tiap layar.
// ============================================================

export const APP_INFO = {
  name: 'KampusMarket',
  version: '2.0.0',
  tagline: 'Kios jual-beli barang bekas mahasiswa',
  description:
    'KampusMarket adalah aplikasi marketplace yang membantu mahasiswa jual-beli barang bekas (elektronik, fashion, aksesoris) di lingkungan kampus secara praktis dan tepercaya.',
  developer: 'Kelompok Praktikum Pemrograman Mobile',
  year: '2026',
};

// Data profil contoh (mahasiswa) — dipakai di ProfileScreen selama
// belum ada field NPM/Prodi sungguhan dari proses registrasi.
export const DEFAULT_STUDENT_INFO = {
  npm: '2024510123',
  prodi: 'Teknik Informatika',
};
