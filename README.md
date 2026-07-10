# KampusMarket

<p align="center"><b>Marketplace jual-beli barang bekas mahasiswa</b></p>
<p align="center">React Native (Expo SDK 54) · DummyJSON API · v2.0</p>

---

## 📖 Deskripsi

KampusMarket adalah aplikasi marketplace mobile yang membantu mahasiswa
jual-beli barang bekas (elektronik, fashion, aksesoris) di lingkungan
kampus secara praktis. Dibangun dengan React Native (Expo) dan
mengonsumsi data produk publik dari [DummyJSON](https://dummyjson.com).

Identitas visual aplikasi ini bergaya **"kios pasar kampus"** (kraft
paper, label harga gantung, tinta stempel) — pola UX-nya mengikuti
konvensi marketplace modern (Shopee/Tokopedia/Facebook Marketplace)
seperti search realtime, banner promo, section produk, dan skeleton
loading, namun identitas warna & motifnya tetap khas KampusMarket.

## ✨ Fitur

**Akun & Sesi**
- Login / Daftar Akun dengan validasi (nama, format email, panjang password)
- Sesi tersimpan otomatis lewat `AsyncStorage` — tidak perlu login ulang
- Splash Screen dengan animasi fade saat membuka aplikasi

**Belanja**
- Katalog produk (grid 2 kolom) dengan search realtime tanpa tombol
- Filter kategori (kurasi kategori relevan untuk barang bekas mahasiswa)
- Section "Produk Terbaru" & "Produk Populer" di halaman Home
- Banner promo, sapaan personal ("Halo, Nama 👋")
- Detail produk lengkap: galeri gambar, harga, rating, stok, deskripsi
- Share produk & tombol "Hubungi Penjual" (WhatsApp)
- Wishlist dengan animasi saat produk ditambahkan
- Keranjang belanja + checkout tersimulasi
- **Semua harga ditampilkan dalam format Rupiah** (mis. `Rp2.053.842`)

**Pengalaman Pengguna**
- Dark Mode penuh (Theme Context, persisten via AsyncStorage)
- Skeleton loading (bukan teks "Loading...")
- Empty state & error state yang jelas dan ramah
- Pull-to-refresh di halaman Home
- Animasi halus: fade, scale, tekan tombol, transisi layar

**Profil**
- Profil dengan foto (avatar inisial), nama, NPM, Program Studi
- Halaman Settings (Dark Mode, versi aplikasi, tentang, logout)
- Halaman About (informasi aplikasi & pengembang)

## 🚀 Cara Install

```bash
npm install
```

## ▶️ Cara Menjalankan

```bash
npx expo start
```

Scan QR code dengan **Expo Go**. Jika Expo Go tidak bisa terhubung lewat
LAN, jalankan:

```bash
npx expo start --lan
# atau, jika masih gagal:
npx expo start --tunnel
```

## 🗂️ Struktur Project

```
kampusmarket-app/
├── App.js                          # Root: semua Provider + NavigationContainer
├── index.js                        # Entry point
├── app.json / babel.config.js / metro.config.js
├── src/
│   ├── constants/
│   │   ├── appInfo.js              # Info aplikasi (nama, versi, developer)
│   │   └── storageKeys.js          # Kunci AsyncStorage terpusat
│   ├── utils/
│   │   └── currency.js             # Formatter Rupiah (satu sumber di seluruh app)
│   ├── hooks/
│   │   ├── useTheme.js             # Akses tema (Light/Dark) di komponen
│   │   ├── useFadeScale.js         # Animasi fade + scale reusable
│   │   └── useMinDelay.js          # Durasi minimum Splash Screen
│   ├── theme/
│   │   ├── palettes.js             # Palet Light & Dark, spacing, radius
│   │   └── theme.js                # (barrel kompatibilitas versi lama)
│   ├── api/
│   │   └── productsApi.js          # Fetch DummyJSON + kurasi kategori
│   ├── context/
│   │   ├── ThemeContext.js         # Provider Dark Mode + persistensi
│   │   ├── AuthContext.js          # Provider login + persistensi AsyncStorage
│   │   ├── WishlistContext.js      # Provider wishlist
│   │   └── CartContext.js          # Provider keranjang & checkout
│   ├── components/                 # Komponen reusable
│   │   ├── PrimaryButton.js
│   │   ├── InputField.js
│   │   ├── ProductCard.js          # React.memo + animasi wishlist
│   │   ├── CategoryChip.js
│   │   ├── StatusView.js           # Error & empty state
│   │   ├── SkeletonGrid.js         # Skeleton loading (shimmer)
│   │   ├── SectionHeader.js
│   │   └── PromoBanner.js
│   ├── navigation/
│   │   └── RootNavigator.js        # Splash gate + tab + nested stack
│   └── screens/
│       ├── SplashScreen.js
│       ├── LoginScreen.js
│       ├── HomeScreen.js           # Katalog, search, kategori, section
│       ├── ProductDetailScreen.js
│       ├── WishlistScreen.js
│       ├── CartScreen.js
│       ├── ProfileScreen.js
│       ├── SettingsScreen.js
│       └── AboutScreen.js
```

## 🛠️ Teknologi

| Teknologi | Versi | Kegunaan |
|---|---|---|
| Expo SDK | 54.0.35 | Framework & tooling |
| React Native | 0.81.5 | Runtime mobile |
| React | 19.1.0 | UI library |
| React Navigation | v7 | Navigasi (bottom tabs + native stack) |
| AsyncStorage | 2.2.0 | Persistensi sesi login & preferensi tema |
| DummyJSON | Public API | Sumber data produk |

## 📸 Screenshot

| Home | Detail Produk | Dark Mode |
|---|---|---|
| _placeholder_ | _placeholder_ | _placeholder_ |

| Login | Keranjang | Profil |
|---|---|---|
| _placeholder_ | _placeholder_ | _placeholder_ |

> Tempelkan screenshot aktual dari Expo Go / emulator di sini sebelum presentasi.

## 📝 Catatan Implementasi

- **Autentikasi & checkout disimulasikan** (tanpa backend/payment gateway
  sungguhan) — validasi form tetap dijalankan penuh sebelum "berhasil".
- **Harga** dikonversi dari data asli USD (DummyJSON) ke Rupiah dengan
  kurs simulasi tetap, lewat `src/utils/currency.js`.
- **Kategori** dikurasi (`CURATED_CATEGORIES` di `productsApi.js`) supaya
  hanya kategori relevan untuk barang bekas mahasiswa yang tampil.
- **Dark Mode** disimpan lewat `AsyncStorage` — preferensi pengguna tetap
  konsisten setelah aplikasi ditutup dan dibuka kembali.
