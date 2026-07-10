// ============================================================
// theme.js — DIPERTAHANKAN untuk kompatibilitas mundur.
// Sejak versi 2.0, sumber tema yang sesungguhnya ada di:
//   - src/theme/palettes.js  (light/dark palettes, spacing, radius)
//   - src/context/ThemeContext.js (Provider + logic dark mode)
//   - src/hooks/useTheme.js  (cara pakai di komponen/layar)
//
// Import langsung dari file ini TIDAK lagi disarankan untuk kode
// baru — gunakan `import { useTheme } from '../hooks/useTheme'`
// supaya otomatis mengikuti mode Light/Dark aktif. Barrel di bawah
// hanya menyediakan palet Light statis untuk kasus non-komponen
// (mis. skrip/util di luar pohon render) yang butuh warna tetap.
// ============================================================

export {
  lightColors as colors,
  spacing,
  radius,
  getTypography,
  getTicketDashedBorder as ticketDashedBorder,
} from './palettes';
