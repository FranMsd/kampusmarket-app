// ============================================================
// LAYER API — DummyJSON (https://dummyjson.com)
// Semua fungsi di sini melempar Error yang sudah diberi pesan
// ramah-pengguna (Bahasa Indonesia) supaya layer UI tinggal
// menampilkannya tanpa perlu tahu detail teknis fetch/HTTP.
// ============================================================

const BASE_URL = 'https://dummyjson.com';

async function safeFetch(url, options) {
  let response;
  try {
    response = await fetch(url, options);
  } catch (networkError) {
    // Biasanya berarti tidak ada koneksi internet sama sekali.
    throw new Error('Tidak bisa terhubung ke internet. Periksa koneksi Anda.');
  }

  if (!response.ok) {
    throw new Error(`Server merespons dengan error (kode ${response.status}).`);
  }

  try {
    return await response.json();
  } catch (parseError) {
    throw new Error('Data dari server tidak bisa dibaca. Coba lagi nanti.');
  }
}

/**
 * Ambil daftar produk. `limit=0` pada DummyJSON berarti ambil SEMUA data
 * (total 194 produk) — dipakai supaya proses kurasi kategori di bawah
 * tidak kehilangan produk yang sebetulnya relevan.
 */
export async function fetchProducts({ limit = 0 } = {}) {
  const data = await safeFetch(`${BASE_URL}/products?limit=${limit}`);
  return data.products ?? [];
}

/**
 * Ambil daftar slug kategori mentah dari server (array string sederhana).
 */
export async function fetchCategoryList() {
  const data = await safeFetch(`${BASE_URL}/products/category-list`);
  // Jaga-jaga jika API mengembalikan bentuk objek {slug,name,url} di masa depan.
  if (Array.isArray(data) && typeof data[0] === 'object') {
    return data.map((item) => item.slug ?? item.name ?? String(item));
  }
  return Array.isArray(data) ? data : [];
}

/**
 * Ambil detail satu produk berdasarkan id.
 */
export async function fetchProductById(id) {
  return safeFetch(`${BASE_URL}/products/${id}`);
}

// ------------------------------------------------------------
// KURASI KATEGORI
// DummyJSON punya banyak kategori yang tidak relevan untuk konteks
// "barang bekas mahasiswa" (mis. groceries, furniture, motorcycle,
// vehicle, lighting, fragrances). Daftar di bawah ini adalah kategori
// yang DIPERTAHANKAN — sisanya otomatis disembunyikan dari filter
// maupun dari katalog produk.
// ------------------------------------------------------------
export const CURATED_CATEGORIES = [
  'smartphones',
  'laptops',
  'tablets',
  'mobile-accessories',
  'mens-shirts',
  'mens-shoes',
  'mens-watches',
  'womens-dresses',
  'tops',
  'womens-shoes',
  'womens-watches',
  'womens-bags',
  'womens-jewellery',
  'sunglasses',
  'sports-accessories',
];

// Label Bahasa Indonesia yang jelas untuk tiap kategori — dipakai di
// teks tombol chip filter supaya tidak lagi berupa slug bahasa Inggris
// yang membingungkan ("mens-watches" -> "Jam Tangan Pria").
export const CATEGORY_LABELS = {
  smartphones: 'Ponsel',
  laptops: 'Laptop',
  tablets: 'Tablet',
  'mobile-accessories': 'Aksesoris HP',
  'mens-shirts': 'Kaos Pria',
  'mens-shoes': 'Sepatu Pria',
  'mens-watches': 'Jam Tangan Pria',
  'womens-dresses': 'Dress Wanita',
  tops: 'Atasan Wanita',
  'womens-shoes': 'Sepatu Wanita',
  'womens-watches': 'Jam Tangan Wanita',
  'womens-bags': 'Tas Wanita',
  'womens-jewellery': 'Perhiasan Wanita',
  sunglasses: 'Kacamata',
  'sports-accessories': 'Alat Olahraga',
};

// Ikon Ionicons untuk tiap kategori — dipasangkan dengan teks label
// di chip supaya kategori makin mudah dikenali sekilas pandang.
export const CATEGORY_ICONS = {
  smartphones: 'phone-portrait-outline',
  laptops: 'laptop-outline',
  tablets: 'tablet-landscape-outline',
  'mobile-accessories': 'headset-outline',
  'mens-shirts': 'shirt-outline',
  'mens-shoes': 'footsteps-outline',
  'mens-watches': 'watch-outline',
  'womens-dresses': 'woman-outline',
  tops: 'shirt-outline',
  'womens-shoes': 'footsteps-outline',
  'womens-watches': 'watch-outline',
  'womens-bags': 'bag-handle-outline',
  'womens-jewellery': 'diamond-outline',
  sunglasses: 'glasses-outline',
  'sports-accessories': 'basketball-outline',
};

/**
 * Ubah slug kategori jadi label rapi secara otomatis — dipakai HANYA
 * sebagai fallback jika suatu saat ada slug baru yang belum masuk
 * CATEGORY_LABELS di atas.
 */
export function formatCategoryLabel(slug) {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function getCategoryLabel(slug) {
  return CATEGORY_LABELS[slug] || formatCategoryLabel(slug);
}

export function getCategoryIcon(slug) {
  return CATEGORY_ICONS[slug] || 'pricetag-outline';
}

/**
 * Saring daftar produk supaya hanya menampilkan kategori yang relevan
 * (lihat CURATED_CATEGORIES) — kategori yang tidak dibutuhkan otomatis
 * tidak akan pernah muncul di katalog maupun hasil pencarian.
 */
export function filterCuratedProducts(products) {
  const whitelist = new Set(CURATED_CATEGORIES);
  return products.filter((product) => whitelist.has(product.category));
}

/**
 * Saring daftar kategori mentah dari server, urut sesuai CURATED_CATEGORIES,
 * dan hanya menyertakan kategori yang memang ada datanya di server.
 */
export function filterCuratedCategories(rawCategorySlugs) {
  const present = new Set(rawCategorySlugs);
  return CURATED_CATEGORIES.filter((slug) => present.has(slug));
}

// ------------------------------------------------------------
// KONVERSI HARGA KE RUPIAH
// Logic-nya sudah dipindah ke src/utils/currency.js (pemisahan
// utils dari layer API) — di-re-export di sini HANYA supaya file
// lama yang masih `import { formatIDR } from '../api/productsApi'`
// tidak rusak. Untuk kode baru, import langsung dari '../utils/currency'.
// ------------------------------------------------------------
export { formatIDR, convertToIDR } from '../utils/currency';
