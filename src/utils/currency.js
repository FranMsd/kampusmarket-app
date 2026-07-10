// ============================================================
// UTIL: Formatter Mata Uang
// Dipisah dari layer API supaya bisa dipakai di mana saja
// (komponen, layar, bahkan util lain) tanpa import silang yang
// tidak perlu. Satu-satunya sumber format harga di seluruh app.
// ============================================================

// Data asli DummyJSON dalam USD — dikonversi dengan kurs simulasi
// tetap (bukan kurs real-time) supaya harga tampil dalam Rupiah
// sesuai konteks pasar kampus di Indonesia.
const USD_TO_IDR_RATE = 15800; // kurs simulasi, sesuaikan bila perlu

export function convertToIDR(usdPrice) {
  return Math.round(Number(usdPrice) * USD_TO_IDR_RATE);
}

/**
 * Format angka (dalam USD, sesuai data DummyJSON) menjadi string
 * Rupiah rapi, mis. 129.99 -> "Rp2.053.842". Tidak pernah menampilkan
 * angka mentah tanpa format.
 */
export function formatIDR(usdPrice) {
  const idrValue = convertToIDR(usdPrice);
  try {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(idrValue);
  } catch (e) {
    // Fallback manual jika Intl.NumberFormat tidak tersedia penuh
    // di environment tertentu (jaga-jaga, seharusnya jarang terjadi).
    const withSeparator = idrValue
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `Rp${withSeparator}`;
  }
}

/**
 * Format nilai yang SUDAH dalam Rupiah (bukan USD) — dipakai untuk
 * total belanja yang sudah dijumlahkan, supaya tidak dikonversi dua kali.
 */
export function formatIDRRaw(idrValue) {
  try {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(idrValue);
  } catch (e) {
    const withSeparator = Math.round(idrValue)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `Rp${withSeparator}`;
  }
}
